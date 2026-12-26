(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var Te=[`moss`,`glass`,`isles`,`ice`,`ember`],z={move:9,slow:.45,drag:34,hitR:.16,invuln:2.2,chainTime:2,chainStep:7,chainMax:8,boltSpeed:25,bloomNeed:30,supplyBeats:82,warn:.7,assist:.04,drop:13,lift:11,reach:3.6,basket:1.12,oilDrop:6,oilPair:12,oilJar:9,arkHit:5,leech:1.1},Ta={easy:{name:`Easy`,note:`More oil, slower shots, a patient sun.`,hit:12,ark:.6,shot:.68,fire:.5,hp:.75,sun:1.45,supply:.75,lead:0,warn:1.35,bonus:.6,assist:1.8,runs:5},normal:{name:`Normal`,note:`The trip as it was meant.`,hit:18,ark:1,shot:.92,fire:.85,hp:1,sun:1.12,supply:1,lead:0,warn:1,bonus:1,assist:1,runs:3},hard:{name:`Hard`,note:`They aim ahead of you. The sun is quicker.`,hit:24,ark:1.3,shot:1.12,fire:1.35,hp:1.15,sun:.95,supply:1.1,lead:.55,warn:.9,bonus:1.5,assist:.6,runs:3},brutal:{name:`Brutal`,note:`New habits: they dodge, answer back and go for the ark.`,hit:32,ark:1.5,shot:1.2,fire:1.5,hp:1.15,sun:.86,supply:1.2,lead:.9,warn:.8,bonus:2.2,assist:.3,runs:2,habits:!0}},xl={pip:{name:`Pip gun`,note:`One clean seed. Fast and honest.`,col:`#FFE9A8`,unlock:null},scatter:{name:`Scatter pod`,note:`Spreads wide. Good for crowds.`,col:`#8FE3FF`,unlock:`moss`},acorn:{name:`Acorn`,note:`Slow, heavy, goes through.`,col:`#FF9A4A`,unlock:`glass`},tendril:{name:`Tendril`,note:`Bends toward the nearest trouble.`,col:`#8CF07E`,unlock:`isles`}},i={none:{name:`Empty hook`,note:`Nothing but nerve.`,unlock:0},flask:{name:`Spare flask`,note:`The oil tube holds a fifth more.`,unlock:2},whistle:{name:`Tin whistle`,note:`Shy animals stay calm.`,unlock:5},basket:{name:`Wide basket`,note:`The landing craft catches wider.`,unlock:9},magnet:{name:`Horseshoe`,note:`Oil and seeds drift to you.`,unlock:14},petal:{name:`Pressed flower`,note:`Full Bloom from the start, and it fills faster.`,unlock:20}},a={tuffet:{name:`Tuffet`,z:`moss`,move:`walk`,s:1,v:0,tip:`Slow and sweet`},hopkin:{name:`Hopkin`,z:`moss`,move:`hop`,s:.92,v:4,tip:`Meet it where it lands`},dewbell:{name:`Dewbell`,z:`moss`,move:`shy`,s:1.05,v:7,tip:`Come slowly, it is shy`},moonmop:{name:`Moonmop`,z:`moss`,move:`dome`,s:.95,v:9,rare:1,tip:`Somebody shut it in`},sandlit:{name:`Sandlit`,z:`glass`,move:`burrow`,s:.88,v:6,tip:`Watch the mounds`},rollo:{name:`Rollo`,z:`glass`,move:`roll`,s:.92,v:1,tip:`Dizzy after a bump`},prismule:{name:`Prismule`,z:`glass`,move:`dome`,s:1.12,v:3,tip:`Shoot the glass off`},mirajay:{name:`Mirajay`,z:`glass`,move:`glint`,s:.9,v:11,rare:1,tip:`Now you see it`},puffle:{name:`Puffle`,z:`isles`,move:`float`,s:.95,v:8,tip:`Floats up and down`},dangle:{name:`Dangle`,z:`isles`,move:`swing`,s:.95,v:2,tip:`Swings from its branch`},cloudgoat:{name:`Cloudgoat`,z:`isles`,move:`leap`,s:1.02,v:5,tip:`Jumps from isle to isle`},kitewing:{name:`Kitewing`,z:`isles`,move:`glide`,s:1,v:12,rare:1,tip:`High and golden`},skimmel:{name:`Skimmel`,z:`ice`,move:`slide`,s:1,v:4,tip:`Slides and cannot stop`},blubbin:{name:`Blubbin`,z:`ice`,move:`hole`,s:1,v:0,tip:`Comes up for air`},snowcap:{name:`Snowcap`,z:`ice`,move:`dome`,s:.92,v:6,tip:`Under a heap of snow`},aurorabbit:{name:`Aurorabbit`,z:`ice`,move:`hop`,s:.95,v:10,rare:1,tip:`Follow the green light`},cindercat:{name:`Cindercat`,z:`ember`,move:`dark`,s:.98,v:3,tip:`Runs from your shots`},kilnkin:{name:`Kilnkin`,z:`ember`,move:`dome`,s:1.05,v:1,tip:`Crack the crust`},emberoo:{name:`Emberoo`,z:`ember`,move:`hop`,s:1.12,v:5,tip:`Big jumps`},phoenling:{name:`Phoenling`,z:`ember`,move:`float`,s:.88,v:13,rare:1,tip:`Sits on the heat`}},o=Object.keys(a),s={cinder:{hp:2,score:80,r:.68,every:0,ark:6,name:`Cinder`},burr:{hp:1,score:90,r:.56,every:0,ark:4,name:`Burr`},thorn:{hp:1,score:40,r:.3,every:0,ark:2,name:`Thorn`},jelly:{hp:4,score:180,r:.77,every:6,ark:5,name:`Lantern jelly`},dart:{hp:1,score:120,r:.54,every:4,ark:4,name:`Dart`},prism:{hp:9,score:220,r:.94,every:0,ark:5,name:`Prism`},lancer:{hp:3,score:240,r:.61,every:4,ark:5,name:`Lancer`},ribbon:{hp:1,score:60,r:.47,every:9,ark:2,name:`Ribbon`},skate:{hp:5,score:260,r:.91,every:3,ark:6,name:`Skate`},limpet:{hp:3,score:200,r:.54,every:0,ark:0,name:`Limpet`},bloom:{hp:8,score:320,r:.96,every:1,ark:7,name:`Frost bloom`},sconce:{hp:7,score:340,r:.82,every:0,ark:7,name:`Sconce`}},c={moss:[{teach:`aim`,g:[[`cinder`,4,`fall`,0],[`cinder`,4,`fall`,8]]},{teach:`oil`,oil:3,g:[[`burr`,5,`arc`,0],[`cinder`,4,`fall`,7]]},{g:[[`dart`,5,`ess`,0],[`dart`,5,`esr`,8]],drop:1},{teach:`limpet`,g:[[`limpet`,2,`latch`,0],[`cinder`,4,`fall`,5],[`limpet`,3,`latch`,12]]},{g:[[`jelly`,3,`hang`,0],[`burr`,5,`arc`,6],[`dart`,4,`ess`,13]]},{g:[[`ribbon`,9,`weave`,0],[`cinder`,5,`fall`,8],[`limpet`,2,`latch`,13]],drop:1},{g:[[`jelly`,4,`hang`,0],[`dart`,6,`loop`,5],[`burr`,5,`arc`,13]]},{g:[[`cinder`,6,`fall`,0],[`ribbon`,9,`weave`,5],[`limpet`,3,`latch`,11],[`jelly`,2,`hang`,15]]}],glass:[{teach:`cover`,g:[[`prism`,2,`pair`,0],[`lancer`,2,`pair`,0]]},{g:[[`dart`,6,`loop`,0],[`prism`,2,`pair`,7],[`lancer`,2,`pair`,7]]},{g:[[`ribbon`,10,`weave`,0],[`ribbon`,10,`weaver`,9],[`cinder`,4,`fall`,13]],drop:1},{g:[[`prism`,3,`pair`,0],[`lancer`,3,`pair`,0],[`limpet`,3,`latch`,9]]},{g:[[`skate`,2,`sweep`,0],[`burr`,6,`arc`,6],[`dart`,5,`esr`,13]]},{g:[[`prism`,2,`wheel`,0],[`lancer`,4,`wheel`,0],[`cinder`,5,`fall`,11]],drop:1},{g:[[`skate`,3,`sweep`,0],[`jelly`,3,`hang`,7],[`limpet`,3,`latch`,12]]},{g:[[`prism`,3,`pair`,0],[`lancer`,3,`pair`,0],[`ribbon`,10,`weave`,8],[`dart`,6,`ess`,15]]}],isles:[{teach:`rocks`,g:[[`dart`,6,`gap`,0],[`burr`,5,`arc`,8]]},{g:[[`jelly`,4,`hang`,0],[`ribbon`,10,`weaver`,6]]},{g:[[`skate`,3,`sweep`,0],[`dart`,6,`loop`,7]],drop:1},{g:[[`sconce`,2,`post`,0],[`cinder`,6,`fall`,6],[`burr`,6,`arc`,12]]},{g:[[`prism`,3,`wheel`,0],[`jelly`,3,`wheel`,0],[`limpet`,4,`latch`,9]]},{g:[[`dart`,8,`gap`,0],[`skate`,3,`sweep`,6],[`burr`,6,`arc`,13]],drop:1},{g:[[`sconce`,3,`post`,0],[`ribbon`,12,`weave`,5],[`lancer`,3,`hang`,12]]},{g:[[`skate`,4,`sweep`,0],[`prism`,3,`pair`,6],[`lancer`,3,`pair`,6],[`cinder`,6,`fall`,14]]}],ice:[{teach:`bloom`,g:[[`bloom`,2,`hang`,0],[`dart`,6,`ess`,7]]},{g:[[`bloom`,2,`hang`,0],[`limpet`,4,`latch`,5],[`cinder`,6,`fall`,10]]},{g:[[`skate`,3,`sweep`,0],[`bloom`,2,`hang`,6],[`burr`,6,`arc`,13]],drop:1},{g:[[`ribbon`,12,`weave`,0],[`ribbon`,12,`weaver`,5],[`sconce`,2,`post`,10]]},{g:[[`bloom`,3,`wheel`,0],[`jelly`,3,`wheel`,0],[`dart`,6,`loop`,12]]},{g:[[`prism`,3,`pair`,0],[`bloom`,3,`pair`,0],[`limpet`,4,`latch`,10]],drop:1},{g:[[`sconce`,3,`post`,0],[`skate`,4,`sweep`,5],[`cinder`,7,`fall`,13]]},{g:[[`bloom`,4,`hang`,0],[`ribbon`,12,`weave`,8],[`lancer`,4,`hang`,14]]}],ember:[{teach:`last`,g:[[`cinder`,8,`fall`,0],[`dart`,8,`loop`,5],[`cinder`,8,`fall`,11]]},{g:[[`bloom`,3,`hang`,0],[`prism`,3,`pair`,6],[`lancer`,3,`pair`,6]]},{g:[[`skate`,4,`sweep`,0],[`limpet`,5,`latch`,5],[`ribbon`,12,`weaver`,10]],drop:1},{g:[[`sconce`,3,`post`,0],[`bloom`,2,`hang`,5],[`burr`,8,`arc`,11]]},{g:[[`prism`,4,`wheel`,0],[`bloom`,4,`wheel`,0],[`cinder`,8,`fall`,12]]},{g:[[`dart`,10,`gap`,0],[`skate`,4,`sweep`,6],[`jelly`,4,`hang`,12]],drop:1},{g:[[`sconce`,4,`post`,0],[`lancer`,4,`hang`,6],[`limpet`,5,`latch`,11],[`ribbon`,12,`weave`,14]]},{g:[[`cinder`,10,`fall`,0],[`bloom`,4,`hang`,5],[`skate`,4,`sweep`,11],[`dart`,10,`ess`,17]]}]},l={moss:`overgrowth`,glass:`lenses`,isles:`mill`,ice:`hull`,ember:`crown`},u={moss:`latch1`,glass:`latch2`,isles:`latch3`,ice:`latch4`,ember:`latch5`},d={overgrowth:`The Overgrowth`,lenses:`The Twin Lenses`,mill:`The Great Mill`,hull:`The Hullbreaker`,crown:`The Red Crown`,latch1:`Latch`,latch2:`Latch and his mirrors`,latch3:`Latch and his hook`,latch4:`Latch in plate`,latch5:`Latch, last time`},f={overgrowth:150,lenses:190,mill:210,hull:270,crown:340,latch1:60,latch2:75,latch3:85,latch4:95,latch5:110},p={moss:{name:`Moss Moon`,sub:`Green, slow and nearly out of time`,parts:[`Crater meadow`,`The low marsh`]},glass:{name:`Glass Desert`,sub:`Everything here hides behind something`,parts:[`The long dunes`,`Spire field`]},isles:{name:`Floating Isles`,sub:`Mind the gaps`,parts:[`The near isles`,`The windmill reach`]},ice:{name:`Ice Sea`,sub:`Heavy weather, one good trick`,parts:[`The broken floes`,`Under the green light`]},ember:{name:`Ember World`,sub:`The sun is already here`,parts:[`The black shore`,`The last field`]}},m=Object.keys(a),h=[[`p1`,`First pair`,`Bring one pair home`,e=>e.pairs>=1],[`p10`,`Ten pairs`,`Bring ten pairs home`,e=>e.pairs>=10],[`p40`,`Forty pairs`,`Bring forty pairs home`,e=>e.pairs>=40],[`p150`,`A full hold`,`Bring 150 pairs home`,e=>e.pairs>=150],[`p400`,`Noah would nod`,`Bring 400 pairs home`,e=>e.pairs>=400],...Te.map(e=>[`d`+e,{moss:`Moss drawers`,glass:`Glass drawers`,isles:`Isle drawers`,ice:`Ice drawers`,ember:`Ember drawers`}[e],`Every kind from ${p[e].name}`,t=>m.filter(t=>a[t].z===e).every(e=>t.seen[e])]),[`dall`,`The whole cabinet`,`All twenty kinds`,e=>m.every(t=>e.seen[t])],...Te.map(e=>[`b`+e,d[l[e]].replace(/^The /,`Past the `),`Beat ${d[l[e]]}`,t=>t.boss[l[e]]>0]),[`latch`,`No hard feelings`,`Beat Latch five times`,e=>[`latch1`,`latch2`,`latch3`,`latch4`,`latch5`].every(t=>e.boss[t]>0)],[`all1`,`Clean valley`,`Every pair from one landing`,e=>e.clean>=1],[`all5`,`Nobody left`,`Every pair from ten landings`,e=>e.clean>=10],[`row5`,`Matchmaker`,`Five pairs with no mix-up`,e=>e.pairRow>=5],[`row12`,`Perfect eye`,`Twelve pairs with no mix-up`,e=>e.pairRow>=12],[`two`,`Two at once`,`Lift a pair in one basket`,e=>e.twofer>=1],[`two20`,`Double lift`,`Lift twenty pairs in one basket`,e=>e.twofer>=20],[`pluck`,`Pluck`,`Pull a limpet off with the landing craft`,e=>e.pluck>=1],[`pluck30`,`Good pluck`,`Pull off thirty limpets`,e=>e.pluck>=30],[`sip`,`Not a drop wasted`,`Catch a hundred oil drops`,e=>e.oil>=100],[`dry`,`Dry hull`,`Finish a place without the ark being hit`,e=>e.dryZones>=1],[`neat`,`Untouched`,`Beat a boss without being hit`,e=>e.neat>=1],[`x8`,`Eight times over`,`Reach a chain of x8`,e=>e.bestMult>=8],[`bloom`,`Full Bloom`,`Use it ten times`,e=>e.blooms>=10],[`k1000`,`Clear skies`,`Clear a thousand hazards`,e=>e.kills>=1e3],[`k5000`,`Very clear skies`,`Clear five thousand hazards`,e=>e.kills>=5e3],[`hook`,`Give it back`,`Cut Latch's cable`,e=>e.cut>=1],[`fin`,`New grass`,`Finish the story`,e=>Object.keys(e.finish).length>0],[`finh`,`Hard road home`,`Finish it on hard`,e=>e.finish.hard||e.finish.brutal],[`finb`,`No easy sun`,`Finish it on brutal`,e=>e.finish.brutal],[`one`,`One credit`,`Finish with no continues`,e=>e.oneCredit>0],[`loop`,`Second sunrise`,`Reach the second trip in endless`,e=>e.loop>=1],[`rush`,`All ten`,`Finish boss rush`,e=>e.rush>0],[`att`,`Three good minutes`,`150,000 in score attack`,e=>e.attack>=15e4],[`walk`,`Long pasture`,`Twenty pairs in one pasture run`,e=>e.pasture>=20]],{sin:g,cos:_,PI:v,abs:y,min:b,max:x,floor:S,hypot:C,atan2:w,sign:T}=Math,E=v*2,D=(e,t,n)=>e<t?t:e>n?n:e,O=(e,t,n)=>e+(t-e)*n,k={spore:0,needle:1,ring:2,petal:3,hail:4,spark:5},A=class{constructor(e,t,n){this.w=e,this.id=t,this.hp0=this.hp=n,this.parts=[],this.x=0,this.y=e.H+4,this.t=0,this.phase=1,this.flash=0,this.dead=!1,this.deadT=0,this.inT=2.4,this.lb=S(e.beat),this.k=e.k*(/latch/.test(t)?1.12:t===`crown`||t===`mill`?1.2:1.3)*(e.W<14?.85:1),this.make(),e.e(`roar`,{id:t})}part(e){let t=Object.assign({on:!0,x:this.x,y:this.y,r:.6*this.k,hp:1e9,flash:0,shield:!1,take:1},e);return this.parts.push(t),t}get frac(){return x(0,this.hp/this.hp0)}collide(e){if(this.dead||this.inT>.6)return!1;for(let t of this.parts)if(t.on&&t!==e.hit&&C(e.x-t.x,e.y-t.y)<t.r+e.r)return t.shield?(t.flash=.5,this.w.e(`clank`,{x:e.x,y:e.y}),!0):(this.damage(t,e.dmg),this.w.e(`bossHit`,{x:e.x,y:e.y}),e.pierce>0&&!t.on?(e.pierce--,e.hit=t,!1):!0);return!1}damage(e,t){if(this.dead||!e.on||e.shield)return;let n=this.w;e.flash=1,this.flash=1,n.chainT=x(n.chainT,1),this.hp-=t*e.take,e.hp-=t,n.meter=b(z.bloomNeed,n.meter+t*.035),e.hp<=0&&(e.on=!1,n.addScore(600,e.x,e.y),n.e(`partbreak`,{x:e.x,y:e.y}),this.broke?.(e)),this.hp<=0&&this.die()}blast(e){for(let t of this.parts)if(t.on&&!t.shield){this.damage(t,e);break}}die(){if(this.dead)return;this.dead=!0,this.hp=0;let e=this.w;for(let t of e.shots)t.on&&e.puff(t);for(let t of e.haz)t.on=!1;e.gust=0,e.addScore(/latch/.test(this.id)?5e3:2e4,this.x,this.y,!1),e.e(this.id===`latch5`?`yield`:`bossDie`,{id:this.id,x:this.x,y:this.cy??this.y})}step(e){let t=this.w;this.t+=e,this.flash=x(0,this.flash-e*7);for(let t of this.parts)t.flash=x(0,t.flash-e*7);if(this.dead){this.deadT+=e,this.move?.(e*.15);return}this.inT=x(0,this.inT-e);let n=S(t.beat),r=n!==this.lb;this.lb=n;let i=this.frac,a=i>.66?1:i>.33?2:3;if(a>this.phase&&!/latch/.test(this.id)){this.phase=a,this.pause=1.1,t.e(`phase`,{x:this.x,y:this.cy??this.y,n:a}),t.torn=a-1,t.e(`tear`,{n:a-1});for(let e of t.shots)e.on&&t.puff(e);this.onPhase?.(a)}this.pause=x(0,(this.pause||0)-e),this.move(e),r&&this.inT<=0&&!this.pause&&this.beat(n);for(let e of t.players)if(e.inv<=0){for(let n of this.parts)if(n.on&&!n.soft&&C(n.x-e.x,n.y-e.y)<n.r*.75+z.hitR*this.k){t.hurt(e);break}}}rate(e){return this.w.r()<b(1,e*this.w.fireK)}drop(e){return e*(1-(this.inT/2.4)**2)}},j=class extends A{make(){this.vines=[0,1,2,3].map(e=>({i:e,tip:null,grab:0,gx:0,reg:0})),this.core=this.part({r:1.25*this.k,shield:!0});for(let e of this.vines)this.grow(e);this.open=0}grow(e){e.tip=this.part({r:.52*this.k,hp:this.hp0*.085,take:.75,vine:e.i}),e.reg=0,e.grab=0,e.len=0,e.x=this.x,e.y=this.cy??this.y}broke(e){let t=this.vines[e.vine];t&&(t.grab=0,t.reg=this.phase>2?99:9,this.w.e(`snip`,{x:e.x,y:e.y}))}move(e){let t=this.w;this.cy=O(t.H+4,t.H*.76,this.drop(1))+g(this.t*.7)*.3,this.x=g(this.t*.33)*t.hw*.18,this.core.x=this.x,this.core.y=this.cy;let n=+(this.vines.filter(e=>e.tip.on).length<=1||this.phase===3);this.open+=D(n-this.open,-e*2,e*2),this.core.shield=this.open<.5;for(let n of this.vines){if(!n.tip.on){n.reg-=e,n.reg<=0&&this.phase<3&&!this.dead&&(this.parts=this.parts.filter(e=>e!==n.tip),this.grow(n));continue}n.len=b(1,(n.len||0)+e*.7);let r=n.i<2?-1:1,i=n.i%2,a=this.t*(.55+.1*n.i)+n.i*1.7,o=this.x+r*t.hw*(i?.74:.4)+g(a)*t.hw*.15,s=this.cy-(i?.6:2.1)*this.k+g(a*1.6)*.9*this.k;n.grab>0&&(n.grab+=e,n.grab<1.2?s-=.4:(o=n.gx,s=t.arkTop+.25,y(n.tip.y-s)<.3&&(t.burn(1.5*e*t.d.ark),S(n.grab*1.5)!==S((n.grab-e)*1.5)&&t.e(`suck`,{x:n.tip.x,y:n.tip.y})),n.grab>11&&(n.grab=0)));let c=b(1,e*(n.grab>1.2?2.6:2.2));n.x+=(o-n.x)*c,n.y+=(s-n.y)*c,n.tip.x=this.x+(n.x-this.x)*n.len,n.tip.y=this.cy+(n.y-this.cy)*n.len}}beat(e){let t=this.w,n=this.phase;for(let r of this.vines)r.tip.on&&!r.grab&&(e+r.i*2)%(n>1?5:6)==0&&this.rate(.95)&&(t.fan(r.tip.x,r.tip.y-.3,n>1?4:3,.7,3.6,k.spore,t.aim(r.tip.x,r.tip.y,3.6)),t.e(`eshot`,{x:r.tip.x}));if(n>1&&e%14==3){let e=this.vines.filter(e=>e.tip.on&&!e.grab)[S(t.r()*4)%x(1,this.vines.filter(e=>e.tip.on&&!e.grab).length)];e&&(e.grab=.01,e.gx=D(e.x,-t.arkW*.8,t.arkW*.8),t.e(`vinewarn`,{x:e.gx}))}if(n===3&&this.rate(1)&&(t.ringOf(this.x,this.cy,5,2.9,k.petal,e*.41),e%12==0))for(let e of[-1,1])t.enter({type:`burr`,path:`arc`,i:0,n:2,gi:+(e>0)});if(n===1&&e%16==8)for(let e=0;e<3;e++)t.enter({type:`cinder`,path:`fall`,i:e,n:3,gi:0})}},ee=class extends A{make(){this.L=[-1,1].map(e=>this.part({s:e,r:1.15*this.k,hp:this.hp0*.56})),this.hot=0,this.a=0,this.cov=0}broke(){this.hp>0&&this.w.e(`phase`,{x:this.x,y:this.cy,n:2})}move(e){let t=this.w;this.cy=O(t.H+4,t.H*.76,this.drop(1));let n=t.hw*.52;this.cov+=D(+!this.hot-this.cov,-e*1.8,e*1.8),this.L.forEach((e,r)=>{let i=this.t*.5+r*v,a=!this.L[1-r].on;e.x=a?g(this.t*.6)*t.hw*.5:e.s*n+g(this.t*.7+r)*.8,e.y=this.cy+g(i)*.9*this.k,e.shield=!a&&(r===0?this.cov<.45:this.cov>.55)}),this.L[this.hot].on||(this.hot=1-this.hot),this.x=0}beat(e){let t=this.w,n=this.phase,r=this.L[this.hot],i=this.L[1-this.hot];e%12==0&&i.on&&(this.hot=1-this.hot,t.e(`shutter`,{x:0,y:this.cy}));let a=e%12;if(a===3&&r.on){let e=D(-(t.near(r.x).x-r.x)/7,-.6,.6),i=T(e||1)*-.42;t.haze(`beam`,{src:r,a:e+.22*T(e||1),va:i,w:(n>2?1.5:.9)*this.k,dur:2,warn:+t.d.warn,life:4}),t.e(`beamwarn`,{x:r.x})}if(a===8&&r.on&&this.rate(1)&&(t.fan(r.x,r.y-.8,n>1?9:6,1.7,3.5,k.spark,v),t.e(`eshot`,{x:r.x})),n>1&&a%4==1&&i.on&&(t.ringOf(i.x,i.y,8,2.7,k.ring,e*.3),t.e(`eshot`,{x:i.x})),n>2&&e%2==0&&this.rate(1)&&t.fan(r.x,r.y-.6,2,.5+.4*g(e),5,k.needle,t.aim(r.x,r.y,5)),e%24==20)for(let e=0;e<2;e++)t.enter({type:`limpet`,path:`latch`,i:e,n:2,gi:0})}},M=class extends A{make(){this.hub=this.part({r:1.1*this.k,shield:!0}),this.sails=[0,1,2,3].map(e=>this.part({sail:e,r:.55*this.k,hp:this.hp0*.12,take:.8,soft:!1})),this.a=0,this.va=.5,this.open=0,this.len=b(5.4*this.k,this.w.hw*.62)}broke(e){e.sail!==void 0&&this.w.e(`tear`,{n:1})}move(e){let t=this.w;this.cy=O(t.H+6,t.H*.7,this.drop(1)),this.x=g(this.t*.37)*t.hw*.22;let n={1:.62,2:-.8,3:1.05}[this.phase]*(t.d.habits?1.15:1);this.va+=(n*(this.pause?.2:1)-this.va)*b(1,e*1.4),this.a+=this.va*e,this.hub.x=this.x,this.hub.y=this.cy;let r=this.sails.filter(e=>e.on).length,i=this.w.beat%16,a=+(r<2||this.phase===3||i>9);this.open+=D(a-this.open,-e*3,e*3),this.hub.shield=this.open<.5;let o=this.len*b(1,.3+this.t*.3);for(let e of this.sails){let n=this.a+e.sail*v/2;if(e.x=this.x+_(n)*o,e.y=this.cy+g(n)*o,e.on&&this.inT<=0&&!this.dead){for(let e of t.players)if(e.inv<=0){let r=e.x-this.x,i=e.y-this.cy,a=D(r*_(n)+i*g(n),1,o);C(r-_(n)*a,i-g(n)*a)<.3*this.k+z.hitR&&t.hurt(e)}}}this.phase===2&&i>3&&i<8&&!this.dead&&(this.g=S(t.beat/16)%2?1:-1,t.gust+=(this.g*3.4-t.gust)*b(1,e*4))}beat(e){let t=this.w,n=this.phase,r=e%16;if(n===2&&r===1&&t.e(`gustwarn`,{d:S(e/16)%2?1:-1}),r%4==0){let e=this.x+(t.r()*2-1)*t.hw*.7;t.haze(`crate`,{x:e,y:t.H+.8,vy:-2.6*t.d.shot,va:1,r:.5*this.k,hp:3,life:8,gift:t.r()<.35}),t.e(`crate`,{x:e})}if(this.open>.5&&e%2==0&&this.rate(1)&&(t.ringOf(this.x,this.cy,n>2?12:8,3,k.ring,e*.27),t.e(`eshot`,{x:this.x})),n===3&&e%3==0)for(let e of this.sails)e.on&&t.shoot(e.x,e.y,t.aim(e.x,e.y,4.4),4.4,k.needle);n===1&&r===14&&t.fan(this.x,this.cy,7,1.6,3.8,k.petal,v)}},te=class extends A{make(){this.n=9,this.head=this.part({r:+this.k,take:1,head:!0}),this.seg=Array.from({length:this.n},(e,t)=>this.part({i:t,r:(.98-t*.045)*this.k,hp:this.hp0*.085,take:.9,shield:t%2==0})),this.s=0,this.trail=[],this.mode=`pass`,this.inT=.7,this.mouth=0,this.ram=0,this.lane=0}path(e){let t=this.w,n=t.H,r=t.hw+3,i=e/22,a=S(i),o=i-a;return[(a%2?-1:1)*(-r+2*r*o),n*(.8-a%3*.1)+g(o*E*1.25+a)*1.5*this.k]}broke(e){if(e.i!==void 0){let e=this.seg.find(e=>e.on&&e.shield);e&&(e.shield=!1,this.w.e(`crack`,{x:e.x,y:e.y}))}}move(e){let t=this.w,n=(4.6+this.phase*.9)*t.speed*(this.pause?.4:1);if(this.ram>0){if(this.ram-=e,this.ram>1.6)this.mouth=b(1,this.mouth+e*2),this.rx=this.head.x,this.ry=this.head.y,this.hp1=this.hp;else{let e=1-this.ram/1.6,n=t.arkTop+.4;this.hp1-this.hp>this.hp0*.035&&!this.off&&(this.off=!0,t.e(`ramoff`,{x:this.head.x,y:this.head.y}),t.say(`ramoff`,!1),this.ram=b(this.ram,.001)),this.head.x=this.rx+(D(this.rx,-t.arkW,t.arkW)-this.rx)*e,this.head.y=this.ry+(n-this.ry)*e*e,this.ram<=0&&!this.off&&!this.dead&&(t.hurtArk(14,this.head.x,n),t.e(`ramhit`,{x:this.head.x,y:n}))}this.ram<=0&&(this.ram=0,this.back=1.2,this.bx0=this.head.x,this.by0=this.head.y)}else{this.s+=n*e;let[t,r]=this.path(this.s);if(this.back>0){this.back-=e;let n=this.back/1.2;t=t*(1-n)+this.bx0*n,r=r*(1-n)+this.by0*n}this.head.x=t,this.head.y=r,this.mouth=x(0,this.mouth-e)}let r=this.trail,i=r[0];(!i||C(i[0]-this.head.x,i[1]-this.head.y)>.12)&&(r.unshift([this.head.x,this.head.y]),r.length>200&&(r.length=200));let a=0,o=this.head.x,s=this.head.y,c=1.52*this.k;for(let e of this.seg){let t=c;for(;a<r.length;){let e=C(r[a][0]-o,r[a][1]-s);if(e>=t){o+=(r[a][0]-o)*t/e,s+=(r[a][1]-s)*t/e;break}t-=e,o=r[a][0],s=r[a][1],a++}e.x=o,e.y=s}this.x=this.head.x,this.cy=this.head.y}beat(e){let t=this.w,n=this.phase,r=this.head,i=y(r.x)<t.hw-.5;if(e%4==0)for(let e of this.seg)e.on&&!e.shield&&y(e.x)<t.hw-.5&&this.rate(.8)&&t.fan(e.x,e.y-.6,n>1?3:2,.5,3.4,k.hail,t.aim(e.x,e.y,3.4));if(i&&!this.ram&&e%2==0&&this.rate(1)&&(t.fan(r.x,r.y-.4,n>2?4:3,.5,4.4,k.needle,t.aim(r.x,r.y,4.4)),t.e(`eshot`,{x:r.x})),n>1&&e%5==0&&this.rate(1)){let n=this.seg[e/5%this.n];n.on&&y(n.x)<t.hw&&t.ringOf(n.x,n.y,9,2.5,k.hail,e)}if(n>1&&e%24==6&&i&&!this.ram&&(this.ram=1.6+1.3*t.d.warn,this.off=!1,t.e(`ramwarn`,{x:r.x}),t.say(`ram`,!1)),e%20==10)for(let e=0;e<3;e++)t.enter({type:`cinder`,path:`fall`,i:e,n:3,gi:0})}},ne=class extends A{make(){this.core=this.part({r:1.7*this.k,shield:!0}),this.pl=Array.from({length:10},(e,t)=>this.part({i:t,r:.62*this.k,hp:this.hp0*.042,take:.8})),this.open=0,this.R=3.2*this.k,this.grow=1,this.ally=!1}onPhase(e){let t=this.w;if(e===3){this.ally=!0,t.say(`ally`,!1),t.e(`ally`);for(let e of this.pl)!e.on&&e.i%2&&(e.on=!0,e.hp=this.hp0*.03)}}move(e){let t=this.w;this.cy=O(t.H+5,t.H*.73,this.drop(1)),this.x=this.phase>1?g(this.t*.4)*t.hw*.22:0,this.grow+=((this.phase>2?1.35:1)-this.grow)*b(1,e*.8),this.core.x=this.x,this.core.y=this.cy,this.core.r=1.7*this.k*this.grow;let n=this.pl.filter(e=>e.on).length,r=t.beat%12,i=+(n<5||this.phase>1&&r>5);this.open+=D(i-this.open,-e*3,e*3),this.core.shield=this.open<.5;for(let e of this.pl){let n=this.t*(.5+.2*this.phase)+e.i/10*E,r=b(this.R*this.grow,t.hw*.62);e.x=this.x+_(n)*r,e.y=this.cy+g(n)*r*.72,e.a=n}this.ally&&!this.dead&&this.inT<=0&&(this.hp-=this.hp0*.0032*e*3,this.hp<=0&&this.die())}beat(e){let t=this.w,n=this.phase;if(e%8==0){let e=n+1,r=t.near(0).x;for(let n=0;n<e;n++){let e=D(n?(t.r()*2-1)*t.hw*.9:r,-t.hw+.8,t.hw-.8);t.haze(`pillar`,{x:e,y:-1,w:1.25*this.k,warn:1.15*t.d.warn,dur:.8,ev:`flare`,look:`flare`})}t.e(`flarewarn`,{x:r})}if(e%3==0&&this.rate(1)){for(let n of this.pl)n.on&&(n.i+e)%3==0&&t.shoot(n.x,n.y,w(n.x-this.x,n.y-this.cy),3,k.spark);t.e(`eshot`,{x:this.x})}if(n>1&&e%2==0&&this.rate(1)&&t.ringOf(this.x,this.cy,n>2?9:7,3.1,k.petal,e*.37),n>1&&e%16==9){for(let e of[-1,1])t.haze(`beam`,{src:this.core,a:e*.95,va:-e*.36,w:.8*this.k,warn:1.1*t.d.warn,dur:2,life:4});t.e(`beamwarn`,{x:this.x})}if(n>2&&e%10==5)for(let e=0;e<4;e++)t.enter({type:`cinder`,path:`fall`,i:e,n:4,gi:0})}},re=class extends A{make(){this.v=+this.id.at(-1),this.ship=this.part({r:.72*this.k}),this.dec=this.v===2||this.v===5?[1,2].map(e=>this.part({dec:e,r:.72*this.k,hp:6,take:0})):[],this.pl=this.v===4||this.v===5?Array.from({length:this.v===4?6:4},(e,t)=>this.part({pl:t,r:.42*this.k,hp:7,take:.15})):[],this.dash=0,this.tx=0,this.vx=0}broke(e){e.dec&&(this.w.fan(e.x,e.y,6,2.4,3.4,k.spark,v),e.re=6)}damage(e,t){super.damage(e,t),this.v===5&&!this.dead&&this.frac<.3&&this.die()}move(e){let t=this.w;this.cy=O(t.H+3,t.H*.74,this.drop(1))+g(this.t*1.3)*.7*this.k;let n=this.x;if(this.dash>0)this.dash-=e,this.x+=D(this.tx-this.x,-15*e,15*e);else{let n=this.t*(.7+.06*this.v);this.x+=D(g(n)*t.hw*.72-this.x,-6*e,6*e)}this.vx=(this.x-n)/e,this.ship.x=this.x,this.ship.y=this.cy,this.dec.forEach((n,r)=>{let i=this.t*.8+(r+1)*E/3;n.on||(n.re-=e,n.re<=0&&!this.dead&&(n.on=!0,n.hp=6)),n.x=D(this.x+g(i)*t.hw*.55,-t.hw+1,t.hw-1),n.y=this.cy+_(i)*1.8*this.k}),this.pl.forEach((e,t)=>{let n=this.t*1.5+t/this.pl.length*E;e.x=this.x+_(n)*1.9*this.k,e.y=this.cy+g(n)*1.5*this.k})}beat(e){let t=this.w,n=this.v,r=this.x,i=this.cy;e%4==0&&this.rate(1)&&(t.fan(r,i-.5,3+(n>2)+(n>4),.6,4.2,n===4?k.hail:k.needle,t.aim(r,i,4.2)),t.e(`eshot`,{x:r,k:1})),(n===1||n===5)&&e%8==2&&(t.ringOf(r,i,10,2.6,k.ring,e),t.e(`net`,{x:r})),e%12==6&&n!==3&&(this.dash=.9,this.tx=D(t.near(r).x,-t.hw+1,t.hw-1),t.e(`dash`,{x:r}));for(let n of this.dec)n.on&&e%4==2&&t.shoot(n.x,n.y-.4,t.aim(n.x,n.y,3.8),3.8,k.spark);if((n===3||n===5)&&e%7==3){let e=t.near(r).x;t.haze(`pillar`,{x:e,y:-1,w:.85*this.k,warn:+t.d.warn,dur:.7,ev:`claw`,look:`claw`}),t.e(`hookwarn`,{x:e}),n===5&&t.haze(`pillar`,{x:D(-e,-t.hw+1,t.hw-1),y:-1,w:.85*this.k,warn:1.3*t.d.warn,dur:.7,ev:`claw`,look:`claw`})}if(n===3&&e%6==0&&(t.haze(`crate`,{x:r,y:i-.8,vy:-2.6*t.d.shot,va:1.5,r:.45*this.k,hp:2,life:8,gift:t.r()<.4}),t.e(`crate`,{x:r})),n===4&&e%6==4)for(let e of this.pl)e.on&&t.shoot(e.x,e.y,w(e.x-r,e.y-i),3.1,k.hail)}};function ie(e,t,n){return new({overgrowth:j,lenses:ee,mill:M,hull:te,crown:ne}[t]||re)(e,t,n)}var ae={moss:[{w:196,void:null,segs:[[-20,222,2,.8]],who:[[`tuffet`,13],[`tuffet`,24],[`hopkin`,38],[`hopkin`,58],[`dewbell`,72],[`dewbell`,98],[`tuffet`,86],[`tuffet`,113],[`hopkin`,126],[`dewbell`,138],[`hopkin`,154],[`dewbell`,176]],feats:[[`jar`,31,6],[`snap`,49],[`snap`,66],[`pod`,79],[`gnats`,92,4],[`snap`,105],[`jar`,108,7],[`snap`,131],[`vent`,146],[`gnats`,150,5],[`snap`,163],[`jar`,169,6],[`snap`,181]],rocks:0},{w:206,void:null,segs:[[-20,232,1.7,1.15]],who:[[`hopkin`,16],[`moonmop`,30],[`dewbell`,42],[`tuffet`,52],[`hopkin`,70],[`dewbell`,84],[`tuffet`,100],[`moonmop`,124],[`hopkin`,136],[`tuffet`,150],[`hopkin`,168],[`tuffet`,188]],feats:[[`snap`,23],[`vent`,36],[`jar`,47,8],[`gnats`,56,5],[`vent`,62],[`snap`,76],[`snap`,79],[`vent`,92],[`pod`,95],[`gnats`,104,5],[`snap`,110],[`vent`,116],[`jar`,119,6],[`snap`,131],[`vent`,143],[`gnats`,154,6],[`snap`,160],[`snap`,163],[`pod`,172],[`vent`,178],[`jar`,182,7]],rocks:9}],glass:[{w:200,void:null,segs:[[-20,226,2,1]],who:[[`sandlit`,16],[`prismule`,28],[`sandlit`,42],[`rollo`,56],[`prismule`,72],[`rollo`,88],[`sandlit`,101],[`sandlit`,118],[`rollo`,130],[`prismule`,146],[`rollo`,160],[`prismule`,182]],feats:[[`snap`,35],[`ray`,48,5],[`jar`,63,6],[`snap`,66],[`gnats`,78,5],[`pod`,82],[`ray`,95,6],[`snap`,108],[`snap`,111],[`ray`,137,6],[`snap`,152],[`gnats`,156,6],[`jar`,170,7],[`ray`,174,6],[`snap`,188]],rocks:0},{w:210,void:null,segs:[[-20,236,1.8,1.3]],who:[[`rollo`,14],[`mirajay`,32],[`sandlit`,44],[`prismule`,58],[`rollo`,74],[`sandlit`,88],[`prismule`,106],[`mirajay`,126],[`sandlit`,138],[`rollo`,154],[`sandlit`,172],[`rollo`,192]],feats:[[`ray`,22,5],[`snap`,38],[`snap`,50],[`gnats`,52,5],[`ray`,65,7],[`jar`,68,8],[`pod`,80],[`snap`,94],[`ray`,98,6],[`gnats`,108,6],[`ray`,116,7],[`jar`,120,6],[`snap`,132],[`snap`,145],[`ray`,148,7],[`gnats`,160,7],[`pod`,165],[`ray`,180,7],[`snap`,184],[`jar`,187,7]],rocks:8}],isles:[{w:204,void:-6,segs:[[-20,17,2.4,.5],[23,38,3.4,.5],[44,60,2,.6],[66,78,4.2,.4],[85,102,2.6,.6],[108,124,2.2,.6],[130,148,3.6,.4],[155,172,2,.6],[178,230,2.8,.5]],who:[[`cloudgoat`,14],[`puffle`,20],[`dangle`,31],[`cloudgoat`,50],[`puffle`,63],[`dangle`,72],[`cloudgoat`,92],[`cloudgoat`,116],[`puffle`,127],[`dangle`,139],[`dangle`,164],[`puffle`,175]],feats:[[`jar`,27,8],[`mill`,41,6.6],[`gnats`,54,5],[`mill`,81.5,7.2],[`pod`,88],[`snap`,98],[`jar`,105,6],[`mill`,127,8.4],[`snap`,144],[`gnats`,150,6],[`mill`,151.5,6.4],[`jar`,160,7],[`mill`,175,8.6]],roof:[[46,58,9.4],[133,146,10.2]],rocks:0},{w:214,void:-6,segs:[[-20,14,2.2,.5],[20,32,4,.4],[39,52,2.2,.5],[58,68,3.6,.4],[75,94,1.9,.6],[100,112,4.4,.4],[119,136,2.4,.5],[142,154,4.2,.4],[161,182,2,.6],[188,240,2.8,.5]],who:[[`puffle`,17],[`cloudgoat`,26],[`kitewing`,36],[`dangle`,46],[`puffle`,71.5],[`dangle`,86],[`cloudgoat`,106],[`kitewing`,116],[`dangle`,130],[`cloudgoat`,148],[`cloudgoat`,170],[`dangle`,192]],feats:[[`mill`,35.5,7.6],[`snap`,42],[`latch`,50],[`mill`,55,6.4],[`jar`,63,8],[`mill`,71.5,8.2],[`pod`,80],[`gnats`,90,6],[`mill`,97,6.2],[`snap`,109],[`mill`,115.5,7.4],[`jar`,124,6],[`mill`,139,6.8],[`gnats`,146,7],[`mill`,157.5,8],[`snap`,166],[`pod`,174],[`mill`,185,6.6],[`jar`,190,8]],roof:[[60,67,10],[77,92,8.8],[164,180,9.2]],rocks:8}],ice:[{w:202,void:.5,segs:[[-20,21,1.6,.25],[26,48,1.7,.25],[53,66,1.9,.3],[71,98,1.6,.25],[103,126,1.8,.3],[131,152,1.6,.25],[157,172,1.9,.3],[177,230,1.7,.3]],who:[[`skimmel`,12],[`blubbin`,23.5],[`snowcap`,34],[`skimmel`,42],[`blubbin`,68.5],[`skimmel`,80],[`snowcap`,92],[`skimmel`,114],[`blubbin`,128.5],[`snowcap`,140],[`blubbin`,154.5],[`snowcap`,184]],feats:[[`snap`,30],[`vent`,38],[`jar`,50.5,7],[`gnats`,58,5],[`snap`,62],[`vent`,76],[`pod`,86],[`snap`,96],[`vent`,108],[`jar`,118,6],[`vent`,134],[`gnats`,144,6],[`snap`,149],[`vent`,162],[`jar`,168,7],[`snap`,180]],rocks:10},{w:212,void:.5,segs:[[-20,16,1.7,.25],[21,34,1.9,.25],[39,64,1.6,.25],[69,80,1.9,.3],[85,110,1.7,.25],[115,134,1.8,.3],[139,160,1.6,.25],[165,184,1.9,.3],[189,240,1.7,.3]],who:[[`aurorabbit`,12],[`blubbin`,18.5],[`snowcap`,28],[`skimmel`,48],[`blubbin`,82.5],[`snowcap`,94],[`skimmel`,104],[`aurorabbit`,126],[`blubbin`,136.5],[`skimmel`,150],[`blubbin`,162.5],[`skimmel`,176]],feats:[[`vent`,24],[`snap`,32],[`gnats`,42,6],[`vent`,54],[`latch`,60],[`snap`,74],[`jar`,77,7],[`vent`,88],[`pod`,98],[`snap`,101],[`gnats`,108,6],[`vent`,119],[`jar`,122,8],[`snap`,131],[`vent`,144],[`gnats`,154,7],[`snap`,157],[`pod`,168],[`vent`,180],[`snap`,194],[`jar`,197,7]],rocks:7}],ember:[{w:196,void:.2,segs:[[-20,24,1.8,.7],[30,52,2.1,.7],[58,86,1.8,.8],[92,124,2,.7],[130,146,1.8,.7],[152,172,2.2,.7],[178,226,1.9,.7]],who:[[`cindercat`,13],[`kilnkin`,34],[`emberoo`,46],[`cindercat`,66],[`kilnkin`,78],[`emberoo`,98],[`cindercat`,108],[`cindercat`,120],[`kilnkin`,135],[`emberoo`,141],[`kilnkin`,158],[`emberoo`,168]],feats:[[`vent`,20],[`snap`,38],[`vent`,42],[`jar`,55,7],[`gnats`,62,6],[`snap`,72],[`vent`,82],[`pod`,89],[`snap`,103],[`vent`,114],[`jar`,116,6],[`ray`,128,5],[`snap`,144],[`vent`,149],[`gnats`,154,7],[`snap`,165],[`jar`,175,7],[`vent`,182]],rocks:6},{w:218,void:.2,segs:[[-20,18,1.9,.7],[24,42,2.2,.7],[48,62,1.8,.7],[68,92,2.2,.8],[98,114,1.8,.6],[120,142,2,.7],[148,164,1.8,.7],[170,192,2.2,.7],[198,246,1.9,.7]],who:[[`emberoo`,14],[`phoenling`,21],[`cindercat`,33],[`kilnkin`,55],[`emberoo`,76],[`cindercat`,88],[`kilnkin`,106],[`phoenling`,117],[`cindercat`,136],[`emberoo`,152],[`cindercat`,176],[`emberoo`,188]],feats:[[`vent`,28],[`snap`,38],[`gnats`,44,6],[`ray`,50,5],[`vent`,58],[`jar`,65,7],[`snap`,72],[`vent`,82],[`snap`,85],[`pod`,95],[`ray`,100,6],[`gnats`,110,7],[`vent`,124],[`snap`,130],[`jar`,133,6],[`ray`,145,5],[`vent`,156],[`snap`,161],[`gnats`,166,8],[`jar`,172,7],[`pod`,180],[`snap`,184],[`vent`,195]],rocks:5}]},{sin:oe,cos:se,PI:ce,abs:N,min:P,max:le,floor:ue,hypot:de,sign:fe}=Math,pe=(e,t,n)=>e<t?t:e>n?n:e,me=(e,t,n)=>(n=pe((n-e)/(t-e),0,1))*n*(3-2*n),he=class{constructor(e,t,n){this.w0=e;let r=this.L=ae[t][n];this.zone=t,this.part=n,this.x0=0,this.w=r.w,this.k=e.k,this.seed=n*7+t.length*3,this.t=0,this.front=-20,this.ring=r.w-4,this.ringT=0,this.burnT=0,this.saved=0,this.got=[],this.seat=null,this.calmT=0,this.latch=null,this.rockT=4,this.falls=[],this.over=!1,this.speed=(r.w+14)/({moss:176,glass:172,isles:178,ice:170,ember:156}[t]*e.d.sun)*(1+e.loop*.08),this.who=r.who.map(([e,t],n)=>{let r=a[e],i=this.segAt(t),o=r.move;return{id:n,sp:e,x:t,y:this.floorAt(t),home:t,g:i,move:o,st:`free`,hid:o===`dome`||o===`burrow`,hp:o===`dome`?4:0,dir:n%2?1:-1,t:n*.7,vx:0,face:1,up:1,wait:.5+n*.2,dw:0,call:!1,see:1,ang:0,ph:n*1.9,flash:0,sq:0,walk:0}}),this.total=this.who.length/2,this.feats=r.feats.map(([t,n,r],i)=>({k:t,x:n,a:r,i,on:!0,t:i*1.37%3,hp:Math.ceil(3*e.d.hp),flash:0,ang:i,open:0,y:t===`mill`?r:this.floorAt(n)}));for(let t of this.feats)t.k===`jar`&&e.pick({kind:`oil`,x:t.x,y:t.a,hang:!0,amt:z.oilJar,jar:!0}),t.k===`pod`&&e.pick({kind:`pod`,arm:[`scatter`,`acorn`,`tendril`][t.i%3],cyc:!0,x:t.x,y:7.5,hang:!0});e.players.forEach((e,t)=>{e.x=5+t*2,e.y=9.5,e.L=0,e.riders=[],e.inv=2}),e.cam=le(5,e.hw-7),this.camT=e.cam}segAt(e){let t=null,n=1e9;for(let r of this.L.segs){let i=e<r[0]?r[0]-e:e>r[1]?e-r[1]:0;i<n&&(n=i,t=r)}return t}floorAt(e){for(let t of this.L.segs)if(e>=t[0]&&e<=t[1]){let n=P(1,(e-t[0])/1.2,(t[1]-e)/1.2),r=t[3],i=this.seed;return t[2]+r*(.62*oe(e*.23+i)+.3*oe(e*.61+i*2)+.08*oe(e*1.7+i))-(1-n)*(1-n)*.5}return this.L.void??1}solid(e){return this.L.segs.some(t=>e>=t[0]&&e<=t[1])}lowAt(e){return le(this.floorAt(e),1.4)+2.5*this.k}roofAt(e){let t=99;for(let[n,r,i]of this.L.roof||[]){let a=e<n?n-e:e>r?e-r:0;a<2.5&&(t=P(t,i+6*me(0,2.5,a)))}return t}leftKinds(){return this.who.filter(e=>e.st!==`home`).map(e=>e.sp)}mateHeld(e){if(this.seat&&this.seat!==e&&this.seat.sp===e.sp)return!0;for(let t of this.w0.players)for(let n of t.riders)if(n!==e&&n.sp===e.sp)return!0;return!1}calmAll(e){this.calmT=e;for(let e of this.who)e.st===`free`&&(e.hid=!1,e.hp=0)}shake(e){if(!(e.shaken>this.t)&&(e.shaken=this.t+1,e.riders.length)){for(let t of e.riders)this.drop(t,e.bx,e.by);e.riders=[],this.w0.e(`shaken`,{x:e.bx,y:e.by})}}drop(e,t,n){e.st=`fall`,e.x=t+(e.id%2?.4:-.4),e.y=n,e.t=0,e.vx=(e.id%2?1:-1)*1.2}scare(e){for(let t of this.who)t.st===`free`&&!t.hid&&N(t.x-e)<5&&(t.dir=fe(t.x-e)||1,t.flee=1)}hitBy(e){let t=this.w0;for(let n of this.feats)if(n.on&&n.k===`snap`&&de(e.x-n.x,e.y-n.y-.55)<.75+e.r)return n.hp-=e.dmg,n.flash=1,n.hp<=0?(n.on=!1,t.stat.kills++,t.meter=P(z.bloomNeed,t.meter+1.5),t.addScore(200,n.x,n.y+.6),t.e(`kill`,{x:n.x,y:n.y+.6,type:`snap`,r:.7,vx:0,vy:0}),n.i%2&&t.oilDrop(n.x,n.y+1.6)):t.e(`hit`,{x:e.x,y:e.y}),!0;for(let n of this.who)if(n.st===`free`&&n.hid&&n.move===`dome`&&de(e.x-n.x,e.y-n.y-.5)<.95+e.r)return n.hp-=e.dmg,n.flash=1,n.hp<=0?(n.hid=!1,n.t=0,t.e(`crack`,{x:n.x,y:n.y+.5,sp:n.sp}),t.addScore(150,n.x,n.y+1,!1)):t.e(`chip`,{x:e.x,y:e.y}),!0;let n=this.latch;return n&&n.st!==`go`&&N(e.x-n.x)<.45+e.r&&e.y<n.y-.5&&e.y>n.y-n.L-.6&&n.L>.8?(n.hp-=e.dmg,n.flash=1,t.e(`ping`,{x:e.x,y:e.y}),n.hp<=0&&(t.stat.cut++,t.e(`cut`,{x:n.x,y:n.y-1}),n.got&&=(this.drop(n.got,n.x,n.y-n.L),null),n.st=`go`,t.addScore(1500,n.x,n.y,!1),t.say(`cut`,!1)),!0):!1}live(e,t){let n=this.w0,r=e.call=this.mateHeld(e),i=r||this.calmT>0,a=i?.35:1,o=le(e.g[0]+.9,e.home-7),s=P(e.g[1]-.9,e.home+7),c=n.near(e.x),l=c.x-e.x,u=e.x;e.t+=t,e.flash=le(0,e.flash-t*6),e.sq=le(0,e.sq-t*4);let d=!0,f=()=>{e.x<=o&&(e.x=o,e.dir=1),e.x>=s&&(e.x=s,e.dir=-1)};if(e.flee>0)e.flee-=t,e.x+=e.dir*5*t*a,f(),e.y=this.floorAt(e.x);else switch(e.hid&&e.move===`dome`?`still`:e.move){case`walk`:case`dome`:(e.t*.4+e.ph)%2<1.25?e.x+=e.dir*1.25*a*t:(e.t*.4+e.ph)%2<1.27&&n.r()<.1&&(e.dir*=-1),f();break;case`shy`:n.o.charm!==`whistle`&&!i&&N(l)<4.5&&(N(c.vx)>5.2||c.vy<-5.2)&&!(e.run>0)&&(e.run=1.1,e.dir=-fe(l)||1,e.x<=o+.5&&(e.dir=1),e.x>=s-.5&&(e.dir=-1),n.e(`startle`,{x:e.x,y:e.y})),e.run>0?(e.run-=t,e.x+=e.dir*6.2*t):(e.t*.5+e.ph)%2<.7&&(e.x+=e.dir*.9*a*t),f();break;case`hop`:{let r=e.sp===`emberoo`;if(e.up>=1)e.wait-=t*(i?.4:1),e.wait<=0&&!(i&&n.r()<.5)?(e.up=0,e.fx=e.x,n.r()<.35&&(e.dir*=-1),e.tx=e.x+e.dir*(r?3.4:2.1),(e.tx<o||e.tx>s)&&(e.dir*=-1,e.tx=pe(e.x+e.dir*2.1,o,s)),n.e(`hop`,{x:e.x})):e.wait<=0&&(e.wait=.6);else{e.up+=t/(r?.85:.6);let i=P(1,e.up);e.x=e.fx+(e.tx-e.fx)*i,e.y=this.floorAt(e.x)+(r?9:5.6)*i*(1-i),d=!1,e.up>=1&&(e.wait=.45+n.r()*.6,e.sq=1)}break}case`burrow`:{let t=i?1.6:(e.t+e.ph)%5.2;t<2.6&&t>.5?e.hid=!1:i||(e.hid||(e.hid=!0,n.e(`dig`,{x:e.x,y:e.y})),t>3&&!e.moved&&(e.moved=!0,e.x=pe(e.home+(n.r()*2-1)*5,o,s))),t<2.6&&(e.moved=!1),e.peek=e.hid?t<.5||t>4.5?.3:0:1;break}case`roll`:e.dz>0?(e.dz-=t*(i?.3:1),e.ang*=1-P(1,t*8)):(e.x+=e.dir*5.4*a*t,e.ang-=e.dir*5.4*a*t/.45,(e.x<=o||e.x>=s)&&(f(),e.dz=2.1,e.ang=0,n.e(`bump`,{x:e.x,y:e.y})));break;case`glint`:{let n=(e.t+e.ph)%3.4;e.see+=((i||n<1.7?1:0)-e.see)*P(1,t*7),e.see<.4&&(e.x+=e.dir*3*t,f());break}case`float`:{let t=le(1.6,e.g[2]);e.x=e.home+oe(e.t*.5+e.ph)*1.6*a,e.y=t+2.4+1.7*oe(e.t*.8+e.ph),d=!1;break}case`swing`:{let t=(i?.45:.95)*oe(e.t*1.7+e.ph);e.ang=t,e.py=this.floorAt(e.home)+4.9,e.x=e.home+oe(t)*2.6,e.y=e.py-se(t)*2.6-.9,d=!1;break}case`leap`:if(e.up>=1){if(e.wait-=t*(i?.15:1),e.wait<=0){let t=this.L.segs,r=t.indexOf(e.g),i=pe(r+(n.r()<.5?-1:1),0,t.length-1);i!==r&&N(i-t.indexOf(e.g0||=e.g))<2&&(e.ng=t[i],e.fx=e.x,e.fy=e.y,e.tx=i>r?e.ng[0]+1.6:e.ng[1]-1.6,N(e.tx-e.x)<16&&(e.up=0,e.dir=i>r?1:-1,n.e(`hop`,{x:e.x}))),e.wait=1}else{let n=pe(e.home,e.g[0]+1,e.g[1]-1);e.wait<.8&&e.wait>.2?e.x+=pe((e.dir>0?e.g[1]-1.5:e.g[0]+1.5)-e.x,-3*t,3*t):e.x+=pe(n-e.x,-1*t,+t)}}else{e.up+=t/1.25;let r=P(1,e.up),i=this.floorAt(e.tx);e.x=e.fx+(e.tx-e.fx)*r,e.y=e.fy+(i-e.fy)*r+13*r*(1-r),d=!1,e.up>=1&&(e.g=e.ng,e.wait=1.6+n.r(),e.sq=1)}break;case`glide`:e.t*(i?.3:.75)+e.ph,e.gt=(e.gt||0)+t*(i?.3:.75),e.x=e.home+oe(e.gt+e.ph)*5.5,e.y=6.4+oe((e.gt+e.ph)*2)*1.5,d=!1;break;case`slide`:{e.sv??=e.dir*4.6;let n=e.g[0]+.8,r=e.g[1]-.8;e.x+=e.sv*a*t,e.x<le(n,e.home-12)&&(e.x=le(n,e.home-12),e.sv=N(e.sv),e.sq=1),e.x>P(r,e.home+12)&&(e.x=P(r,e.home+12),e.sv=-N(e.sv),e.sq=1),e.dir=fe(e.sv);break}case`hole`:{let t=i?1:(e.t+e.ph)%4.2,r=t<2.4?P(1,t*3,(2.4-t)*3):0;r>.5&&e.hid&&n.e(`splash`,{x:e.x,y:this.L.void}),e.hid=r<.5,e.y=this.L.void-1.1+r*1.15,d=!1;break}case`dark`:!i&&n.time-(n.fired||-9)<.7&&N(l)<11&&(e.run>0||n.e(`startle`,{x:e.x,y:e.y}),e.run=.7,e.dir=-fe(l)||1,e.x<=o+.3&&(e.dir=1),e.x>=s-.3&&(e.dir=-1)),e.run>0?(e.run-=t,e.x+=e.dir*6.6*t):(e.t*.45+e.ph)%2<1&&(e.x+=e.dir*1.1*a*t),f()}d&&(e.y=this.floorAt(e.x)),e.vx=(e.x-u)/t,e.walk+=N(e.vx)*t,N(e.vx)>.2&&(e.face=fe(e.vx)),r&&N(l)>.3&&(e.face=fe(l))}can(e){return e.st===`free`&&!e.hid&&!(e.move===`roll`&&!(e.dz>0)&&!e.call&&this.calmT<=0)&&!(e.move===`glint`&&e.see<.5)}pair(e,t,n){let r=this.w0;e.st=t.st=`home`,this.saved++,this.got.push(e.sp),r.homeK.push(e.sp),r.stat.pairs++,r.row++,r.stat.pairRow=le(r.stat.pairRow,r.row),r.stat.seen[e.sp]=!0,r.stat.count[e.sp]=(r.stat.count[e.sp]||0)+1,n&&r.stat.twofer++;let i=a[e.sp];r.meter=P(z.bloomNeed,r.meter+5),r.gain(z.oilPair,e.x,e.y),r.addScore((i.rare?3e3:1e3)*P(5,r.row)*(n?1.5:1),r.near(e.x).x,r.near(e.x).y+1,!1),r.e(`pair`,{sp:e.sp,x:r.near(e.x).x,y:r.near(e.x).y,n:this.saved,total:this.total,one:n,rare:i.rare}),r.say(`pair1`),i.rare&&r.say(`rare`,!1),this.saved===this.total&&(this.doneT=1.6,r.say(`all`,!1))}dock(e){let t=this.w0;for(let n of[...e.riders])if(this.seat&&this.seat.sp===n.sp){let t=this.seat;this.seat=null,this.pair(t,n,t.via===e.dockN)}else{if(this.seat){let n=this.seat;this.drop(n,e.x,e.y-.6),t.row=0,t.e(`bumped`,{x:e.x,y:e.y,sp:n.sp}),t.say(`mix`)}n.st=`seat`,n.via=e.dockN,this.seat=n,t.e(`seat`,{sp:n.sp,x:e.x,y:e.y}),t.say(`seat`)}e.riders=[],e.dockN=(e.dockN||e.id*1e6)+1}step(e){let t=this.w0,n=this.k;if(this.t+=e,this.over)return;this.calmT>0?this.calmT-=e:t.phase===`rescue`&&(this.front+=this.speed*e*(this.saved===this.total?2:1));{let n=t.players,r=pe(n.reduce((e,t)=>e+t.x,0)/n.length+n.reduce((e,t)=>e+pe(t.vx,-10,10),0)/n.length*.16,t.hw-7,this.w-t.hw+5);t.cam+=(r-t.cam)*P(1,e*5)}for(let n of this.who)if(n.st===`free`)N(n.x-t.cam)<34&&this.live(n,e),n.x<this.front-1&&t.phase===`rescue`&&(n.st=`taken`,t.e(`taken`,{x:n.x,y:n.y,sp:n.sp}),t.say(`taken`));else if(n.st===`fall`){if(n.t+=e,n.y-=2.3*e,n.x+=n.vx*e+oe(n.t*2.6)*.8*e,n.vx*=1-e*.4,!this.solid(n.x)){let t=this.segAt(n.x);n.x+=pe(pe(n.x,t[0]+1.5,t[1]-1.5)-n.x,-3.4*e,3.4*e)}let t=this.floorAt(n.x);n.y<=t&&this.solid(n.x)&&(n.st=`free`,n.y=t,n.g=this.segAt(n.x),n.home=pe(n.x,n.g[0]+2,n.g[1]-2),n.hid=!1,n.up=1,n.wait=1,n.sq=1,n.flee=0,[`float`,`swing`,`glide`,`hole`,`dome`,`leap`].includes(n.move)&&(n.move=`walk`))}let r=z.basket*n*(t.o.charm===`basket`?1.35:1);for(let i of t.players){if(i.L>.15&&i.riders.length<2){for(let n of this.who)if(this.can(n)){if(!(N(n.x-i.bx)<r&&N(n.y+.35-i.by)<1)){n.dw=0;continue}let a=i.riders[0];if(a&&a.sp!==n.sp&&(n.dw+=e,n.dw<.7))continue;if(n.st=`cradle`,n.dw=0,i.riders.push(n),t.e(`catch`,{x:n.x,y:n.y,sp:n.sp,n:i.riders.length}),t.say(`catch1`),i.riders.length>1)break}}i.riders.forEach((t,r)=>{t.x=i.bx+(i.riders.length>1?(r?.38:-.38)*n:0),t.y=i.by-.28,t.face=i.riders.length>1&&i.riders[0].sp!==i.riders[1].sp?r?1:-1:r?-1:1,t.t+=e}),i.L<.12&&i.riders.length&&this.dock(i)}for(let n of this.feats){if(!n.on)continue;n.flash=le(0,n.flash-e*6);let r=n.x-t.cam;if(N(r)>30)continue;n.t+=e;let i=t.near(n.x);if(n.k===`snap`){n.y=this.floorAt(n.x);let a=n.t%(3.1/t.fireK);if(n.open=pe((a-3.1/t.fireK+.7)/.5,0,1),a<e&&N(r)<t.hw-1&&this.calmT<=0){let e=pe(Math.atan2(i.x-n.x,i.y-n.y-1),-1.2,1.2);t.fan(n.x,n.y+1,t.zoneI>2?4:t.zoneI?3:2,.5,3.6,{ice:4,glass:5,ember:3}[this.zone]??0,e),t.e(`eshot`,{x:n.x})}}if(n.k===`vent`&&n.t%5.2<e&&this.calmT<=0&&(t.haze(`pillar`,{x:n.x,y:this.floorAt(n.x),h:6.4,w:1.5,warn:1.1*t.d.warn,dur:1.3,ev:`geyser`,look:this.zone}),t.e(`ventwarn`,{x:n.x})),n.k===`ray`&&n.t%6.4<e&&this.calmT<=0){let e=ue(n.t/6.4)%2?1:-1;t.haze(`pillar`,{x:n.x-e*n.a,y:0,w:1,warn:1.1*t.d.warn,dur:2.6,vx:0,ev:`ray`,look:`ray`,dir:e,span:n.a}),t.e(`beamwarn`,{x:n.x})}if(n.k===`mill`){n.ang+=e*(this.calmT>0?.2:1.15)*(n.i%2?1:-1);for(let e of t.players)for(let r=0;r<4;r++){let i=n.ang+r*ce/2,a=e.x-n.x,o=e.y-n.y,s=pe(a*se(i)+o*oe(i),.3,2.5);de(a-se(i)*s,o-oe(i)*s)<.24+z.hitR&&t.hurt(e)}}if(n.k===`gnats`&&!n.done&&i.x>n.x-9){n.done=!0;for(let e=0;e<n.a;e++)t.spawn(this.zone===`ember`||this.zone===`moss`&&e%2?`burr`:`dart`,t.cam+t.hw+1.5+e*1.3,0,{path:`gnat`,i:e,n:n.a,x0:t.cam+t.hw+1.5+e*1.3,cy:this.floorAt(n.x)+3.6+e%2*.8,s:1});t.e(`entry`,{x:n.x})}n.k===`latch`&&!n.done&&i.x>n.x-6&&(n.done=!0,this.latch={x:t.cam+t.hw+3,y:t.H-1.6,L:0,st:`come`,t:0,hp:6*t.d.hp,got:null,n:0,flash:0,tgt:null},t.say(`latchin`,!1),t.e(`latchin`))}for(let e of t.haz)e.on&&e.look===`ray`&&e.hot&&(e.vx=e.dir*e.span*2/e.dur);if(this.latch&&this.doLatch(this.latch,e),this.L.rocks&&(this.rockT-=e,this.rockT<=0&&t.phase===`rescue`)){this.rockT=this.L.rocks/t.fireK*(.7+t.r()*.6);let e=pe(t.near(t.cam).x+(t.r()*2-1)*6+2,3,this.w);this.falls.push({x:e,t:1.2*t.d.warn}),t.e(`mark`,{x:e,y:this.floorAt(e)})}for(let r=this.falls.length;r--;){let i=this.falls[r];i.t-=e,i.t<=0&&(this.falls.splice(r,1),t.haze(`rock`,{x:i.x,y:t.H+1,vy:-7*t.d.shot,r:.5*n,va:3,life:6,hp:3}),t.e(`rockfall`,{x:i.x}))}let i=!1;for(let n of t.players)if(n.x<this.front+.6&&t.phase===`rescue`&&(i=!0,t.burn(6.5*e),t.over))return;this.hot=i,this.burnT=i?this.burnT+e:le(0,this.burnT-e),i&&ue(this.t*3)!==ue((this.t-e)*3)&&t.e(`scorch`),this.front>t.cam-t.hw&&!this.warned&&(this.warned=!0,t.say(`sun`,!1),t.e(`sun`)),this.burnT>2.6||this.front>this.w-3?(this.over=!0,t.endRescue(`sun`)):(t.players.every(e=>N(e.x-this.ring)<2.4)?(this.ringT+=e,this.saved<this.total&&this.ringT>.2&&t.say(`more`,!this.said1),this.said1=!0):this.ringT=le(0,this.ringT-e*2),this.ringT>(this.saved<this.total?2.2:.8)?(this.over=!0,t.endRescue(`ring`)):this.doneT>0&&(this.doneT-=e,this.doneT<=0&&(this.over=!0,t.endRescue(`all`))))}doLatch(e,t){let n=this.w0;e.t+=t,e.flash=le(0,e.flash-t*6);let r=(n,r)=>{let i=pe(n-e.x,-r*t,r*t);return e.x+=i,e.vx=i/t,N(n-e.x)<.1};if(e.st===`come`||e.st===`seek`)(!e.tgt||e.tgt.st!==`free`||e.tgt.hid)&&(e.tgt=this.who.filter(e=>e.st===`free`&&!e.hid&&N(e.x-n.cam)<n.hw+4&&e.x>this.front+3).sort((t,n)=>N(t.x-e.x)-N(n.x-e.x))[0]),e.tgt?r(e.tgt.x,4.2)&&e.t>1.5&&(e.st=`warn`,e.t=0,n.e(`hookwarn`,{x:e.x,y:e.y})):(r(n.cam+5,3),e.t>9&&(e.st=`go`));else if(e.st===`warn`)e.tgt&&r(e.tgt.x,3),e.t>1.1&&(e.st=`down`,e.t=0);else if(e.st===`down`){e.L=P(e.y-this.floorAt(e.x)-.6,e.L+6*t);let r=e.tgt;r&&r.st===`free`&&!r.hid&&N(r.x-e.x)<1&&N(r.y-(e.y-e.L))<1.3?(e.got=r,r.st=`hook`,e.st=`up`,n.e(`hooked`,{x:r.x,y:r.y,sp:r.sp})):e.t>3&&(e.st=`up`)}else e.st===`up`?(e.L-=3.4*t,e.L<=0&&(e.L=0,e.got&&(e.got.st=`taken`,n.e(`taken`,{x:e.x,y:e.y,sp:e.got.sp,latch:1}),n.say(`taken2`,!1),e.got=null,e.n++),e.tgt=null,e.t=0,e.st=e.n>=2?`go`:`seek`)):e.st===`go`&&(e.L=le(0,e.L-8*t),e.y+=3*t,e.x+=5*t,e.y>n.H+4&&(this.latch=null));e.got&&(e.got.x=e.x,e.got.y=e.y-e.L-.6)}},ge=1/120,{sin:_e,cos:ve,PI:ye,abs:be,min:xe,max:Se,floor:Ce,hypot:F,atan2:we,sqrt:e,sign:Ee}=Math,I=ye*2,et=(e,t,n)=>e<t?t:e>n?n:e,L={spore:0,needle:1,ring:2,petal:3,hail:4,spark:5},R=[`scatter`,`acorn`,`tendril`],tt=e=>Array.from({length:e},()=>({on:!1})),nt=class{constructor(e){this.o=Object.assign({mode:`story`,zone:0,diff:`normal`,players:1,seed0:`pip`,charm:`none`,seed:1,loop:0,W:20,H:14.4,scale:1,bpm:()=>100,continues:3},e),this.r=(e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296})(this.o.seed),this.d=Ta[this.o.diff],this.ev=[],this.W=this.o.W,this.H=this.o.H,this.k=this.o.scale,this.hw=this.W/2,this.time=0,this.beat=0,this.pull=0,this.score=0,this.chain=0,this.chainT=0,this.mult=1,this.oilMax=100*(this.o.charm===`flask`?1.2:1),this.oil=this.oilMax,this.continues=this.o.continues,this.used=0,this.foes=tt(64),this.bolts=tt(180),this.shots=tt(480),this.picks=tt(24),this.haz=tt(40),this.cam=0,this.players=Array.from({length:this.o.players},(e,t)=>({id:t,x:this.o.players>1?t?3:-3:0,y:5.2*this.k,vx:0,vy:0,roll:0,fireT:0,inv:1.5,arm:this.o.seed0,lvl:1,recoil:0,L:0,bx:0,by:0,riders:[],in:{x:0,y:0,slow:!1,fire:!1,lower:!1,bloom:!1,tx:null,ty:null}})),this.stat={kills:0,bestMult:1,pods:0,blooms:0,oil:0,pluck:0,graze:0,hits:0,arkHits:0,pairs:0,twofer:0,pairRow:0,clean:0,cut:0,shotsFired:0,seen:{},count:{},boss:{},neat:0,dryZones:0},this.row=0,this.meter=this.o.charm===`petal`?z.bloomNeed/2:0,this.boss=null,this.zoneI=this.o.zone,this.loop=this.o.loop,this.over=!1,this.won=!1,this.said={},this.rushT=0,this.attackT=180,this.slowmo=0,this.freeze=0,this.gust=0,this.torn=0,this.homeK=[],this.scene=`orbit`,this.res=null,this.startZone()}get zone(){return Te[this.zoneI]}get speed(){return 1+this.loop*.07}get arkY(){return 2.15*this.k}get arkW(){return 6*this.k*(this.W<14?.92:1)}get arkTop(){return this.arkY+.55*this.k}e(e,t){this.ev.push([e,t||{}])}say(e,t=!0){t&&this.said[e]||(this.said[e]=1,this.e(`say`,{k:e}))}px(e){return e*(this.hw-.9*this.k)}startZone(){this.bpm=this.o.bpm(this.zone)*this.speed,this.waveI=-1,this.torn=0,this.landed=0,this.miniDone=!1,this.arkHit0=this.stat.arkHits,this.clearAll(),this.scene=`orbit`,this.res=null,this.lastDrop=this.beat,this.set(`intro`);let e=this.o.from||0;e&&!this.startedAt&&(this.startedAt=!0,e===1&&(this.waveI=4,this.landed=1),e===2&&(this.waveI=7,this.landed=2,this.miniDone=!0)),this.e(`zone`,{zone:this.zone,loop:this.loop,first:this.time<.1}),this.o.mode===`pasture`&&(this.set(`gap`),this.landed=this.pastN?this.pastN%2:0,this.toGround())}clearAll(){for(let e of[this.foes,this.shots,this.haz,this.bolts,this.picks])for(let t of e)t.on=!1;this.boss=null,this.queue=[]}set(e){this.phase=e,this.phaseT=0,this.phaseB=this.beat}nextWave(){let e=c[this.zone];this.o.mode===`attack`?(this.waveI++,this.set(`wave`),this.spawnWave(e[(this.waveI*3+2)%8])):this.waveI===4&&this.landed===0?this.toGround():this.waveI===4&&!this.miniDone?(this.miniDone=!0,this.warn(u[this.zone],!0)):this.waveI===7&&this.landed===1?this.toGround():this.waveI>=7?this.warn(l[this.zone],!1):(this.waveI++,this.set(`wave`),this.spawnWave(e[this.waveI]))}toGround(){this.set(`toGround`),this.clearAll();for(let e of this.players)e.L=0;this.e(`land`,{zone:this.zone,part:this.landed}),this.o.auto&&this.beginRescue()}beginRescue(){this.scene=`ground`,this.res=new he(this,this.zone,this.landed),this.set(`rescue`),this.e(`ground`,{part:this.landed})}endRescue(e){let t=this.res;if(this.phase!==`rescue`)return;let n=t.saved>=t.total;this.set(`toOrbit`),n&&(this.stat.clean++,this.addScore(5e3,this.cam,8,!1)),this.o.charm!==`petal`&&(this.meter=xe(z.bloomNeed,this.meter+4)),this.e(`lift`,{saved:t.saved,total:t.total,why:e,all:n,kinds:t.got,left:t.leftKinds()}),this.o.auto&&this.backUp()}backUp(){this.landed++,this.scene=`orbit`,this.res=null,this.clearAll(),this.cam=0,this.players.forEach((e,t)=>{e.x=this.players.length>1?t?3:-3:0,e.y=5.2*this.k,e.L=0,e.riders=[],e.inv=1.5}),this.o.mode===`pasture`?(this.pastN=(this.pastN||0)+1,this.zoneI=Ce(this.pastN/2)%5,this.loop=Ce(this.pastN/10),this.startZone()):(this.set(`gap`),this.e(`orbit`,{}))}warn(e,t){this.pending=e,this.mini=t,this.set(`warn`),this.e(`warn`,{id:e,mini:t}),this.say(this.zone+(t?`_mini`:`_boss`),!1);for(let e of this.shots)e.on&&this.puff(e)}spawnWave(e){if(this.def=e,this.queue=[],e.g.forEach(([e,t,n,r],i)=>{let a=t+(this.loop&&e!==`prism`?1:0)+ +(this.o.players>1);this.W<14&&a>3&&e!==`ribbon`&&(a=Math.ceil(a*.8));let o={fall:.8,arc:.55,ess:.5,esr:.5,loop:.5,gap:.5,weave:.28,weaver:.28,latch:.8}[n]??.25;for(let t=0;t<a;t++)this.queue.push({b:this.beat+r+t*o,type:e,path:n,i:t,n:a,gi:i})}),this.queue.sort((e,t)=>e.b-t.b),this.e(`wave`,{i:this.waveI}),e.teach&&this.say(e.teach),e.drop&&(this.podAt=this.beat+5),e.oil)for(let t=0;t<e.oil;t++)this.oilDrop(this.px(-.5+t*.5),this.H+1+t*1.6)}spawn(e,t,n,r){let i=this.foes.find(e=>!e.on);if(!i)return null;let a=s[e];return Object.assign(i,{on:!0,type:e,x:t,y:n,vx:0,vy:0,r:a.r*this.k,hp:Math.max(1,Math.round(a.hp*this.d.hp)),st:``,t:0,age:0,i:0,n:1,path:`hang`,cx:t,cy:n,ph:this.r()*6,flash:0,tele:0,open:1,face:1,last:-1,ang:0,off:Ce(this.r()*8),spin:(this.r()-.5)*4,x0:t,y0:n,mate:null,aim:0,sc:1,late:!1,gone:!1},r||{}),i}enter(e){let{type:t,path:n,i:r,n:i}=e,a=this.H,o=(e.gi+this.waveI)%2?1:-1,s=this.px(i>1?(r+.5)/i*1.8-.9:0),c={path:n,i:r,n:i,s:o},l;if(n===`fall`){let e=this.px(this.r()*1.9-.95);(l=this.spawn(t,e,a+1,{...c,x0:e,tx:et((this.r()*1.7-.85)*this.arkW,-this.arkW+.4,this.arkW-.4),bow:(this.r()-.5)*5,dur:(4.3+this.r()*1.3)/this.speed,sc:.8+this.r()*.5}))&&(l.r*=l.sc)}else if(n===`latch`){let e=r%2?1:-1;l=this.spawn(t,e*(this.hw+1),a*.7,{...c,tx:((r+.5)/i*1.7-.85)*this.arkW,dur:2.8/this.speed})}else if(n===`hang`||n===`post`)l=this.spawn(t,s,a+1.5,{...c,cx:s,cy:a-(n===`post`?1.7:2.6+r%2*1.5)*this.k});else if(n===`pair`){let e=this.px((r+.5)/i*1.7-.85),n=t===`prism`?0:1;l=this.spawn(t,o*(this.hw+1.4),a*.8,{...c,cx:e,cy:a-(t===`prism`?4.6:2.6)*this.k,back:n})}else l=n===`wheel`?this.spawn(t,0,a+2,{...c,wh:e.gi}):this.spawn(t,o*(this.hw+1.2),a*.8,c);return l&&r%3==0&&this.e(`entry`,{x:l.x,type:t}),l}haze(e,t){let n=this.haz.find(e=>!e.on);return n?Object.assign(n,{on:!0,kind:e,x:0,y:0,vx:0,vy:0,t:0,w:1,r:.5,a:0,va:0,dur:1,life:9,hot:!1,src:null,ph:this.r()*6,warn:z.warn*this.d.warn,hp:1},t):null}pick(e){let t=this.picks.find(e=>!e.on);return t&&Object.assign(t,{on:!0,kind:`oil`,x:0,y:0,vx:0,vy:-1.5,t:0,hang:!1,amt:z.oilDrop},e)}oilDrop(e,t,n){return this.pick({kind:`oil`,x:e,y:t,vy:-1.7,amt:n||z.oilDrop})}drop(e,t,n){this.lastDrop=this.beat;let r=this.players[0].arm,i=n||(this.r()<.45&&r!==`pip`?r:R[Ce(this.r()*3)]);return this.say(`pod`),this.e(`supply`,{x:e}),this.pick({kind:`pod`,arm:i,x:e,y:t,vy:-1.25,cyc:!n})}bolt(e,t,n,r,i,a,o){let s=this.bolts.find(e=>!e.on);if(!s)return null;let c=z.boltSpeed*(r===`acorn`?.85:1);return Object.assign(s,{on:!0,x:e,y:t,vx:_e(n)*c,vy:ve(n)*c,a:n,kind:r,dmg:i,r:a*this.k,pl:o,t:0,pierce:r===`acorn`?3:0,hit:null})}fire(e){let t=this.scene===`ground`,n=e.y+(t?-.55:.75)*this.k,r=e.x,i=e.lvl,a=t?ye:0,o=a,s=z.move,c=null,l=z.assist*this.d.assist,u=e=>{let t=we(e.x-r,e.y-n)-a;(t=be((t+ye*5)%I-ye))<l&&(l=t,c=e)};for(let e of this.foes)e.on&&u(e);if(this.boss)for(let e of this.boss.parts)e.on&&!e.shield&&u(e);if(c&&(o=we(c.x-r,c.y-n)),e.arm===`pip`){let t=[1,2,2,3][i-1];s=[8,8,10,11][i-1];for(let i=0;i<t;i++)this.bolt(r+(i-(t-1)/2)*.26,n,o,`pip`,1,.15,e)}if(e.arm===`scatter`){let t=[3,4,5,7][i-1];s=[6,6.5,7,7][i-1];for(let a=0;a<t;a++)this.bolt(r,n,o+(a-(t-1)/2)*[.17,.15,.13,.11][i-1],`scatter`,.6,.13,e)}if(e.arm===`acorn`&&(s=[3.4,3.8,4.2,4.6][i-1],this.bolt(r,n,o,`acorn`,[2.2,2.9,3.6,4.4][i-1],[.24,.28,.33,.38][i-1],e)),e.arm===`tendril`){let t=[2,2,3,4][i-1];s=[5,6,6,6.5][i-1];for(let i=0;i<t;i++)this.bolt(r,n,o+(i-(t-1)/2)*.3,`tendril`,.75,.14,e)}e.fireT=1/s,e.recoil=1,this.stat.shotsFired++,this.fired=this.time,this.e(`fire`,{arm:e.arm,x:r,y:n,a:o,p:e.id})}shoot(e,t,n,r,i=0,a){let o=0;for(let e of this.shots)e.on&&o++;if(o>440)return null;let s=this.shots.find(e=>!e.on);return s?(r*=this.d.shot*(1+this.loop*.04),Object.assign(s,{on:!0,x:e,y:t,vx:_e(n)*r,vy:ve(n)*r,kind:i,r:[.13,.1,.17,.13,.13,.12][i]*this.k,t:0,g:0,wave:0,bx:e,by:t,a:n,v:r,life:9,grazed:!1,turn:0,acc:0},a||{})):null}near(e){let t=this.players[0];for(let n of this.players)be(n.x-e)<be(t.x-e)&&(t=n);return t}aim(e,t,n=5){let r=this.near(e),i=F(r.x-e,r.y-t)/Se(1,n*this.d.shot)*this.d.lead;return we(r.x+r.vx*i-e,r.y+r.vy*i*.5-t)}fan(e,t,n,r,i,a,o,s){for(let c=0;c<n;c++)this.shoot(e,t,o+(n>1?(c/(n-1)-.5)*r:0),i,a,s)}ringOf(e,t,n,r,i,a=0,o){for(let s=0;s<n;s++)this.shoot(e,t,a+s/n*I,r,i,o)}puff(e){e.on=!1,this.e(`puff`,{x:e.x,y:e.y})}get fireK(){return this.d.fire*(1+this.loop*.15)*(.95+.07*this.zoneI)}covered(e,t){return e.type!==`prism`&&e.type===`bloom`&&e.open<.5}hitFoe(e,t){this.covered(e,t)?(e.flash=.5,this.e(`clank`,{x:t.x,y:t.y}),this.d.habits&&this.r()<.2&&this.shoot(t.x,t.y,this.aim(t.x,t.y),5,L.needle)):(e.type===`prism`&&this.e(`ping`,{x:t.x,y:t.y}),e.hp-=t.dmg,e.flash=1,this.chainT=Se(this.chainT,1),e.hp>0?e.type!==`prism`&&this.e(`hit`,{x:t.x,y:t.y}):this.kill(e,t))}kill(e,t,n){if(!e.on)return;let r=s[e.type];if(e.on=!1,this.stat.kills++,n===`pluck`&&this.stat.pluck++,this.meter=xe(z.bloomNeed,this.meter+(this.o.charm===`petal`?1.5:1)*(e.type===`ribbon`||e.type===`thorn`?.34:1)),this.addScore(r.score*(n===`pluck`?3:1),e.x,e.y),this.e(`kill`,{x:e.x,y:e.y,type:e.type,r:e.r,why:n,vx:t?t.vx*.1:e.vx,vy:t?t.vy*.1:e.vy}),e.type===`burr`&&this.scene===`orbit`)for(let t of[-1,1])this.spawn(`thorn`,e.x,e.y,{path:`bit`,vx:t*2.6,vy:1.2,spin:t*6});this.scene===`orbit`&&(this.oilN=(this.oilN||0)+({ribbon:.3,thorn:.2}[e.type]??1),this.oilN>=7&&(this.oilN=0,this.oilDrop(et(e.x,-this.hw+1,this.hw-1),e.y))),this.d.habits&&n!==`end`&&this.r()<.3&&this.shoot(e.x,e.y,this.aim(e.x,e.y),4,L.petal)}addScore(e,t,n,r=!0){if(r){this.chain++,this.chainT=z.chainTime;let e=xe(z.chainMax,1+Ce(this.chain/z.chainStep));e>this.mult&&this.e(`mult`,{k:e}),this.mult=Se(this.mult,e),this.stat.bestMult=Se(this.stat.bestMult,this.mult)}let i=Math.round(e*this.mult*this.d.bonus*(1+this.loop*.25)/10)*10;this.score+=i,this.e(`score`,{s:i,x:t,y:n,big:!r})}seen(e){return be(e.x-this.cam)<this.hw-.2&&e.y<this.H-.4}updateFoe(e,t){let n=s[e.type],r=e.x,i=e.y,a=this.speed*(this.d.habits?1.12:1),o=this.H,c=this.k;e.t+=t,e.age+=t,e.flash=Se(0,e.flash-t*7);let l=Ce(this.beat)+e.off,u=l!==e.last;e.last=l;let d=u&&n.every&&l%n.every===0&&this.seen(e)&&this.r()<.92*this.fireK,f=e.t*a;if(e.gone)e.y+=3.5*t,e.x+=e.s*2*t,e.y>o+2&&(e.on=!1);else switch(e.path){case`fall`:{let t=e.t/e.dur;e.x=e.x0+(e.tx-e.x0)*t+e.bow*_e(t*ye)*c,e.y=o+1+(this.arkTop-o-1)*(t*.65+t*t*.35);break}case`bit`:e.vy-=3.4*t,e.x+=e.vx*t,e.y+=e.vy*t,e.vx*=1-t*.4;break;case`arc`:{let t=f/5.2;e.x=e.s*(this.hw+1.2)*(1-2*t),e.y=o*.55+o*.36*_e(t*ye)-t*t*o*.42;break}case`ess`:case`esr`:{let t=f/5.6;e.x=(e.path===`ess`?-e.s:e.s)*-(this.hw+1.2)*ve(t*I*.75)*(1-t*.12),e.y=o+.8-t*o*.82+_e(t*I)*.8;break}case`loop`:{let t=f/6.2,n=t*I*1.5-ye/2,r=xe(1,t*5);e.x=e.s*((1-r)*(this.hw+1.5)+r*(this.hw*.62-t*this.hw*.9)+ve(n)*2.3*r),e.y=o*.66+_e(n)*2.2*c-t*t*o*.4;break}case`gap`:{let t=f/5,n=[-.55,.1,.6][Ce(e.i/3)%3];e.x=this.px(n+.16*_e(f*2.2+e.i))+_e(f*1.3)*1.2,e.y=o+1-t*(o-1);break}case`weave`:case`weaver`:{let t=e.path===`weave`?1:-1,n=f/9.5,r=n*I*2.1;e.x=t*e.s*(-(this.hw+1.4)+xe(1,n*3)*(this.hw+1.4)+_e(r)*(this.hw-1.4)*xe(1,n*3)),e.y=o*.86-n*o*.72+_e(r*2+1)*1.1*c,e.head=e.i===0;break}case`sweep`:{let t=f*.72+e.i/e.n*I,r=xe(1,f/2);e.x=e.s*((1-r)*(this.hw+2)+r*_e(t)*(this.hw-1.2)),e.y=o*.73+_e(t*2)*1.7*c+e.i%2*.6,u&&l%n.every===0&&this.seen(e)&&this.r()<this.fireK&&(this.haze(`mine`,{x:e.x,y:e.y-.4,vy:-1.25*this.d.shot,warn:2.3,life:5,r:.3*c}),this.e(`mine`,{x:e.x,y:e.y})),d=!1;break}case`gnat`:e.x=e.x0-f*3.6,e.y=e.cy+_e(f*2.1+e.i*.6)*1.1,d&&=(this.shoot(e.x,e.y,this.aim(e.x,e.y),4,L.needle),!1);break;case`latch`:this.latch(e,t,a),d=!1;break;case`hang`:case`post`:{let t=1-Math.exp(-f*1.7);e.x=e.cx+_e(f*.8+e.i*1.7)*xe(1.6,this.hw/e.n*.5)*t,e.y=o+1.5+(e.cy-o-1.5)*t+_e(f*1.3+e.i)*.28;break}case`pair`:{let t=1-Math.exp(-f*1.5),n=_e(f*.55+e.i*2.1)*xe(1.7,this.hw/e.n*.55),r=e.back?n+_e(f*1.1+e.i)*1.5:n;e.x=e.x0+(e.cx+r-e.x0)*t,e.y=e.y0+(e.cy-e.y0)*t+(e.back?.25:-.1)*_e(f*1.7);break}case`wheel`:{let t=xe(1,f/2.2),n=f*.62*(e.wh%2?-1:1)+e.i/e.n*I,r=e.type===`prism`||e.wh===0?xe(4.6,this.hw*.5):xe(2.4,this.hw*.3);e.x=ve(n)*r*t+_e(f*.3)*this.hw*.25,e.y=o+2+(o*.7-o-2)*t+_e(n)*r*.55*t}}if(e.vx=(e.x-r)/t,e.vy=(e.y-i)/t,e.ang+=e.spin*t,be(e.vx)>.3&&(e.face=Ee(e.vx)),e.type===`bloom`){let n=+(((this.beat+e.off)%8+8)%8<(this.d.habits?3.5:4.5));e.open+=et(n-e.open,-t*6,t*6),u&&n&&this.seen(e)&&this.r()<this.fireK*1.05&&(this.ringOf(e.x,e.y,this.zoneI>3?7:6,3,L.hail,this.beat*.52+e.i),this.e(`eshot`,{x:e.x})),d=!1}e.type===`sconce`&&u&&l%8==0&&this.seen(e)&&e.age>1.6&&(this.haze(`beam`,{src:e,x:e.x,y:e.y,a:0,w:.7*c,dur:.9,life:3,warn:+this.d.warn}),this.e(`beamwarn`,{x:e.x})),d&&this.foeFire(e);for(let t of this.players)t.inv<=0&&F(e.x-t.x,e.y-t.y)<e.r*.75+z.hitR*c&&(this.hurt(t),n.hp<3&&this.kill(e,null,`end`));this.scene===`ground`?e.x<this.cam-this.hw-3&&(e.on=!1):(e.on&&e.y<this.arkTop+e.r*.4&&be(e.x)<this.arkW&&e.path!==`latch`&&(e.on=!1,this.hurtArk(n.ark,e.x,e.y),this.e(`kill`,{x:e.x,y:e.y,type:e.type,r:e.r,why:`ark`,vx:0,vy:0})),(e.y<-1.5||be(e.x)>this.hw+3&&e.age>2)&&(e.on=!1),this.phase===`wave`&&e.age*this.bpm/60>34&&[`hang`,`post`,`pair`,`wheel`,`sweep`].includes(e.path)&&(this.d.habits?(e.path=`fall`,e.t=0,e.x0=e.x,e.bow=0,e.tx=et(e.x,-this.arkW,this.arkW)*.8,e.dur=3):e.gone=!0))}latch(e,t,n){if(e.st!==`on`){let t=xe(1,e.t/e.dur),n=t*t*(3-2*t);e.x=e.x0+(e.tx-e.x0)*n,e.y=e.y0+(this.arkTop+.1-e.y0)*n+_e(t*ye)*2.2,t>=1&&(e.st=`on`,e.t=0,this.e(`latch`,{x:e.x,y:e.y}),this.say(`limpet2`))}else e.x=e.tx,e.y=this.arkTop+.12+.05*_e(e.t*9),this.o.mode!==`attack`&&this.burn(z.leech*t*this.d.ark),Ce(e.t*1.6)!==Ce((e.t-t)*1.6)&&this.e(`suck`,{x:e.x,y:e.y})}foeFire(e){let t=this.aim(e.x,e.y),n=this.zoneI+this.loop;if(e.type===`dart`){if(e.i%2==0)this.shoot(e.x,e.y,t,4.8,L.needle);else return}else if(e.type===`jelly`)this.ringOf(e.x,e.y-.2,n>2?10:8,2.6,L.ring,e.ph);else if(e.type===`lancer`)this.scene===`orbit`&&this.fan(e.x,e.y-.4,n>2?4:3,.34,5.4,L.needle,this.aim(e.x,e.y,5.4));else if(e.type===`ribbon`){if(!e.head&&e.i%3)return;this.shoot(e.x,e.y,t,3.6,L.petal,{wave:.5})}else return;this.e(`eshot`,{x:e.x,k:+(e.type===`lancer`)})}burn(e){if(!(this.over||this.ending||this.o.god)&&(this.oil=Se(0,this.oil-e),this.oil<this.oilMax*.25&&!this.lowSaid&&(this.lowSaid=!0,this.say(`low`,!1),this.e(`low`)),this.oil>this.oilMax*.4&&(this.lowSaid=!1),this.oil<=0)){if(this.o.mode===`attack`){this.oil=this.oilMax*.5,this.score=Se(0,this.score-3e3),this.e(`refill`);return}this.over=!0,this.set(`over`),this.e(`over`,{})}}gain(e,t,n){this.oil=xe(this.oilMax,this.oil+e),this.e(`oil`,{n:e,x:t,y:n})}hurtArk(e,t,n){this.over||this.ending||!e||(this.stat.arkHits++,this.e(`arkhit`,{x:t,y:n}),this.say(`ark`),this.burn(e*this.d.ark))}hurt(e){if(!(e.inv>0||this.over||this.ending)){this.stat.hits++,e.inv=z.invuln,this.bossHurt=!0,this.chain=0,this.mult=1,e.lvl=Se(1,e.lvl-1),this.freeze=.1,this.e(`hurt`,{x:e.x,y:e.y,p:e.id});for(let t of this.shots)t.on&&F(t.x-e.x,t.y-e.y)<4&&this.puff(t);this.burn(this.d.hit),this.say(`hurt`)}}carryOn(){this.continues--,this.used++,this.oil=this.oilMax,this.over=!1,this.score=0,this.chain=0,this.mult=1;for(let e of this.players)e.inv=3,e.lvl=Se(2,e.lvl);for(let e of this.shots)e.on=!1;for(let e of this.foes)e.on&&e.st===`on`&&(e.on=!1);this.set(this.res?`rescue`:this.boss?`boss`:`wave`),this.res&&(this.res.front=xe(this.res.front,this.players[0].x-14)),this.e(`carry`),this.drop(this.cam,this.H+.8)}get yLo(){return this.scene===`ground`?this.res.lowAt(this.cam):this.arkTop+.95*this.k}get yHi(){return this.scene===`ground`?this.H-1.35*this.k:this.H*.72}updatePlayer(e,t){let n=e.in,r=this.scene===`ground`,i=this.hw-.8*this.k,a=this.cam-i,o=this.cam+i;r&&(a=Se(this.res.x0,a),o=xe(this.res.w,o));let s=e.x,c=e.y;if(this.players.length>1){let t=this.players[1-e.id];e.x<t.x?o=xe(o,t.x-1.1*this.k):a=Se(a,t.x+1.1*this.k)}let l=n.slow?z.slow:1,u=0,d=0;if(n.tx!==null&&n.tx!==void 0){let i=z.drag*(r?.5:1)*t;u=et(et(n.tx,a,o)-e.x,-i,i),n.ty!==null&&n.ty!==void 0&&(d=et(n.ty-e.y,-i,i))}else{let e=n.x,i=n.y||0,a=F(e,i);a>1&&(e/=a,i/=a);let o=z.move*(r?1.15:1);u=e*o*l*t,d=i*o*l*t}e.x=et(e.x+u+this.gust*t,a,Se(a,o));let f=r?this.res.lowAt(e.x):this.yLo,p=r?xe(this.yHi,this.res.roofAt(e.x)-.75*this.k):this.yHi;e.y=et(e.y+d,f,Se(f,p)),e.vx=(e.x-s)/t,e.vy=(e.y-c)/t,e.roll+=(et(-e.vx*.024,-.22,.22)-e.roll)*xe(1,t*14),e.inv=Se(0,e.inv-t),e.recoil=Se(0,e.recoil-t*9),e.fireT-=t;let m=![`intro`,`over`,`toGround`,`toOrbit`].includes(this.phase)&&!this.ending,h=r?this.res.floorAt(e.x)+.34:Se(this.arkTop-.2,e.y-z.reach*this.k),g=n.lower&&m?Se(0,e.y-.55*this.k-h):0,_=e.L;e.L=g>e.L?xe(g,e.L+z.drop*t):Se(g,e.L-(r?z.lift:16)*t),r&&e.L>Se(0,e.y-.55*this.k-h)&&(e.L=Se(0,e.y-.55*this.k-h)),e.bx=e.x,e.by=e.y-.55*this.k-e.L,_<.01&&e.L>0&&this.e(`lower`,{x:e.x}),_>.3&&e.L<=.3&&!n.lower&&this.e(`dock`,{x:e.x}),n.fire&&e.fireT<=0&&m&&this.fire(e),n.bloom&&!e.bloomed&&m&&this.bloom(e),e.bloomed=n.bloom}get bloomOn(){return this.zoneI>=3||this.loop>0||this.o.charm===`petal`}bloom(e){if(!this.bloomOn||this.meter<z.bloomNeed)return;this.meter=0,this.stat.blooms++,this.slowmo=.5;let t=0;for(let e of this.shots)e.on&&(t++,e.on=!1,this.e(`petal`,{x:e.x,y:e.y}));this.e(`bloom`,{x:e.x,y:e.y}),this.gain(xe(16,4+t*.25),e.x,e.y);for(let e of this.haz)e.on&&e.kind!==`pillar`&&(e.on=!1);for(let e of this.foes)e.on&&(e.hp-=5,e.flash=1,e.hp<=0&&this.kill(e,null,`bloom`));this.boss?.blast(24),this.res?.calmAll(6);for(let e of this.players)e.inv=Se(e.inv,1.2)}updateBolts(e){let t=this.scene===`orbit`;for(let n of this.bolts)if(n.on){if(n.t+=e,n.kind===`tendril`&&n.t<.9){let t=null,r=42,i=e=>{let i=e.x-n.x,a=e.y-n.y,o=i*i+a*a;o<r&&(r=o,t=e)};for(let e of this.foes)e.on&&i(e);if(this.boss)for(let e of this.boss.parts)e.on&&!e.shield&&i(e);if(t){let r=(we(t.x-n.x,t.y-n.y)-n.a+ye*5)%I-ye;n.a+=et(r,-e*5,e*5);let i=F(n.vx,n.vy);n.vx=_e(n.a)*i,n.vy=ve(n.a)*i}}if(n.x+=n.vx*e,n.y+=n.vy*e,be(n.x-this.cam)>this.hw+2||n.y>this.H+1||n.y<-1){n.on=!1;continue}let r=!1;if(!t){let e=this.res.floorAt(n.x);if(n.y<e){n.on=!1,e>-1&&this.e(`dirt`,{x:n.x,y:e});continue}if(this.res.hitBy(n)){n.on=!1;continue}}for(let e of this.foes)if(e.on&&e!==n.hit&&F(n.x-e.x,n.y-e.y)<e.r+n.r){this.hitFoe(e,n),n.pierce>0&&!e.on?(n.pierce--,n.hit=e):r=!0;break}if(!r){for(let e of this.haz)if(e.on&&(e.kind===`mine`||e.kind===`rock`||e.kind===`crate`)&&F(n.x-e.x,n.y-e.y)<e.r+n.r){r=!0,e.hp-=n.dmg,e.hp<=0?(e.on=!1,this.e(`crumble`,{x:e.x,y:e.y}),this.addScore(60,e.x,e.y),e.gift&&this.oilDrop(e.x,e.y)):this.e(`hit`,{x:n.x,y:n.y});break}}!r&&this.boss&&this.boss.collide(n)&&(r=!0),r&&(n.on=!1)}}updateShots(e){let t=this.scene===`ground`;for(let n of this.shots)if(n.on){if(n.t+=e,n.g&&(n.vy-=n.g*e),n.acc){let t=1+n.acc*e;n.vx*=t,n.vy*=t}if(n.turn){let t=ve(n.turn*e),r=_e(n.turn*e),i=n.vx*t+n.vy*r;n.vy=-n.vx*r+n.vy*t,n.vx=i}if(n.wave?(n.bx+=n.vx*e,n.by+=n.vy*e,n.x=n.bx+_e(n.t*3.4)*n.wave,n.y=n.by):(n.x+=n.vx*e,n.y+=n.vy*e),n.a=we(n.vx,n.vy),n.t>n.life||be(n.x-this.cam)>this.hw+2||n.y>this.H+2||n.y<-.6){n.on=!1;continue}if(t?n.vy<0&&n.y<this.res.floorAt(n.x):be(n.x)<this.arkW&&n.y<this.arkTop){n.on=!1,this.e(`fizz`,{x:n.x,y:n.y});continue}for(let e of this.players){let t=F(n.x-e.x,n.y-e.y);t<n.r+z.hitR*this.k?e.inv<=0&&(n.on=!1,this.hurt(e)):!n.grazed&&t<.75*this.k&&e.inv<=0&&(n.grazed=!0,this.stat.graze++,this.chainT=Se(this.chainT,.8),this.score+=10*this.mult,this.e(`graze`,{x:n.x,y:n.y}))}}}updateHaz(e){let t=this.k;for(let n of this.haz)if(n.on){if(n.t+=e,n.kind===`mine`){n.x+=n.vx*e,n.y+=n.vy*e,n.vy*=1-e*.5,n.t>n.warn&&(n.on=!1,this.ringOf(n.x,n.y,6,3.1,L.petal,n.ph),this.e(`minepop`,{x:n.x,y:n.y}));for(let e of this.players)F(e.x-n.x,e.y-n.y)<n.r+z.hitR*t&&(this.hurt(e),n.on=!1)}else if(n.kind===`rock`||n.kind===`crate`){n.vy-=(n.g||0)*e,n.x+=n.vx*e,n.y+=n.vy*e,n.a+=(n.va||1)*e;let r=this.scene===`ground`?this.res.floorAt(n.x):-9;n.y<r+n.r*.4?(n.on=!1,this.e(`burst`,{x:n.x,y:r}),this.scene===`ground`&&this.res.scare(n.x)):this.scene===`orbit`&&n.kind===`rock`&&n.y<this.arkTop&&be(n.x)<this.arkW?(n.on=!1,this.hurtArk(4,n.x,n.y)):be(n.x-this.cam)>this.hw+4&&n.t>1&&(n.on=!1);for(let e of this.players)F(e.x-n.x,e.y-n.y)<n.r*.8+z.hitR*t&&(this.hurt(e),n.on=!1)}else if(n.kind===`pillar`){n.x+=n.vx*e;let t=n.t>n.warn&&n.t<n.warn+n.dur;if(t&&!n.hot&&(n.hot=!0,this.e(n.ev||`geyser`,{x:n.x,y:n.y})),t){let e=n.h===void 0?99:n.y+n.h*xe(1,(n.t-n.warn)*5);for(let t of this.players)be(t.x-n.x)<n.w*.5+.1&&t.y-.3<e&&this.hurt(t),t.L>.6&&be(t.bx-n.x)<n.w*.5+.2&&t.by<e&&this.res?.shake(t)}n.t>n.warn+n.dur&&(n.on=!1)}else if(n.kind===`beam`){if(n.src){if(n.src.on===!1){n.on=!1;continue}n.x=n.src.x,n.y=n.src.y}n.t>n.warn&&(n.a+=n.va*e);let t=n.t>n.warn&&n.t<n.warn+n.dur;t&&!n.hot&&(n.hot=!0,this.e(`beam`,{x:n.x}));let r=n.a+ye;if(t)for(let e of this.players){let t=e.x-n.x,i=e.y-n.y,a=t*_e(r)+i*ve(r),o=be(t*ve(r)-i*_e(r));a>0&&o<n.w*.5+z.hitR*.6&&this.hurt(e)}n.t>n.warn+n.dur&&(n.on=!1)}else n.kind===`bar`&&(n.x+=n.vx*e,n.y+=n.vy*e,n.a+=n.va*e,n.t>n.life&&(n.on=!1));n.t>n.life+8&&(n.on=!1)}}updatePicks(e){let t=this.scene===`ground`,n=this.o.charm===`basket`?1.35:1;for(let r of this.picks)if(r.on){r.t+=e,r.kind===`pod`&&r.cyc&&Ce(r.t/1.3)!==Ce((r.t-e)/1.3)&&(r.arm=R[(R.indexOf(r.arm)+1)%3]),r.hang||(r.y+=r.vy*e,r.x+=_e(r.t*1.7)*.5*e,t&&(r.y=Se(r.y,this.res.floorAt(r.x)+.5)));let i=this.near(r.x);this.o.charm===`magnet`&&!r.hang&&(r.x+=et(i.x-r.x,-2.4*e,2.4*e),be(r.y-i.y)<5&&(r.y+=et(i.y-r.y,-2*e,2*e)));for(let e of this.players)r.on&&(F(r.x-e.x,r.y-e.y)<.95*this.k||e.L>.2&&be(r.x-e.bx)<.95*this.k*n&&r.y>e.by-.6&&r.y<e.y)&&(r.on=!1,r.kind===`oil`?(this.stat.oil++,this.gain(r.amt,r.x,r.y),this.addScore(50,r.x,r.y,!1),this.meter=xe(z.bloomNeed,this.meter+.5)):(e.arm===r.arm?e.lvl=xe(4,e.lvl+1):(e.arm=r.arm,e.lvl=Se(2,e.lvl)),this.stat.pods++,this.e(`pod`,{x:e.x,y:e.y,arm:r.arm,lvl:e.lvl})));r.y<(t?-9:-1)&&(r.on=!1,r.kind===`oil`&&this.e(`spill`,{x:r.x}))}if(!t){for(let e of this.players)if(e.L>.4)for(let t of this.foes)t.on&&t.type===`limpet`&&t.st===`on`&&F(t.x-e.bx,t.y-e.by)<+this.k*n&&(this.e(`pluck`,{x:t.x,y:t.y}),this.kill(t,null,`pluck`))}}step(e){if(this.freeze>0){this.freeze-=e;return}if(this.slowmo>0&&(this.slowmo-=e,e*=.35),this.over&&this.phase===`over`)return;this.time+=e,this.phaseT+=e,this.beat+=e*this.bpm/60+(this.pull||0)*e,this.o.mode===`rush`&&this.phase===`boss`&&(this.rushT+=e),this.chainT>0&&(this.chainT-=e*(this.phase===`rescue`?.5:1),this.chainT<=0&&this.phase!==`gap`&&this.phase!==`warn`&&(this.mult>1&&this.e(`chainBreak`),this.chain=0,this.mult=1));for(let t of this.players)this.updatePlayer(t,e);for(let t of this.foes)t.on&&this.updateFoe(t,e);if(this.res&&(this.res.step(e),!this.res))return;this.updateBolts(e),this.updateShots(e),this.updateHaz(e),this.updatePicks(e),this.gust*=1-xe(1,e*3);let t=()=>{let e=0;for(let t of this.foes)t.on&&e++;return e};if(this.o.mode===`attack`&&(this.attackT-=e,this.attackT<=0&&!this.ending))this.ending=!0,this.e(`attackEnd`);else{switch(this.phase){case`intro`:this.phaseT>(this.o.mode===`rush`?1:1.9)&&(this.o.mode===`rush`?(this.waveI=7,this.landed=2,this.miniDone=!0,this.warn(u[this.zone],!0)):this.nextWave());break;case`wave`:for(;this.queue.length&&this.queue[0].b<=this.beat;)this.enter(this.queue.shift());this.podAt&&this.beat>this.podAt&&(this.podAt=0,this.drop(this.px(this.r()*1.2-.6),this.H+.8)),!this.queue.length&&!t()?(this.set(`gap`),this.phaseT<99&&this.e(`waveClear`,{x:0})):this.o.mode===`attack`&&!this.queue.length&&t()<3&&this.nextWave();break;case`gap`:this.phaseT>.9&&this.nextWave();break;case`warn`:this.phaseT>2.5&&(this.bossHurt=!1,this.boss=ie(this,this.pending,f[this.pending]*this.d.hp*(1+this.loop*.2)*(this.o.players>1?1.5:1)),this.set(`boss`),this.e(`boss`,{id:this.pending,mini:this.mini}),this.drop(this.px(.4),this.H+1));break;case`boss`:{let t=this.boss;t.step(e),this.beat-this.lastDrop>z.supplyBeats*.6&&this.drop(this.px(this.r()*1.4-.7),this.H+.8),Ce(this.beat/22)!==Ce((this.beat-e*this.bpm/60)/22)&&this.oilDrop(this.px(this.r()*1.5-.75),this.H+.5),t.dead&&t.deadT>(this.mini?1.6:2.6)&&this.bossDown();break}case`after`:this.phaseT>2.2&&this.nextZone()}this.phase===`wave`&&this.beat-this.lastDrop>z.supplyBeats*this.d.supply&&this.drop(this.px(this.r()*1.4-.7),this.H+.8)}}bossDown(){let e=this.boss.id;this.stat.boss[e]=(this.stat.boss[e]||0)+1,this.bossHurt||(this.stat.neat++,this.addScore(8e3,0,8,!1),this.e(`perfect`)),this.boss=null;for(let e of this.foes)e.on&&this.kill(e,null,`end`);for(let e of this.shots)e.on&&this.puff(e);for(let e of this.haz)e.on=!1;if(this.gain(this.mini?10:25,0,6),this.e(`bossDown`,{id:e,mini:this.mini}),this.o.mode===`rush`){if(this.mini){this.warn(l[this.zone],!1);return}if(this.zoneI===4){this.finish(!0);return}this.set(`after`)}else this.mini?this.set(`gap`):(this.stat.arkHits===this.arkHit0&&this.stat.dryZones++,this.set(`after`),this.say(this.zone+`_done`,!1))}nextZone(){if(this.zoneI===4){if(this.o.mode===`story`){this.finish(!1);return}this.zoneI=0,this.loop++}else{if(this.o.practice){this.finish(!1);return}this.zoneI++}this.startZone()}finish(e){this.ending||(this.ending=!0,this.won=!0,this.set(`won`),this.e(`win`,{rush:e}))}},{abs:rt,max:it,min:at,hypot:ot,sign:t,sin:st,cos:ct,PI:lt}=Math,ut=(e,t,n)=>e<t?t:e>n?n:e;function dt(e,t,n,r){let i={x:0,y:0,slow:!1,fire:!0,lower:!1,bloom:!1,tx:null,ty:null};r.t=(r.t||0)+1;let a=e.scene===`ground`;if(e.bloomOn&&e.meter>=30&&(e.oil<60||e.shots.filter(e=>e.on).length>34)&&(i.bloom=!0),r.t%8==1||r.gx===void 0){let n=t.x,i=t.y;if(r.low=!1,a){let a=e.res,o=a.who.filter(n=>n.st===`free`&&n.x>a.front+5&&(t.id===0||e.players.length===1||!0)),s=a.seat||t.riders[0],c=null;s&&(c=o.filter(e=>e.sp===s.sp)[0]),c||=o.filter(e=>o.some(t=>t!==e&&t.sp===e.sp)).sort((e,t)=>e.x-t.x)[0];let l=a.front>t.x-9;c&&!(l&&c.x<t.x-6)?(r.tgt=c,n=c.x+ut(c.vx||0,-5,5)*.35,i=a.floorAt(c.x)+(c.y>a.floorAt(c.x)+2?at(c.y-a.floorAt(c.x)+1.9,99):4.2),i=at(i,e.yHi),rt(t.x-c.x)<.9&&(r.low=!(c.move===`dome`&&c.hid)&&!c.hid),t.L>.2&&rt(t.x-c.x)<1.5&&!c.hid&&(r.low=!0),r.shootOK=c.move===`dome`&&c.hid||c.move!==`dark`||rt(c.x-t.x)>12):(r.tgt=null,n=a.ring,i=9,r.shootOK=!0),t.riders.length&&(r.low=t.riders.length<2&&r.tgt&&rt(r.tgt.x-t.x)<1.4&&r.tgt.sp===t.riders[0].sp&&!r.tgt.hid),r.slow=r.tgt&&r.tgt.move===`shy`&&rt(r.tgt.x-t.x)<6}else{let a=null,o=1e9;for(let n of e.foes)if(n.on&&n.type!==`thorn`){let r=rt(n.x-t.x)+it(0,9-(e.H-n.y))*-.4+ +(n.type===`limpet`&&n.st===`on`)+(n.y<t.y?7:0);r<o&&(o=r,a=n)}let s=e.foes.find(e=>e.on&&e.type===`limpet`&&e.st===`on`),c=e.picks.find(t=>t.on&&t.y<e.H*.8&&t.y>.5);if(c&&e.oil<90)n=c.x,i=ut(c.y,e.yLo,e.yHi),r.low=c.y<t.y-.5&&rt(c.x-t.x)<1;else if(s)n=s.x,i=e.yLo+.8,r.low=rt(s.x-t.x)<.7;else if(e.boss){let r=e.boss.parts.filter(e=>e.on&&!e.shield&&e.take).sort((e,n)=>rt(e.x-t.x)-rt(n.x-t.x))[0];r&&(n=r.x),i=e.yLo+1}else n=a?a.x+(a.vx||0)*.25:0,i=e.yLo+1;n=ut(n,-e.hw+1,e.hw-1)}if(a){for(let a of e.res.feats)if(a.on&&a.k===`mill`){let o=a.x-t.x,s=Math.sign(n-t.x);o*s>-2.6&&o*s<6&&rt(n-t.x)>1.2&&(n-a.x)*s>-1&&!(r.low&&t.L>.3)&&(i=a.y+3.3<e.yHi?a.y+3.3:a.y-3.3)}}r.gx=n,r.gy=i}let o=0,s=0,c=-1e9,l=.15+.3*n;for(let i=0;i<9;i++){let u=i?ct(i*lt/4):0,d=i?st(i*lt/4):0,f=0,p=t.x+u*9*.16,m=t.y+d*9*.16;f-=+rt(p-r.gx)+rt(m-r.gy)*.6,!a&&rt(p)>e.hw-.8&&(f-=2);for(let r of e.shots)if(r.on){let e=r.x-t.x,i=r.y-t.y;if(e*e+i*i>26)continue;for(let e=.06;e<l+.12;e+=.07){let i=ot(r.x+r.vx*e-(t.x+u*9*at(e,.2)),r.y+r.vy*e-(t.y+d*9*at(e,.2)));i<.62&&(f-=(.62-i)*34*n)}}for(let t of e.foes)t.on&&ot(t.x+(t.vx||0)*.2-p,t.y+(t.vy||0)*.2-m)<t.r+.7&&(f-=20*n);if(e.boss){for(let t of e.boss.parts)t.on&&ot(t.x-p,t.y-m)<t.r+.8&&(f-=24*n);if(e.boss.id===`mill`){for(let t of e.boss.sails)if(t.on){let r=e.boss.a+e.boss.va*.25+t.sail*lt/2,i=p-e.boss.x,a=m-e.boss.cy,o=ut(i*ct(r)+a*st(r),1,e.boss.len);ot(i-ct(r)*o,a-st(r)*o)<1&&(f-=24*n)}}}for(let t of e.haz)if(t.on){if(t.kind===`pillar`)rt(p-(t.x+(t.vx||0)*.2))<t.w*.5+.7&&(t.h===void 0||m<t.y+t.h+.8)&&(f-=26*n);else if(t.kind===`beam`){let e=t.a+t.va*.2+lt,r=p-t.x,i=m-t.y,a=r*st(e)+i*ct(e),o=rt(r*ct(e)-i*st(e));a>0&&o<t.w*.5+.8&&(f-=26*n)}else ot(t.x+t.vx*.2-p,t.y+t.vy*.2-m)<t.r+.8&&(f-=22*n)}if(a){for(let t of e.res.feats)if(t.on&&t.k===`mill`){let e=ot(t.x-p,t.y-m);e<3.1&&(f-=(3.1-e)*12*Math.max(.85,n))}}f>c&&(c=f,o=u,s=d)}return i.x=o,i.y=s,!o&&!s&&(i.x=ut((r.gx-t.x)*4,-1,1),i.y=ut((r.gy-t.y)*4,-1,1)),a&&r.low&&rt(r.gx-t.x)<1.2&&(i.x=ut((r.gx-t.x)*4,-1,1)),i.slow=!!r.slow,i.lower=!!r.low,a&&r.shootOK===!1&&(i.fire=!1),i}var ft=1e3,pt=1001,mt=1002,ht=1003,gt=1004,_t=1005,vt=1006,yt=1007,bt=1008,xt=1009,St=1010,Ct=1011,wt=1012,Tt=1013,Et=1014,en=1015,tn=1016,nn=1017,rn=1018,an=1020,on=35902,sn=35899,cn=1021,ln=1022,un=1023,dn=1026,fn=1027,pn=1028,mn=1029,hn=1030,gn=1031,_n=1033,vn=33776,yn=33777,bn=33778,xn=33779,Sn=35840,Cn=35841,wn=35842,Tn=35843,En=36196,er=37492,tr=37496,nr=37488,rr=37489,ir=37490,ar=37491,or=37808,sr=37809,cr=37810,lr=37811,ur=37812,dr=37813,fr=37814,pr=37815,mr=37816,hr=37817,gr=37818,_r=37819,vr=37820,yr=37821,br=36492,xr=36494,Sr=36495,Cr=36283,wr=36284,Tr=36285,Er=36286,ei=2300,ti=2301,ni=2302,ri=2303,ii=2400,ai=2401,oi=2402,si=3200,ci=3201,li=`srgb`,ui=`srgb-linear`,di=`linear`,fi=`srgb`,pi=7680,mi=35044,hi=35048,gi=2e3;function _i(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var vi={};function yi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=bi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=bi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xi(...e){let t=e.join(` `);t in vi||(vi[t]=!0,B(...e))}var Si={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ti=Math.PI/180,Ei=180/Math.PI;function ea(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wi[e&255]+wi[e>>8&255]+wi[e>>16&255]+wi[e>>24&255]+`-`+wi[t&255]+wi[t>>8&255]+`-`+wi[t>>16&15|64]+wi[t>>24&255]+`-`+wi[n&63|128]+wi[n>>8&255]+`-`+wi[n>>16&255]+wi[n>>24&255]+wi[r&255]+wi[r>>8&255]+wi[r>>16&255]+wi[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ta(e,t,n){return(1-n)*e+n*t}function na(e){return 2**Math.floor(Math.log2(e))}function ra(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ia=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new W,oa=new ia,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(sa.makeScale(e,t)),this}rotate(e){return xi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return xi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sa=new G,ca=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),la=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ua=function(){let e={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=da(e.r),e.g=da(e.g),e.b=da(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fa(e.r),e.g=fa(e.g),e.b=fa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?di:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ui]:{primaries:t,whitePoint:r,transfer:di,toXYZ:ca,fromXYZ:la,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:r,transfer:fi,toXYZ:ca,fromXYZ:la,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),e}();function da(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pa,ma=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pa===void 0&&(pa=_i(`canvas`)),pa.width=e.width,pa.height=e.height;let t=pa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_i(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=da(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(da(t[e]/255)*255):t[e]=da(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ha=0,ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_a(r[t].image)):e.push(_a(r[t]))}else e=_a(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _a(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ma.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var va=0,ya=new W,ba=class e extends Ci{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pt,i=pt,a=vt,o=bt,s=un,c=xt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=ea(),this.name=``,this.source=new ga(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ft:e.x-=Math.floor(e.x);break;case pt:e.x=e.x<0?0:1;break;case mt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ft:e.y-=Math.floor(e.y);break;case pt:e.y=e.y<0?0:1;break;case mt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ba.DEFAULT_IMAGE=null,ba.DEFAULT_MAPPING=300,ba.DEFAULT_ANISOTROPY=1;var xa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xa(0,0,e,t),this.scissorTest=!1,this.viewport=new xa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ba({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ga(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ca=class extends Sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends ba{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=pt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},n=class extends ba{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ht,this.minFilter=ht,this.wrapR=pt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ea=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/eo.setFromMatrixColumn(e,0).length(),i=1/eo.setFromMatrixColumn(e,1).length(),a=1/eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(no,e,ro)}lookAt(e,t,n){let r=this.elements;return oo.subVectors(e,t),oo.lengthSq()===0&&(oo.z=1),oo.normalize(),io.crossVectors(n,oo),io.lengthSq()===0&&(Math.abs(n.z)===1?oo.x+=1e-4:oo.z+=1e-4,oo.normalize(),io.crossVectors(n,oo)),io.normalize(),ao.crossVectors(oo,io),r[0]=io.x,r[4]=ao.x,r[8]=oo.x,r[1]=io.y,r[5]=ao.y,r[9]=oo.y,r[2]=io.z,r[6]=ao.z,r[10]=oo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=eo.set(r[0],r[1],r[2]).length(),o=eo.set(r[4],r[5],r[6]).length(),s=eo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),to.copy(this);let c=1/a,l=1/o,u=1/s;return to.elements[0]*=c,to.elements[1]*=c,to.elements[2]*=c,to.elements[4]*=l,to.elements[5]*=l,to.elements[6]*=l,to.elements[8]*=u,to.elements[9]*=u,to.elements[10]*=u,t.setFromRotationMatrix(to),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},eo=new W,to=new Ea,no=new W(0,0,0),ro=new W(1,1,1),io=new W,ao=new W,oo=new W,so=new Ea,co=new ia,lo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return co.setFromEuler(this),this.setFromQuaternion(co,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lo.DEFAULT_ORDER=`XYZ`;var uo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fo=0,po=new W,mo=new ia,ho=new Ea,go=new W,_o=new W,vo=new W,yo=new ia,bo=new W(1,0,0),xo=new W(0,1,0),So=new W(0,0,1),Co={type:`added`},wo={type:`removed`},To={type:`childadded`,child:null},Eo={type:`childremoved`,child:null},es=!0,ts=!0,ns=class e extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=ea(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new lo,r=new ia,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ea},normalMatrix:{value:new G}}),this.matrix=new Ea,this.matrixWorld=new Ea,this.matrixAutoUpdate=es,this.matrixWorldAutoUpdate=ts,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(bo,e)}rotateY(e){return this.rotateOnAxis(xo,e)}rotateZ(e){return this.rotateOnAxis(So,e)}translateOnAxis(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bo,e)}translateY(e){return this.translateOnAxis(xo,e)}translateZ(e){return this.translateOnAxis(So,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ho.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ho.lookAt(_o,go,this.up):ho.lookAt(go,_o,this.up),this.quaternion.setFromRotationMatrix(ho),r&&(ho.extractRotation(r.matrixWorld),mo.setFromRotationMatrix(ho),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Co),To.child=e,this.dispatchEvent(To),To.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wo),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ho.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ho.multiply(e.parent.matrixWorld)),e.applyMatrix4(ho),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Co),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,vo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,yo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),es}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),es=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ts}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ts=e}};ns.DEFAULT_UP=new W(0,1,0);var rs=class extends ns{constructor(){super(),this.isGroup=!0,this.type=`Group`}},is={type:`move`},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(is)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},os={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ss={h:0,s:0,l:0},cs={h:0,s:0,l:0};function ls(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var us=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ua.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ua.workingColorSpace){return this.r=e,this.g=t,this.b=n,ua.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ua.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ls(i,r,e+1/3),this.g=ls(i,r,e),this.b=ls(i,r,e-1/3)}return ua.colorSpaceToWorking(this,r),this}setStyle(e,t=li){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){let n=os[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return ua.workingToColorSpace(ds.copy(this),e),Math.round(H(ds.r*255,0,255))*65536+Math.round(H(ds.g*255,0,255))*256+Math.round(H(ds.b*255,0,255))}getHexString(e=li){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ua.workingColorSpace){ua.workingToColorSpace(ds.copy(this),t);let n=ds.r,r=ds.g,i=ds.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ua.workingColorSpace){return ua.workingToColorSpace(ds.copy(this),t),e.r=ds.r,e.g=ds.g,e.b=ds.b,e}getStyle(e=li){ua.workingToColorSpace(ds.copy(this),e);let t=ds.r,n=ds.g,r=ds.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(cs),ss.s===0&&(ss.h=cs.h),cs.s===0&&(cs.h=ss.h);let n=ta(ss.h,cs.h,t),r=ta(ss.s,cs.s,t),i=ta(ss.l,cs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ds=new us;us.NAMES=os;var fs=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new us(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends ns{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lo,this.environmentIntensity=1,this.environmentRotation=new lo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ms=new W,hs=new W,gs=new W,_s=new W,vs=new W,ys=new W,bs=new W,xs=new W,Ss=new W,Cs=new W,ws=new xa,Ts=new xa,Es=new xa,ec=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ms.subVectors(e,t),r.cross(ms);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ms.subVectors(r,t),hs.subVectors(n,t),gs.subVectors(e,t);let a=ms.dot(ms),o=ms.dot(hs),s=ms.dot(gs),c=hs.dot(hs),l=hs.dot(gs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_s)!==null&&_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_s)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_s.x),s.addScaledVector(a,_s.y),s.addScaledVector(o,_s.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ws.setScalar(0),Ts.setScalar(0),Es.setScalar(0),ws.fromBufferAttribute(e,t),Ts.fromBufferAttribute(e,n),Es.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ws,i.x),a.addScaledVector(Ts,i.y),a.addScaledVector(Es,i.z),a}static isFrontFacing(e,t,n,r){return ms.subVectors(n,t),hs.subVectors(e,t),ms.cross(hs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ms.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),ms.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vs.subVectors(r,n),ys.subVectors(i,n),xs.subVectors(e,n);let s=vs.dot(xs),c=ys.dot(xs);if(s<=0&&c<=0)return t.copy(n);Ss.subVectors(e,r);let l=vs.dot(Ss),u=ys.dot(Ss);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vs,a);Cs.subVectors(e,i);let f=vs.dot(Cs),p=ys.dot(Cs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ys,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tc=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rc):rc.fromBufferAttribute(r,t),rc.applyMatrix4(e.matrixWorld),this.expandByPoint(rc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,rc),rc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dc),fc.subVectors(this.max,dc),ac.subVectors(e.a,dc),oc.subVectors(e.b,dc),sc.subVectors(e.c,dc),!gc(hc,ac,oc,sc,fc)))return!1;cc.subVectors(oc,ac),lc.subVectors(sc,oc),uc.subVectors(ac,sc);let t=[0,-cc.z,cc.y,0,-lc.z,lc.y,0,-uc.z,uc.y,cc.z,0,-cc.x,lc.z,0,-lc.x,uc.z,0,-uc.x,-cc.y,cc.x,0,-lc.y,lc.x,0,-uc.y,uc.x,0];return gc(t,ac,oc,sc,fc)?(pc.crossVectors(cc,lc),t=[pc.x,pc.y,pc.z],gc(t,ac,oc,sc,fc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nc=[new W,new W,new W,new W,new W,new W,new W,new W],rc=new W,ic=new tc,ac=new W,oc=new W,sc=new W,cc=new W,lc=new W,uc=new W,dc=new W,fc=new W,pc=new W,mc=new W,hc=[1,0,0,0,1,0,0,0,1];function gc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){mc.fromArray(e,a);let o=i.x*Math.abs(mc.x)+i.y*Math.abs(mc.y)+i.z*Math.abs(mc.z),s=t.dot(mc),c=n.dot(mc),l=r.dot(mc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _c=new W,vc=new U,yc=0,bc=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mi,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e===void 0?void 0:ra(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix4(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.applyNormalMatrix(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_c.fromBufferAttribute(this,t),_c.transformDirection(e),this.setXYZ(t,_c.x,_c.y,_c.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ra(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ra(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},xc=class extends bc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sc=class extends bc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cc=class extends bc{constructor(e,t,n){super(new Float32Array(e),t,n)}},wc=new tc,Tc=new W,Ec=new W,el=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tc.subVectors(e,this.center);let t=Tc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tc.copy(e.center).add(Ec)),this.expandByPoint(Tc.copy(e.center).sub(Ec)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tl=0,nl=new Ea,rl=new ns,il=new W,al=new tc,ol=new tc,sl=new W,cl=new W,ll=new W,ul=class e extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=ea(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Sc:xc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nl.makeRotationFromQuaternion(e),this.applyMatrix4(nl),this}rotateX(e){return nl.makeRotationX(e),this.applyMatrix4(nl),this}rotateY(e){return nl.makeRotationY(e),this.applyMatrix4(nl),this}rotateZ(e){return nl.makeRotationZ(e),this.applyMatrix4(nl),this}translate(e,t,n){return nl.makeTranslation(e,t,n),this.applyMatrix4(nl),this}scale(e,t,n){return nl.makeScale(e,t,n),this.applyMatrix4(nl),this}lookAt(e){return rl.lookAt(e),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(il).negate(),this.translate(il.x,il.y,il.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Cc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];al.setFromBufferAttribute(n),this.morphTargetsRelative?(cl.addVectors(this.boundingBox.min,al.min),ll.addVectors(this.boundingBox.max,al.max),this.boundingBox.expandByPoint(cl),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(al.min),this.boundingBox.expandByPoint(al.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new el);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(al.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ol.setFromBufferAttribute(n),this.morphTargetsRelative?(cl.addVectors(al.min,ol.min),ll.addVectors(al.max,ol.max),al.expandByPoint(cl),al.expandByPoint(ll)):(al.expandByPoint(ol.min),al.expandByPoint(ol.max))}al.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)sl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(sl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)sl.fromBufferAttribute(a,t),o&&(il.fromBufferAttribute(e,t),sl.add(il)),r=Math.max(r,n.distanceToSquared(sl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new bc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new bc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sl.fromBufferAttribute(e,t),sl.normalize(),e.setXYZ(t,sl.x,sl.y,sl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new bc(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},dl=new W,fl=new W,pl=new G,ml=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dl.subVectors(n,t).cross(fl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(dl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pl.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hl=0,gl=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=ea(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new us(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new us().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ml().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_l=new W,vl=new W,yl=new W,bl=new W,r=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_l)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_l.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_l.copy(this.origin).addScaledVector(this.direction,t),_l.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vl.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(vl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(yl),o=bl.dot(this.direction),s=-bl.dot(yl),c=bl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vl).addScaledVector(yl,d),f}intersectSphere(e,t){if(e.radius<0)return null;_l.subVectors(e.center,this.origin);let n=_l.dot(this.direction),r=_l.dot(_l)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_l)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,P=ce*se-N*oe,le=ie*N-ae*ce,ue=oe*ae-se*ie;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let de=P+le+ue;if(de===0)return null;let fe=re*(P*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sl=class extends gl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new us(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cl=new Ea,wl=new r,Tl=new el,El=new W,eu=new W,tu=new W,nu=new W,ru=new W,iu=new W,au=new W,ou=new U,su=new U,cu=new U,lu=new xa,uu=new xa,du=new W,fu=new W,pu=class extends ns{constructor(e=new ul,t=new Sl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lu.fromBufferAttribute(a[e],t),o?uu.addScaledVector(lu,r):uu.addScaledVector(lu.sub(n),r))}n.add(uu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(i),wl.copy(e.ray).recast(e.near),Tl.containsPoint(wl.origin)===!1&&(wl.intersectSphere(Tl,El)===null||wl.origin.distanceToSquared(El)>(e.far-e.near)**2)||(Cl.copy(i).invert(),wl.copy(e.ray).applyMatrix4(Cl),(n.boundingBox===null||wl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,eu),e.getVertexAttribute(`position`,c,tu),e.getVertexAttribute(`position`,l,nu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fu.copy(s),fu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fu);return c<n.near||c>n.far?null:{distance:c,point:fu.clone(),object:e}}(e,t,n,r,eu,tu,nu,du);if(u){let t=new W;ec.getBarycoord(du,eu,tu,nu,t),i&&(e.getVertexAttribute(`uv`,s,ou),e.getVertexAttribute(`uv`,c,su),e.getVertexAttribute(`uv`,l,cu),u.uv=new U().addScaledVector(ou,t.x).addScaledVector(su,t.y).addScaledVector(cu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ou),e.getVertexAttribute(`uv1`,c,su),e.getVertexAttribute(`uv1`,l,cu),u.uv1=new U().addScaledVector(ou,t.x).addScaledVector(su,t.y).addScaledVector(cu,t.z)),o&&(e.getVertexAttribute(`normal`,s,ru),e.getVertexAttribute(`normal`,c,iu),e.getVertexAttribute(`normal`,l,au),u.normal=new W().addScaledVector(ru,t.x).addScaledVector(iu,t.y).addScaledVector(au,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ec.getNormal(eu,tu,nu,n.normal),u.face=n,u.barycoord=t}return u}var hu=class extends ba{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ht,l=ht,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gu=class extends bc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_u=new Ea,vu=new Ea,yu=[],bu=new tc,xu=new Ea,Su=new pu,Cu=new el,wu=class extends pu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_u),bu.copy(e.boundingBox).applyMatrix4(_u),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new el),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_u),Cu.copy(e.boundingSphere).applyMatrix4(_u),this.boundingSphere.union(Cu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Su.geometry=this.geometry,Su.material=this.material,Su.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cu.copy(this.boundingSphere),Cu.applyMatrix4(n),e.ray.intersectsSphere(Cu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_u),vu.multiplyMatrices(n,_u),Su.matrixWorld=vu,Su.raycast(e,yu);for(let e=0,n=yu.length;e<n;e++){let n=yu[e];n.instanceId=i,n.object=this,t.push(n)}yu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(r*this.count),r,this.count,pn,en));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tu=new el,Eu=new U(.5,.5),ed=new W,td=class{constructor(e=new ml,t=new ml,n=new ml,r=new ml,i=new ml,a=new ml){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tu)}intersectsSprite(e){return Tu.center.set(0,0,0),Tu.radius=.7071067811865476+Eu.distanceTo(e.center),Tu.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ed.x=r.normal.x>0?e.max.x:e.min.x,ed.y=r.normal.y>0?e.max.y:e.min.y,ed.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ed)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new Ea,rd=class e{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new td),n[e].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new td),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},id=class extends ba{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ad=class extends ba{constructor(e,t,n=Et,r,i,a,o=ht,s=ht,c,l=dn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},od=class extends ad{constructor(e,t=Et,n=301,r,i,a=ht,o=ht,s,c=dn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sd=class extends ba{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cd=class e extends ul{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Cc(c,3)),this.setAttribute(`normal`,new Cc(l,3)),this.setAttribute(`uv`,new Cc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ld=class e extends ul{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Cc(a,3)),this.setAttribute(`normal`,new Cc(o,3)),this.setAttribute(`uv`,new Cc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ud=class e extends ul{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Cc(u,3)),this.setAttribute(`normal`,new Cc(d,3)),this.setAttribute(`uv`,new Cc(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dd=class e extends ud{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fd=class e extends ul{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Cc(i,3)),this.setAttribute(`normal`,new Cc(i.slice(),3)),this.setAttribute(`uv`,new Cc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pd=class e extends fd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},md=class e extends ul{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Cc(a,3)),this.setAttribute(`uv`,new Cc(o,2)),this.setAttribute(`normal`,new Cc(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},hd=class e extends fd{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gd=class e extends ul{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Cc(p,3)),this.setAttribute(`normal`,new Cc(m,3)),this.setAttribute(`uv`,new Cc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_d=class e extends ul{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Cc(p,3)),this.setAttribute(`normal`,new Cc(m,3)),this.setAttribute(`uv`,new Cc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vd=class e extends ul{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Cc(c,3)),this.setAttribute(`normal`,new Cc(l,3)),this.setAttribute(`uv`,new Cc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xd(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bd(e){let t={};for(let n=0;n<e.length;n++){let r=yd(e[n]);for(let e in r)t[e]=r[e]}return t}function xd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ua.workingColorSpace}var Cd={clone:yd,merge:bd},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ed=class extends gl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new us().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ea().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ef=class extends Ed{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tf=class extends gl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new us(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new us(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends gl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=si,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rf=class extends gl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function af(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function of(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cf=class extends sf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ii,endingEnd:ii}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ai:i=e,o=2*t-n;break;case oi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ai:a=e,s=2*n-t;break;case oi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},df=class extends sf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mf(n,t,g,y,r);i[p]=ff(x,o,_,b,m)}return i}};function ff(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ff(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=af(t,this.TimeBufferType),this.values=af(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:af(e.times,Array),values:af(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),of(e.settings)&&(n.settings={inTangents:af(e.settings.inTangents,Array),outTangents:af(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new df(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ei:t=this.InterpolantFactoryMethodDiscrete;break;case ti:t=this.InterpolantFactoryMethodLinear;break;case ni:t=this.InterpolantFactoryMethodSmooth;break;case ri:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ei;case this.InterpolantFactoryMethodLinear:return ti;case this.InterpolantFactoryMethodSmooth:return ni;case this.InterpolantFactoryMethodBezier:return ri}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;of(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;of(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ni,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,of(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hf.prototype.ValueTypeName=``,hf.prototype.TimeBufferType=Float32Array,hf.prototype.ValueBufferType=Float32Array,hf.prototype.DefaultInterpolation=ti;var vf=class extends hf{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`bool`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=ei,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`color`;var bf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`number`;var xf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ia.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Sf.prototype.ValueTypeName=`quaternion`,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends hf{constructor(e,t,n){super(e,t,n)}};Cf.prototype.ValueTypeName=`string`,Cf.prototype.ValueBufferType=Array,Cf.prototype.DefaultInterpolation=ei,Cf.prototype.InterpolantFactoryMethodLinear=void 0,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};wf.prototype.ValueTypeName=`vector`;var Tf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ef(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ef(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ef(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ep=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},tp=class{constructor(e){this.manager=e===void 0?ep:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var np=new WeakMap,rp=class extends tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Tf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=np.get(a);e===void 0&&(e=[],np.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=_i(`img`);function s(){l(),t&&t(this);let n=np.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}np.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Tf.remove(`image:${e}`);let n=np.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}np.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ip=class extends tp{constructor(e){super(e)}load(e,t,n,r){let i=new ba,a=new rp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ap=class extends ns{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new us(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},op=new Ea,sp=new W,cp=new W,lp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=xt,this.map=null,this.mapPass=null,this.matrix=new Ea,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new td,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new xa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),cp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){op.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(op,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(op)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},up=new W,dp=new ia,fp=new W,pp=class extends ns{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ea,this.projectionMatrix=new Ea,this.projectionMatrixInverse=new Ea,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(up,dp,fp),fp.x===1&&fp.y===1&&fp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(up,dp,fp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(up,dp,fp),fp.x===1&&fp.y===1&&fp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(up,dp,fp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},mp=new W,hp=new U,gp=new U,_p=class extends pp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ei*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ti*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ei*2*Math.atan(Math.tan(Ti*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mp.x,mp.y).multiplyScalar(-e/mp.z),mp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mp.x,mp.y).multiplyScalar(-e/mp.z)}getViewSize(e,t){return this.getViewBounds(e,hp,gp),t.subVectors(gp,hp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ti*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vp=class extends lp{constructor(){super(new _p(90,1,.5,500)),this.isPointLightShadow=!0}},yp=class extends ap{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bp=class extends pp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xp=class extends lp{constructor(){super(new bp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sp=class extends ap{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ns.DEFAULT_UP),this.updateMatrix(),this.target=new ns,this.shadow=new xp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cp=class extends ul{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},wp=-90,Tp=1,Ep=class extends ns{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _p(wp,Tp,e,t);r.layers=this.layers,this.add(r);let i=new _p(wp,Tp,e,t);i.layers=this.layers,this.add(i);let a=new _p(wp,Tp,e,t);a.layers=this.layers,this.add(a);let o=new _p(wp,Tp,e,t);o.layers=this.layers,this.add(o);let s=new _p(wp,Tp,e,t);s.layers=this.layers,this.add(s);let c=new _p(wp,Tp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},em=class extends _p{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tm=RegExp(`[\\[\\]\\.:\\/]`,`g`),nm=`[^\\[\\]\\.:\\/]`,rm=`((?:WC+[\\/:])*)`.replace(`WC`,nm),im=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nm),am=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nm),om=RegExp(`^`+rm+`([^\\[\\]:\\/]+)?`+im+am+`$`),sm=[`material`,`materials`,`bones`,`map`],cm=[`__proto__`,`constructor`,`prototype`],lm=class{constructor(e,t,n){let r=n||um.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},um=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tm,``)}static parseTrackName(e){let t=om.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cm.includes(r)||cm.includes(n.objectIndex)||cm.includes(i)||cm.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function dm(e,t,n,r){let i=function(e){switch(e){case xt:case St:return{byteLength:1,components:1};case wt:case Ct:case tn:return{byteLength:2,components:1};case nn:case rn:return{byteLength:2,components:4};case Et:case Tt:case en:return{byteLength:4,components:1};case on:case sn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case cn:return e*t;case pn:case mn:return e*t/i.components*i.byteLength;case hn:case gn:return e*t*2/i.components*i.byteLength;case ln:return e*t*3/i.components*i.byteLength;case un:case _n:return e*t*4/i.components*i.byteLength;case vn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bn:case xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cn:case Tn:return Math.max(e,16)*Math.max(t,8)/4;case Sn:case wn:return Math.max(e,8)*Math.max(t,8)/2;case En:case er:case nr:case rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tr:case ir:case ar:case or:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ur:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case br:case xr:case Sr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cr:case wr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tr:case Er:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}um.Composite=lm,um.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},um.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},um.prototype.GetterByBindingType=[um.prototype._getValue_direct,um.prototype._getValue_array,um.prototype._getValue_arrayElement,um.prototype._getValue_toArray],um.prototype.SetterByBindingTypeAndVersioning=[[um.prototype._setValue_direct,um.prototype._setValue_direct_setNeedsUpdate,um.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[um.prototype._setValue_array,um.prototype._setValue_array_setNeedsUpdate,um.prototype._setValue_array_setMatrixWorldNeedsUpdate],[um.prototype._setValue_arrayElement,um.prototype._setValue_arrayElement_setNeedsUpdate,um.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[um.prototype._setValue_fromArray,um.prototype._setValue_fromArray_setNeedsUpdate,um.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},mm=class extends Ca{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new id(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cd(5,5,5),i=new Ed({name:`CubemapFromEquirect`,uniforms:yd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vt),new Ep(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ep(1,10,null),this._boxMesh=new pu(new cd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gm(e,t,n){return new mm(e,{minFilter:bt,generateMipmaps:t,type:tn,colorSpace:ui,depthBuffer:n})}function _m(e,t,n){return new Ed({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vm(e){return _m(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ym(e){return _m(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bm=256,xm=256,Sm=512,Cm=class{constructor(e){this._cubeMapGenerator=new hm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(na(6/i),16),bm),o=Math.min(2*a,xm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gm(a,!1,!1),n.texture.minFilter=vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_m(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(na(n),xm),Sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new us(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new us(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new us(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new us(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},wm={basic:{uniforms:bd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:bd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new us(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:bd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new us(0)},specular:{value:new us(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:bd([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new us(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:bd([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new us(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:bd([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:bd([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:bd([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:bd([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:bd([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:bd([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:bd([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:bd([q.lights,q.fog,{color:{value:new us(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};wm.physical={uniforms:bd([wm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new us(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new us(0)},specularColor:{value:new us(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var Tm={r:0,b:0,g:0},Em=new Ea,eh=new G;eh.set(-1,0,0,0,1,0,0,0,1);function th(e,t,n,r,i,a){let o=new us(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Cm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Tm,Sd(e)),n.buffers.color.setClear(Tm.r,Tm.g,Tm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new pu(new cd(1,1,1),new Ed({name:`BackgroundCubeMaterial`,uniforms:yd(wm.backgroundCube.uniforms),vertexShader:wm.backgroundCube.vertexShader,fragmentShader:wm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eh),l.material.toneMapped=ua.getTransfer(i.colorSpace)!==fi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new pu(new gd(2,2),new Ed({name:`BackgroundMaterial`,uniforms:yd(wm.background.uniforms),vertexShader:wm.background.vertexShader,fragmentShader:wm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ua.getTransfer(i.colorSpace)!==fi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function nh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ih(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ah(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ml,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var oh=256,sh=3,ch=20,lh=256,uh=16,dh=3,fh=new W,ph=new us,mh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ph));let h=new Ep(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(oh,na(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?oh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gm(e,!1,!1),n=Math.log2(e)-sh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lh}u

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
	`),this._integrationMaterial=_m(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/uh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ch}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function hh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new mm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _h(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Sc:xc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function bh(e,t,n){let r=new WeakMap,i=new xa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new wa(h,p,m,u);g.type=en,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ch(e,t,n,r,i,a){let o=new Ca(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ul;u.setAttribute(`position`,new Cc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Cc([0,2,0,0,2,0],2));let d=new ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pu(u,d),p=new bp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ca(t,n,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new Ca(t,n,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ad(t,n),a===!0&&(l.format=fn,l.type=an)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ua.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var wh=new ba,Th=new ad(1,1),Eh=new od(1),eg=new wa,tg=new n,ng=new id,rg=[],ig=[],ag=new Float32Array(16),og=new Float32Array(9),sg=new Float32Array(4);function cg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rg[i];if(a===void 0&&(a=new Float32Array(i),rg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ug(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dg(e,t){let n=ig[t];n===void 0&&(n=new Int32Array(t),ig[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2fv(this.addr,t),ug(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lg(n,t))return;e.uniform3fv(this.addr,t),ug(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4fv(this.addr,t),ug(n,t)}}function gg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;sg.set(r),e.uniformMatrix2fv(this.addr,!1,sg),ug(n,r)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;og.set(r),e.uniformMatrix3fv(this.addr,!1,og),ug(n,r)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;ag.set(r),e.uniformMatrix4fv(this.addr,!1,ag),ug(n,r)}}function yg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2iv(this.addr,t),ug(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lg(n,t))return;e.uniform3iv(this.addr,t),ug(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4iv(this.addr,t),ug(n,t)}}function Cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2uiv(this.addr,t),ug(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lg(n,t))return;e.uniform3uiv(this.addr,t),ug(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4uiv(this.addr,t),ug(n,t)}}function e_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?e_(Th):wh,n.setTexture2D(t||a,i)}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tg,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?e_(Eh):ng,n.setTextureCube(t||a,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||eg,i)}function a_(e,t){e.uniform1fv(this.addr,t)}function o_(e,t){let n=cg(t,this.size,2);e.uniform2fv(this.addr,n)}function s_(e,t){let n=cg(t,this.size,3);e.uniform3fv(this.addr,n)}function c_(e,t){let n=cg(t,this.size,4);e.uniform4fv(this.addr,n)}function l_(e,t){let n=cg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u_(e,t){let n=cg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d_(e,t){let n=cg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f_(e,t){e.uniform1iv(this.addr,t)}function p_(e,t){e.uniform2iv(this.addr,t)}function m_(e,t){e.uniform3iv(this.addr,t)}function h_(e,t){e.uniform4iv(this.addr,t)}function g_(e,t){e.uniform1uiv(this.addr,t)}function __(e,t){e.uniform2uiv(this.addr,t)}function v_(e,t){e.uniform3uiv(this.addr,t)}function y_(e,t){e.uniform4uiv(this.addr,t)}function b_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i),o;lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?e_(Th):wh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i);lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tg,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i),o;lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?e_(Eh):ng;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i);lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||eg,a[e])}var w_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return hg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return xg;case 35669:case 35673:return Sg;case 5125:return Cg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}(t.type)}},T_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return a_;case 35664:return o_;case 35665:return s_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return h_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return C_}}(t.type)}},E_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},e1=/(\w+)(\])?(\[|\.)?/g;function t1(e,t){e.seq.push(t),e.map[t.id]=t}function n1(e,t,n){let r=e.name,i=r.length;for(e1.lastIndex=0;;){let a=e1.exec(r),o=e1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){t1(n,l===void 0?new w_(s,e,t):new T_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new E_(s),t1(n,e)),n=e}}}var r1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);n1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function i1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var a1=37297,o1=0,s1=new G;function c1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var l1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u1=new W;function d1(e){return e!==``}function f1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function h1(e){return e.replace(m1,g1)}function g1(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return h1(n)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(e){return e.replace(_1,y1)}function y1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function b1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var x1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},S1={302:`ENVMAP_MODE_REFRACTION`},C1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function w1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return x1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:S1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:C1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d1).join(`
`)).length>0&&(g+=`
`)):(h=[b1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d1).join(`
`),g=[b1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=function(e){ua._getMatrix(s1,ua.workingColorSpace,e);let t=`mat3( ${s1.elements.map(e=>e.toFixed(4))} )`;switch(ua.getTransfer(e)){case di:return[t,`LinearTransferOETF`];case fi:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ua.getLuminanceCoefficients(u1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u1.x.toFixed(4)}, ${u1.y.toFixed(4)}, ${u1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d1).join(`
`)),o=h1(o),o=f1(o,n),o=p1(o,n),s=h1(s),s=f1(s,n),s=p1(s,n),o=v1(o),s=v1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=i1(i,i.VERTEX_SHADER,v),x=i1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c1(i,b,`vertex`),n=c1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new r1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,a1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var T1=0,E1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e0(e),t.set(e,n)),n}},e0=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function t0(e,t,n,r,i,a){let o=new uo,s=new E1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,F=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,I=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,R=!!i.specularIntensityMap,tt=ye&&!!i.transmissionMap,nt=ye&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,z=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ua.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ct.length-1:null,envMapSize:ae?ct[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:P,emissiveMap:le,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:F,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:R,transmission:ye,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ua.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&ua.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:z&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(z&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wm[t];n=Cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new w1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r0),r.length>1&&r.sort(t||i0),i.length>1&&i.sort(t||i0)}}}function o0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a0,e.set(t,[i])):n>=r.length?(i=new a0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new us};break;case`SpotLight`:n={position:new W,direction:new W,color:new us,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new us,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new us,groundColor:new us};break;case`RectAreaLight`:n={color:new us,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var c0=0;function l0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u0(e){let t=new s0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new Ea,o=new Ea;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d0(e){let t=new u0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d0(e),t.set(n,[a])):r>=i.length?(a=new d0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`,h0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],g0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],_0=new Ea,v0=new W,y0=new W;function b0(e,t,n){let r=new td,i=new U,a=new U,o=new xa,s=new nf,c=new rf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ed({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ul;m.setAttribute(`position`,new bc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new pu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ca(i.x,i.y,{format:hn,type:tn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ad(i.x,i.y,en),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=dn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht}else l.isPointLight?(d.map=new mm(i.x),d.map.depthTexture=new od(i.x,Et)):(d.map=new Ca(i.x,i.y),d.map.depthTexture=new ad(i.x,i.y,Et)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=dn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vt,d.map.depthTexture.magFilter=vt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),v0.setFromMatrixPosition(l.matrixWorld),e.position.copy(v0),y0.copy(e.position),y0.add(h0[t]),e.up.copy(g0[t]),e.lookAt(y0),e.updateMatrixWorld(),n.makeTranslation(-v0.x,-v0.y,-v0.z),_0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ca(i.x,i.y,{format:hn,type:tn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function x0(e,t){let n=new function(){let t=!1,n=new xa,r=null,i=new xa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Si[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new us(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new xa().fromArray(ne),ae=new xa().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),ce(e.CULL_FACE),ue(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new us(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function S0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):_i(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?di:ua.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ua.getPrimaries(ua.workingColorSpace),r=o.colorSpace===``?null:ua.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===fn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[ft]:e.REPEAT,[pt]:e.CLAMP_TO_EDGE,[mt]:e.MIRRORED_REPEAT},re={[ht]:e.NEAREST,[gt]:e.NEAREST_MIPMAP_NEAREST,[_t]:e.NEAREST_MIPMAP_LINEAR,[vt]:e.LINEAR,[yt]:e.LINEAR_MIPMAP_NEAREST,[bt]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&xi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ht,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gt:ht),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ua.getPrimaries(ua.workingColorSpace),r=o.colorSpace===``?null:ua.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===fn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=dm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=dm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function P(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),P(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),P(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ua.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),P(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=N,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function C0(e,t){return{convert:function(n,r=``){let i,a=ua.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var w0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ed({vertexShader:w0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pu(new gd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ev=class extends Ci{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new E0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new _p;T.viewport=new xa;let E=new _p;E.viewport=new xa;let D=[T,E],O=new em,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new as,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new as,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new as,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?fn:dn,a=_.stencil?an:Et);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ca(d.textureWidth,d.textureHeight,{format:un,type:xt,depthTexture:new ad(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ca(f.framebufferWidth,f.framebufferHeight,{format:un,type:xt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ei*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new fm;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _p,o.layers.enable(n),o.viewport=new xa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},tv=new Ea,nv=new G;nv.set(-1,0,0,0,1,0,0,0,1);function rv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function iv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ov=null,sv=class{constructor(e={}){let{canvas:t=function(){let e=_i(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([_n,gn,mn]),g=new Set([xt,Et,wt,an,nn,rn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=li;let j=0,ee=0,M=null,te=-1,ne=null,re=new xa,ie=new xa,ae=null,oe=new us(0),se=0,ce=t.width,N=t.height,P=1,le=null,ue=null,de=new xa(0,0,ce,N),fe=new xa(0,0,ce,N),pe=!1,me=new td,he=new rd,ge=!1,_e=!1,ve=new Ea,ye=new W,be=new xa,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?P:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,L,R,tt,nt,rt,it,at,ot,z,st,ct,lt,ut,dt,ft,mt,ht,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Ct,!1),t.addEventListener(`webglcontextrestored`,Tt,!1),t.addEventListener(`webglcontextcreationerror`,en,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,Tt,!1),t.removeEventListener(`webglcontextcreationerror`,en,!1),V(`WebGLRenderer: `+e.message),e}function yt(){Te=new gh(F),Te.init(),ht=new C0(F,Te),Ee=new ih(F,Te,e,ht),I=new x0(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new yh(F),L=new n0,R=new S0(F,Te,I,L,Ee,ht,et),tt=new hh(T),nt=new pm(F),gt=new nh(F,nt),rt=new _h(F,nt,et,gt),it=new xh(F,rt,nt,gt,et),dt=new bh(F,Ee,R),ct=new ah(L),at=new t0(T,tt,Te,Ee,gt,ct),ot=new rv(T,L),z=new o0,st=new f0(Te),ut=new th(T,tt,I,it,p,s),lt=new b0(T,it,Ee),_t=new iv(F,et,Ee,I),ft=new rh(F,Te,et),mt=new vh(F,Te,et),et.programs=at.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=z,T.shadowMap=lt,T.state=I,T.info=et}m!==1009&&(w=new Ch(m,t.width,t.height,o,r,i));let St=new ev(T,F);function Ct(e){e.preventDefault(),yi(`WebGLRenderer: Context Lost.`),E=!0}function Tt(){yi(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;yt(),et.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function en(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function on(e){let t=e.target;t.removeEventListener(`dispose`,on),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&at.releaseShaderCache(e)})(e),L.remove(e)}(t)}function sn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=St,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&e!==P&&(P=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){St.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*P,N*P).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(re.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(ie.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,Tt,!1),t.removeEventListener(`webglcontextcreationerror`,en,!1),w!==null&&w.dispose(),ut.dispose(),z.dispose(),st.dispose(),R.dispose(),L.dispose(),tt.dispose(),it.dispose(),rt.dispose(),gt.dispose(),_t.dispose(),at.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,ln),St.removeEventListener(`sessionend`,un),dn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ua.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ov===null&&(ov=new hu(av,16,16,hn,tn),ov.name=`DFG_LUT`,ov.minFilter=vt,ov.magFilter=vt,ov.wrapS=pt,ov.wrapT=pt,ov.generateMipmaps=!1,ov.needsUpdate=!0),ov)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,P,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}r1.upload(F,Cn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(r1.upload(F,Cn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=nt.get(c),(g=mt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=ct.init(this.clippingPlanes,_e))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];sn(o,n,t,e),r.add(o)}else sn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let cn=null;function ln(){dn.stop()}function un(){dn.start()}let dn=new fm;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ca(1,1,{generateMipmaps:!0,type:e?tn:xt,minFilter:bt,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ua.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&ct.setGlobalState(T.clippingPlanes,r),yn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,on),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=r1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}dn.setAnimationLoop(function(e){cn&&cn(e)}),typeof self<`u`&&dn.setContext(self),this.setAnimationLoop=function(e){cn=e,St.setAnimationLoop(e),e===null?dn.stop():dn.start()},St.addEventListener(`sessionstart`,ln),St.addEventListener(`sessionend`,un),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=st.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,gi,t.reversedDepth),_e=this.localClippingEnabled,ge=ct.init(this.clippingPlanes,_e),b=z.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,T.sortObjects)}fn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(Se=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),ge===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);Se&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),Se&&ut.render(e),pn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(de).multiplyScalar(P).round(),ie.copy(fe).multiplyScalar(P).round(),ae=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ht.convert(c),ht.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ht.convert(u),ht.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ht.convert(t.format),_=ht.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ua._getDrawingBufferColorSpace(e),t.unpackColorSpace=ua._getUnpackColorSpace()}},cv=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm3(vec2 p){ float s=0.,a=.5; for(int i=0;i<3;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.875; }
float fbm5(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.97; }`,lv=`
vec3 agxCurve(vec3 x){ vec3 x2=x*x, x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 agx(vec3 v){ const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
 v=M*max(v,0.); v=clamp((log2(max(v,1e-6))+12.47393)/(4.026069+12.47393),0.,1.); v=agxCurve(v); float l=dot(v,vec3(.2126,.7152,.0722)); v=l+1.34*(pow(v,vec3(1.24))*1.04-l); return clamp(I*v,0.,1.); }`,uv={ultra:{name:`4K`,msaa:4,max:2160,plate:`4k`,shells:13,snow:1800,bloom:6,fur:!0},high:{name:`1440p`,msaa:4,max:1440,plate:`4k`,shells:10,snow:1500,bloom:6,fur:!0},medium:{name:`1080p`,msaa:2,max:1080,plate:`2k`,shells:7,snow:900,bloom:5,fur:!0},low:{name:`Laptop`,msaa:0,max:720,plate:`2k`,shells:4,snow:350,bloom:4,fur:!1}},dv=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fv=class{constructor(e){let t=this.r=new sv({canvas:e,antialias:!1,alpha:!1,preserveDrawingBuffer:/test/.test(location.pathname),powerPreference:`high-performance`,stencil:!1});t.toneMapping=0,t.outputColorSpace=ui,t.autoClear=!1,t.info.autoReset=!1,t.setPixelRatio(1),this.scene=new ps,this.cam=new _p(40,1,1,400),this.cam.matrixAutoUpdate=!0,this.scale=1,this.avg=14,this.calm=0,this.auto=!0,this.q=uv.high,this.bright=1,this.fs=new pu(new gd(2,2)),this.fs.frustumCulled=!1,this.fsScene=new ps,this.fsScene.add(this.fs),this.fsCam=new bp(-1,1,1,-1,0,1);let n=(e,t)=>new Ed({uniforms:e,vertexShader:dv,fragmentShader:t,depthTest:!1,depthWrite:!1});this.down=n({t:{value:null},px:{value:new U},first:{value:0}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ return min(texture2D(t,vUv+o*px).rgb,vec3(24.)); } void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)); vec3 c=s(vec2(0,-2))+s(vec2(0,2))+s(vec2(-2,0))+s(vec2(2,0)); vec3 m=a*.125+b*.03125+c*.0625+s(vec2(0))*.125; if(first>.5){ float l=max(m.r,max(m.g,m.b)); m*=smoothstep(.95,2.6,l); } gl_FragColor=vec4(m,1.); }`),this.up=new Ed({uniforms:{t:{value:null},px:{value:new U},k:{value:1}},vertexShader:dv,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ float w=(x==0?2.:1.)*(y==0?2.:1.)/16.; c+=w*texture2D(t,vUv+vec2(x,y)*px*1.2).rgb; } gl_FragColor=vec4(c*k,1.); }`}),this.fin=n({t:{value:null},b:{value:null},uT:{value:0},uHurt:{value:0},uBright:{value:1},uFade:{value:0},uAsp:{value:1.7},uGrain:{value:1},px:{value:new U},uFx:{value:0},uSat:{value:1},uWhite:{value:0}},`varying vec2 vUv; uniform sampler2D t,b; uniform float uT,uHurt,uBright,uFade,uAsp,uGrain,uFx,uSat,uWhite; uniform vec2 px; ${lv} ${cv}
      vec3 smp(vec2 u){ return texture2D(t,u).rgb; } float lu(vec3 c){ c=c/(1.+c); return dot(c,vec3(.3,.6,.1)); }
      void main(){ vec2 d=(vUv-.5)*vec2(uAsp,1.); float r=dot(d,d)/(uAsp*uAsp*.25+.25); vec2 ca=(vUv-.5)*(.0008+.006*uHurt)*r; vec3 c;
        if(uFx>.5){ vec3 m=smp(vUv); float lm=lu(m),l1=lu(smp(vUv+vec2(-1,-1)*px)),l2=lu(smp(vUv+vec2(1,-1)*px)),l3=lu(smp(vUv+vec2(-1,1)*px)),l4=lu(smp(vUv+vec2(1,1)*px)); float mn=min(lm,min(min(l1,l2),min(l3,l4))),mx=max(lm,max(max(l1,l2),max(l3,l4))); vec2 D=vec2(-((l1+l2)-(l3+l4)),(l1+l3)-(l2+l4)); float rd=max((l1+l2+l3+l4)*.03125,.0078); D=clamp(D/(min(abs(D.x),abs(D.y))+rd),-8.,8.)*px; vec3 A=.5*(smp(vUv+D*(-1./6.))+smp(vUv+D*(1./6.))); vec3 B=A*.5+.25*(smp(vUv-D*.5)+smp(vUv+D*.5)); float lb=lu(B); c=(lb<mn||lb>mx)?A:B; }
        else c=vec3(smp(vUv+ca).r,smp(vUv).g,smp(vUv-ca).b);
        c+=texture2D(b,vUv).rgb*.055; c*=1.-.42*r*r*1.15; c=mix(c,c*vec3(1.35,.45,.32)+vec3(.10,.012,.0)*r,uHurt*smoothstep(.1,.9,r)); c+=uWhite*vec3(1.,.93,.78)*3.; c=agx(c*uBright*1.02); float g=h21(gl_FragCoord.xy+fract(uT)*vec2(311.,173.))-.5; c+=g*.014*uGrain*(1.-dot(c,vec3(.33))); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,uSat); c*=1.-uFade; gl_FragColor=vec4(c,1.); }`)}setQuality(e){this.qk=e,this.q=uv[e],this.scale=1,this.resize(this.w,this.h,!0)}resize(e,t,n){if(!e||!t)return;let r=Math.min(window.devicePixelRatio||1,3),i=[e,t,r,this.scale,this.qk].join();if(i===this.key&&!n)return;this.key=i,this.w=e,this.h=t;let a=Math.min(Math.min(e,t)*r,this.q.max)*this.scale/Math.min(e,t),o=Math.max(2,Math.round(e*a)),s=Math.max(2,Math.round(t*a));this.W=o,this.H=s,this.r.setSize(o,s,!1),this.rt?.dispose(),this.rt=new Ca(o,s,{type:tn,samples:this.q.msaa,depthBuffer:!0}),this.mips?.forEach(e=>e.dispose()),this.mips=[];let c=o,l=s;for(let e=0;e<this.q.bloom;e++){c=Math.max(2,c>>1),l=Math.max(2,l>>1);let e=new Ca(c,l,{type:tn,depthBuffer:!1});this.mips.push(e)}this.fin.uniforms.uAsp.value=e/t,this.fin.uniforms.px.value.set(1/o,1/s),this.fin.uniforms.uFx.value=+!this.q.msaa,this.project()}project(e=this.vh||14.4,t=this.camx||0,n=this.tx||0){this.vh=e,this.camx=t,this.tx=n;let r=this.w/this.h,i=e*.38,a=this.cam;a.position.set(n+t,i,20),a.rotation.set(0,0,0);let o=e*r;a.projectionMatrix.makePerspective((-o/2-t)/20,(o/2-t)/20,(e-i)*1/20,-i/20,1,400),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld()}tune(e){if(!this.auto)return;this.avg+=(Math.min(e,60)-this.avg)*.04;let t=this.scale;this.avg>18.4?(this.slow=(this.slow||0)+1,this.slow>40&&(t-=.08,this.slow=0)):(this.slow=0,this.avg<17.2&&++this.calm>900&&(t+=.05)),(t=Math.min(1,Math.max(.55,t)))!==this.scale&&(this.scale=t,this.calm=0,this.avg=16,this.resize(this.w,this.h))}pass(e,t,n){this.fs.material=e,this.r.setRenderTarget(t),this.r.render(this.fsScene,this.fsCam)}render(e){let t=this.r;t.info.reset(),t.setRenderTarget(this.rt),t.clear(!0,!0,!1),t.render(this.scene,this.cam);let n=this.rt,r=this.down.uniforms;this.mips.forEach((e,t)=>{r.t.value=n.texture,r.px.value.set(1/n.width,1/n.height),r.first.value=+(t===0),this.pass(this.down,e),n=e});let i=this.up.uniforms;for(let e=this.mips.length-1;e>0;e--){let t=this.mips[e];i.t.value=t.texture,i.px.value.set(1/t.width,1/t.height),i.k.value=1.05,this.pass(this.up,this.mips[e-1])}let a=this.fin.uniforms;a.t.value=this.rt.texture,a.b.value=this.mips[0].texture,a.uT.value=e,a.uBright.value=this.bright,this.pass(this.fin,null)}},pv=class{constructor(e,t,n,r){let i=new Cp,a=r||new gd(2,2);i.setAttribute(`position`,a.attributes.position),i.setIndex(a.index),this.a=t.map(t=>{let n=new gu(new Float32Array(e*4),4);return n.setUsage(hi),i.setAttribute(t,n),n}),this.mesh=new pu(i,n),this.mesh.frustumCulled=!1,this.max=e,this.n=0}begin(){this.n=0}put(...e){if(this.n>=this.max)return;let t=this.n++*4;for(let n=0;n<this.a.length;n++){let r=this.a[n].array;r[t]=e[n*4]||0,r[t+1]=e[n*4+1]||0,r[t+2]=e[n*4+2]||0,r[t+3]=e[n*4+3]||0}}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},mv={transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205},hv=class{constructor(){this.u={uT:{value:0},uSafe:{value:0}},this.p=new pv(720,[`iA`,`iB`],new Ed({...mv,uniforms:this.u,vertexShader:`attribute vec4 iA,iB; varying vec2 q; varying vec4 vB; varying float vS; void main(){ q=position.xy*2.2; vB=iB; float c=cos(iA.z),s=sin(iA.z); vec2 r=q*vec2(1.,iB.y)*iA.w; r=vec2(c*r.x+s*r.y,-s*r.x+c*r.y); vS=iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(iA.xy+r,.35,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB; varying float vS; uniform float uT,uSafe; ${cv}
      // vB: kind, stretch, hue, power
      void main(){ int k=int(vB.x+.5); vec2 p=q*vec2(1.,vB.y); float d=9.; vec3 rim=vec3(1.,.16,.045), core=vec3(1.,.93,.78); 
        if(k<6){ // enemy glass: white core, ember body, dark outline so it reads on anything
          if(k==0){ d=length(p)-1.+.10*sin(atan(p.x,p.y)*7.); rim=vec3(1.,.30,.10); } else if(k==1){ vec2 a=abs(p); d=(a.x*2.6+a.y*.62-1.)*.36; rim=vec3(1.,.10,.12); } else if(k==2){ d=abs(length(p)-.80)-.30; rim=vec3(1.,.42,.05); } else if(k==3){ vec2 a=abs(p); d=length(vec2(a.x+.55,p.y))-1.18; d=max(d,-(length(p)-0.)*0.-9.); rim=vec3(1.,.12,.46); } else if(k==4){ float an=atan(p.x,p.y),q=3.14159/3.; an=mod(an+q*.5,q)-q*.5; vec2 c=length(p)*vec2(sin(an),cos(an)); d=min(max(abs(c.x)-.20,c.y-1.15),length(p)-.50); rim=vec3(.10,.45,1.); core=vec3(.93,.99,1.); } else { float s=abs(fract(atan(p.x,p.y)/6.2831853*4.+.5)-.5); d=length(p)*(1.+.9*s)-1.15; rim=vec3(1.,.58,.08); }
          if(uSafe>.5) rim=vec3(1.,.0,.85); float e=fwidth(d); float body=smoothstep(e,-e,d), dark=smoothstep(.52,.10,d), in1=smoothstep(-.12,-.46,d); if(k==2) in1=smoothstep(-.10,-.24,d); float glow=exp(-max(d,0.)*2.1)*.55*(.85+.15*sin(uT*14.))*smoothstep(2.15,1.35,max(abs(q.x),abs(q.y))); vec3 c=rim*(1.9*body)+core*in1*3.4+rim*glow*(1.-body); float a=max(dark*.80,body); a=max(a,glow*.18); gl_FragColor=vec4(c,a)*vB.w; }
        else { // our light
          float y=clamp(p.y,-vB.y*.62,vB.y*.62); d=length(vec2(p.x,p.y-y)); float t=.5+.5*p.y/vB.y; vec3 c=vB.z<.5?vec3(1.,.86,.48):vB.z<1.5?vec3(.42,.86,1.):vB.z<2.5?vec3(1.,.52,.16):vec3(.42,1.,.40); float cr=exp(-d*d*30.), g=exp(-d*d*4.2)*(.45+.55*t); g=max(0.,g-.02); gl_FragColor=vec4((c*g*2.3+mix(c,vec3(1.),.55)*cr*2.6*(.4+.6*t))*vB.w,cr*.55*vB.w); }
      }`})),this.mesh=this.p.mesh,this.mesh.renderOrder=20}},gv=class{constructor(e){this.many=e,this.d=Array.from({length:e.max},()=>({l:0})),this.i=0,this.M=new Ea,this.Q=new ia,this.E=new lo,this.P=new W,this.S=new W}add(e,t,n,r,i,a,o,s=1.8){let c=this.d[this.i];this.i=(this.i+1)%this.d.length,Object.assign(c,{x:e,y:t,z:n,vx:r,vy:i,vz:a,s:o,l:s,L:s,a:Math.random()*6,b:Math.random()*6,w:(Math.random()-.5)*18})}step(e,t){this.many.begin();for(let n of this.d)if(n.l>0){n.l-=e,n.vy-=13*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.a+=n.w*e,n.y<t+.06&&n.vy<0&&(n.vy*=-.35,n.vx*=.6,n.vz*=.6,n.w*=.5,n.y=t+.06);let r=n.s*Math.min(1,n.l*3);this.M.compose(this.P.set(n.x,n.y,n.z),this.Q.setFromEuler(this.E.set(n.a,n.b,n.a*.6)),this.S.set(r,r,r)),this.many.put(this.M,0,0)}this.many.end()}},_v=class{constructor(e=1300){this.max=e,this.d=Array.from({length:e},()=>({l:0})),this.i=0;let t=(t,n)=>new pv(e,[`iA`,`iB`,`iC`],new Ed({...mv,uniforms:{uT:{value:0}},vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q; varying vec4 vB,vC; void main(){ q=position.xy; vB=iB; vC=iC; float c=cos(iB.x),s=sin(iB.x); vec2 r=q*vec2(1.,iB.y)*iA.w; r=vec2(c*r.x+s*r.y,-s*r.x+c*r.y); gl_Position=projectionMatrix*viewMatrix*vec4(iA.xyz+vec3(r,0.),1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB,vC; ${cv} void main(){ ${t} }`,...n}));this.g=t(`float d=dot(q,q); float a=exp(-d*4.5)-.011; if(a<=0.) discard; gl_FragColor=vec4(vC.rgb*a*vC.a,0.);`),this.s=t(`float r=length(q); float n=fbm5(q*1.7+vB.z*17.)*.9+fbm3(q*4.+vB.z*9.)*.35; float a=smoothstep(1.,.15,r+(n-.55)*.9)*vC.a; if(a<.003) discard; float lit=.62+.55*(n-.4)+q.y*.18; gl_FragColor=vec4(vC.rgb*lit*a,a);`),this.r=t(`float r=length(q); float w=vB.z; float a=smoothstep(w,.0,abs(r-.86+w*.5))*vC.a; if(a<.003) discard; gl_FragColor=vec4(vC.rgb*a,0.);`),this.g.mesh.renderOrder=12,this.s.mesh.renderOrder=10,this.r.mesh.renderOrder=13,this.meshes=[this.g.mesh,this.s.mesh,this.r.mesh]}add(e,t,n,r,i,a,o,s,c,l,u,d=1,f={}){let p=this.d[this.i];this.i=(this.i+1)%this.max,p.k=e,p.x=t,p.y=n,p.z=r,p.vx=i,p.vy=a,p.s=o,p.l=p.L=s,p.r=c,p.g=l,p.b=u,p.a=d,p.gr=f.grav||0,p.dr=f.drag??1,p.gw=f.grow||0,p.st=f.stretch||0,p.rot=f.rot??Math.random()*6,p.sd=Math.random(),p.w=f.width||.2}step(e){this.g.begin(),this.s.begin(),this.r.begin();for(let t of this.d)if(t.l>0){t.l-=e,t.vy-=t.gr*e;let n=Math.exp(-t.dr*e);t.vx*=n,t.vy*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.s+=t.gw*e;let r=t.l/t.L;if(r<=0)continue;if(t.k===0){let e=Math.hypot(t.vx,t.vy);this.g.put(t.x,t.y,t.z,t.s,t.st?Math.atan2(t.vx,t.vy):0,1+t.st*e,0,0,t.r,t.g,t.b,t.a*r)}else t.k===1?this.s.put(t.x,t.y,t.z,t.s,t.rot,1,t.sd,0,t.r,t.g,t.b,t.a*r*Math.min(1,(1-r)*6)):this.r.put(t.x,t.y,t.z,t.s,0,1,t.w*r,0,t.r,t.g,t.b,t.a*r*r)}this.g.end(),this.s.end(),this.r.end()}},vv=class{constructor(e){let t=new Cp,n=new gd(1,1);t.setAttribute(`position`,n.attributes.position),t.setIndex(n.index);let r=new Float32Array(e*4);for(let t=0;t<e*4;t++)r[t]=Math.random();t.setAttribute(`iA`,new gu(r,4)),this.max=e,t.instanceCount=e,this.u={uT:{value:0},uWind:{value:.3},uW:{value:new xa(30,16,0,0)},uCol:{value:new W(1,1,1)},uRain:{value:0},uAmt:{value:1}},this.mesh=new pu(t,new Ed({...mv,uniforms:this.u,vertexShader:`attribute vec4 iA; uniform float uT,uWind,uRain,uAmt; uniform vec4 uW; varying vec2 q; varying float vA; void main(){ q=position.xy*2.; float dep=iA.z*iA.z; float z=mix(6.,-34.,iA.z); float per=(20.-z)/20.; vec2 W=uW.xy*per*1.1; float sp=mix(1.3,2.6,iA.w)*(1.+uRain*7.); vec2 p=vec2(iA.x*W.x+uT*uWind*(3.+3.*iA.w)*(1.+uRain)+sin(uT*(.6+iA.w)+iA.y*40.)*.5*(1.-uRain),iA.y*W.y-uT*sp); p=mod(p,W)-W*vec2(.5,0.); float cy=5.47; p.y=cy+(p.y-cy*per); p.x=mod(p.x+W.x*.5-uW.z,W.x)-W.x*.5+uW.z; float s=mix(.028,.055,iA.w)*(1.+dep*.8); vec2 r=position.xy*s*2.; if(uRain>.5){ r=vec2(position.x*.012,position.y*.75); float a=-uWind*.45; r=vec2(cos(a)*r.x+sin(a)*r.y,-sin(a)*r.x+cos(a)*r.y); } vA=step(iA.x*.37+iA.w*.63,uAmt)*mix(.75,.35,iA.z)*(iA.z<.12?.35:1.); if(iA.z<.12) r*=2.4; gl_Position=projectionMatrix*viewMatrix*vec4(p+r,z,1.); }`,fragmentShader:`varying vec2 q; varying float vA; uniform vec3 uCol; void main(){ float a=smoothstep(1.,.2,length(q))*vA; if(a<.01) discard; gl_FragColor=vec4(uCol*a,a*.75); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}},yv=class{constructor(){this.p=new pv(60,[`iA`,`iB`],new Ed({...mv,vertexShader:`attribute vec4 iA,iB; varying vec2 q; varying vec4 vB; varying float vK; void main(){ q=position.xy*1.25; vB=iB; vK=iA.w; float a=fract(iA.z)*6.2831853; vec2 r=mat2(cos(a),sin(a),-sin(a),cos(a))*q*floor(iA.z)*.01; gl_Position=projectionMatrix*viewMatrix*vec4(iA.xy+r,.6,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB; varying float vK; float bx(vec2 p,vec2 b){ vec2 d=abs(p)-b; return max(d.x,d.y); } float heart(vec2 p){ p.x=abs(p.x); p.y+=.55; p*=.92; if(p.y+p.x>1.) return length(p-vec2(.25,.75))-.35355; return length(p-vec2(0.,1.))<length(p-.5*max(p.x+p.y,0.))?length(p-vec2(0.,1.))*sign(p.x-p.y):length(p-.5*max(p.x+p.y,0.))*sign(p.x-p.y); }
      void main(){ int k=int(vK+.5); float d; if(k==0||k==4) d=heart(q); else if(k==1){ d=min(length((q-vec2(-.25,-.5))*vec2(.8,1.))-.26,min(bx(q-vec2(.02,.08),vec2(.055,.62)),bx(q-vec2(.22,.60),vec2(.24,.09)))); } else if(k==2){ d=min(bx(q-vec2(0.,.22),vec2(.13,.48)),bx(q-vec2(0.,-.62),vec2(.13,.13))); } else { vec2 p=vec2(abs(q.x),q.y); d=max(p.x*.9+p.y*.62-.52,-p.y-.60+.0); d=max(d,-(p.x*.9+(p.y+.55)*.62-.20)); } if(k==4) d=max(d,-(abs(q.x+.12*sin(q.y*9.))-.07)); float e=fwidth(d); float a=smoothstep(e,-e,d),o=smoothstep(.17+e,.17-e,d); if(o<.01) discard; gl_FragColor=vec4(mix(vec3(.03,.035,.04),vB.rgb,a)*vB.a,o*.92*vB.a); }`})),this.mesh=this.p.mesh,this.mesh.renderOrder=24}begin(){this.p.begin()}put(e,t,n,r,i,a,o,s=1,c=0){this.p.put(e,t,Math.max(1,Math.round(n*100))+(c/(Math.PI*2)%1+1)%1*.999,r,i,a,o,s)}end(){this.p.end()}};function bv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ul;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=xv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=xv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function xv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?en:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new bc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var Sv=new W;function Cv(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Sv.copy(t),Sv[r]=0,Sv.normalize();let l=.5*o/(o+s),u=1-Sv.angleTo(e)/c;return Math.sign(Sv[n])===1?u*l:s/(o+s)+l+l*(1-u)}var wv=class e extends cd{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Cv(m,c,`z`,`y`,i,n),f[a+1]=1-Cv(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Cv(m,c,`z`,`y`,i,n),f[a+1]=1-Cv(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Cv(m,c,`x`,`z`,i,e),f[a+1]=Cv(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Cv(m,c,`x`,`z`,i,e),f[a+1]=1-Cv(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Cv(m,c,`x`,`y`,i,e),f[a+1]=1-Cv(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Cv(m,c,`x`,`y`,i,e),f[a+1]=1-Cv(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},{sin:J,cos:Y,PI:X,abs:Tv,min:Ev,max:ey,sqrt:ty,pow:ny}=Math,ry=X*2,iy=new ip,ay={n:0,d:0};function oy(e,t={}){return ay.n++,new Promise((n,r)=>iy.load(`./`+e,e=>{ay.d++,e.colorSpace=t.srgb?li:``,t.repeat&&(e.wrapS=e.wrapT=ft),e.anisotropy=t.an||4,n(e)},void 0,()=>{ay.d++,r(Error(`missing `+e))}))}var sy=e=>(ay.n++,new Promise((t,n)=>{let r=new Image;r.onload=()=>{ay.d++,t(r)},r.onerror=()=>n(Error(`missing `+e)),r.src=`./`+e})),cy=(e,t=e.width,n=e.height)=>{let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(e,0,0,t,n),i.getImageData(0,0,t,n).data};async function ly(e,t){let n=await sy(t),r=cy(n),i=n.width,a=n.height,o=new Float32Array(r.length),s=Array.from({length:256},(e,t)=>{let n=(t/255)**2.2;return Ev(30,n/(1-n*.985))});for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=(e*i+t)*4,c=((a-1-e)*i+t)*4;for(let e=0;e<3;e++)o[c+e]=s[r[n+e]];o[c+3]=1}let c=new hu(o,i,a,un,en);c.mapping=303,c.minFilter=c.magFilter=vt,c.needsUpdate=!0;let l=new mh(e),u=l.fromEquirectangular(c);return l.dispose(),c.dispose(),u.texture}async function uy(e){let t=e?`_s`:``,n=[];for(let[e,r]of[[`col`,!0],[`nrm`,!1]]){let i=await sy(`tex/${e}${t}.webp`),a=i.width/4,o=new Uint8Array(a*a*4*20),s=cy(i),c=i.width;for(let e=0;e<20;e++){let t=e%4*a,n=(e/4|0)*a;for(let r=0;r<a;r++){let i=((n+r)*c+t)*4;o.set(s.subarray(i,i+a*4),(e*a*a+r*a)*4)}}let l=new wa(o,a,a,20);l.format=un,l.type=xt,l.colorSpace=r?li:``,l.wrapS=l.wrapT=ft,l.minFilter=bt,l.magFilter=vt,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,n.push(l)}return n}var dy={brass:[`#ffffff`,1,1,1],copper:[`#e8895a`,0,1,1],steel:[`#ffffff`,0,1,1],iron:[`#5c6068`,0,1.5,.9],dark:[`#33363c`,4,1.1,.3],oak:[`#ffffff`,2,1,0],oakd:[`#ffffff`,3,1,0],smoke:[`#3a414a`,16,1,.05],cream:[`#f4e6c4`,16,1,0],leaf:[`#5fae58`,16,1,0],ember:[`#e85a30`,16,1,0],teal:[`#3d8f88`,16,1,0],plum:[`#6a4a72`,16,1,0],blue:[`#3f6f9e`,16,1,0],yellow:[`#e8b030`,16,1,0],white:[`#fbf6ec`,16,1,0],plate:[`#ffffff`,4,1,.6],plated:[`#7c868c`,4,1,.7],rope:[`#ffffff`,6,1,0],wick:[`#e8c890`,6,1,0],wool:[`#d9a648`,5,1,0],wooly:[`#8fbf6a`,5,1,0],rock:[`#ffffff`,7,1,0],rockd:[`#8a8078`,7,1,0],moss:[`#ffffff`,8,1,0],sand:[`#ffffff`,9,1,0],glassy:[`#9fe0dc`,10,1,.1],snow:[`#ffffff`,11,1,0],ice:[`#ffffff`,12,1,0],basalt:[`#ffffff`,13,1,0],crust:[`#ffffff`,14,1,0],bark:[`#ffffff`,15,1,0],leaves:[`#a9c070`,19,.9,0],leafy:[`#c4c050`,19,.9,0],leafg:[`#5f9440`,19,.9,0],leafb:[`#7fb060`,19,.9,0],grass:[`#a8c060`,8,1,0],cloud:[`#ffffff`,18,1,0],felt:[`#c04a3a`,19,1,0],petal:[`#f2a0b8`,19,1,0],bulb:[`#d85a78`,19,.8,0],lamp:[`#ffe2a0`,10,3,0,6],hot:[`#ff5a20`,10,3,0,5],cold:[`#8fe8ff`,10,3,0,4.5],green:[`#8cf07e`,10,3,0,3.5],oil:[`#ffb030`,10,1,0,1.6],window:[`#ffd890`,10,3,0,1.7],glow:[`#ffa040`,14,1,0,1.6],eye:[`#ff4a2a`,10,1,0,3]},fy=new us,py=class{constructor(e=1){this.g=[],this.k=e}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1){let l=e.index?e.toNonIndexed():e.clone(),u=new Ea().compose(new W(n,r,i),new ia().setFromEuler(new lo(a,o,s)),typeof c==`number`?new W(c,c,c):new W(...c)),d=l.attributes.position.clone(),f=l.attributes.normal.clone();l.applyMatrix4(u);let p=l.attributes.position,m=l.attributes.normal,h=p.count,g=Array.isArray(t)?t:dy[t]||[t,16,1,0];fy.set(g[0]);let _=typeof c==`number`?[c,c,c]:c,v=new Float32Array(h*3),y=new Float32Array(h*4),b=new Float32Array(h*2),x=this.k,S=n*.37+i*.21,C=r*.29+n*.13;for(let e=0;e<h;e+=3){let t=0,n=0,r=0;for(let i=0;i<3;i++)t+=f.getX(e+i),n+=f.getY(e+i),r+=f.getZ(e+i);t=Tv(t),n=Tv(n),r=Tv(r);for(let i=0;i<3;i++){let a=e+i,o=d.getX(a)*_[0]*x+S,s=d.getY(a)*_[1]*x+C,c=d.getZ(a)*_[2]*x;t>n&&t>r?b.set([c,s],a*2):n>r?b.set([o,c],a*2):b.set([o,s],a*2),v.set([fy.r,fy.g,fy.b],a*3),y.set([g[1],g[2],g[3]||0,g[4]||0],a*4)}}let w=new ul;return w.setAttribute(`position`,p),w.setAttribute(`normal`,m),w.setAttribute(`color`,new bc(v,3)),w.setAttribute(`aM`,new bc(y,4)),w.setAttribute(`uv`,new bc(b,2)),this.g.push(w),this}box(e,t,n,r,i,a,o,s,c,l,u=.02){return this.add(new wv(t,n,r,1,Ev(u,t*.3,n*.3,r*.3)),e,i,a,o,s,c,l)}flat(e,t,n,r,i,a,o,s,c,l){return this.add(new cd(t,n,r),e,i,a,o,s,c,l)}cyl(e,t,n,r,i,a,o,s,c,l,u=18,d){return this.add(new ud(n,t,r,u,1,!!d),e,i,a,o,s,c,l)}ball(e,t,n,r,i,a){return this.add(new _d(t,22,14),e,n,r,i,0,0,0,a)}tor(e,t,n,r,i,a,o,s,c,l=ry){return this.add(new vd(t,n,9,30,l),e,r,i,a,o,s,c)}lathe(e,t,n,r,i,a,o,s,c=26,l=1){return this.add(new md(t.map(e=>new U(e[0],e[1])),c),e,n,r,i,a,o,s,l)}cone(e,t,n,r,i,a,o,s,c,l=10){return this.add(new dd(t,n,l),e,r,i,a,o,s,c)}bar(e,t,n,r,i=7,a=t){let o=new W(...n),s=new W(...r),c=o.distanceTo(s),l=o.clone().add(s).multiplyScalar(.5),u=new ia().setFromUnitVectors(new W(0,1,0),s.sub(o).normalize()),d=new lo().setFromQuaternion(u);return this.add(new ud(a,t,c,i),e,l.x,l.y,l.z,d.x,d.y,d.z)}rock(e,t,n,r,i,a=1,o=1,s=2,c=0,l=0){let u=new pd(1,s),d=u.attributes.position;for(let e=0;e<d.count;e++){let n=d.getX(e),r=d.getY(e),i=d.getZ(e),a=1+.2*J(n*2.7+o)*Y(i*3.1+o*1.7)+.13*J(r*5.3+o*2.3+n*3)+.07*J(i*9.1+o+r*7);l&&(a=Math.round(a*6)/6),d.setXYZ(e,n*a*t,r*a*t,i*a*t)}return u.computeVertexNormals(),this.add(u,e,n,r,i,0,c,0,a)}bush(e,t,n,r,i,a=90,o=[1,1,1],s=.3){let c=[],l=[],u=new W,d=new W,f=new W,p=n*13.7+r*7.1+i*3.3+a,m=()=>(p=Math.sin(p*127.1+311.7)*43758.5453%1,p=Tv(p));for(let e=0;e<a;e++){let n=1-2*(e+.5)/a,r=e*2.39996+m(),i=ty(1-n*n);u.set(Y(r)*i,n,J(r)*i);let p=t*(.72+.36*m()),h=t*s*(.8+.7*m()),g=h*.34;d.set(m()-.5,m()-.75,m()-.5).normalize(),f.crossVectors(u,d).normalize();let _=d.addScaledVector(u,.55).normalize(),v=[u.x*p*o[0],u.y*p*o[1],u.z*p*o[2]],y=(e,t,n)=>[v[0]+_.x*e*h+f.x*t*g+u.x*n,v[1]+_.y*e*h+f.y*t*g+u.y*n,v[2]+_.z*e*h+f.z*t*g+u.z*n],b=y(-.5,0,0),x=y(.6,0,-.1*h),S=y(0,-1,-.06*h),C=y(0,1,-.06*h),w=y(.02,0,.05*h),T=[u.x*.9+_.x*.2,u.y*.9+.25,u.z*.9];for(let e of[[b,w,S],[S,w,x],[b,C,w],[w,C,x]])for(let t of e)c.push(...t),l.push(...T)}let h=new ul;return h.setAttribute(`position`,new Cc(c,3)),h.setAttribute(`normal`,new Cc(l,3)),this.add(h,e,n,r,i)}lattice(e,t,n,r,i,a=0,o=.035){for(let s=0;s<i;s++){let c=s/i,l=(s+1)/i,u=t+(n-t)*c,d=t+(n-t)*l,f=a+r*c,p=a+r*l;for(let[t,n,r,i]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])this.bar(e,o,[t*u,f,n*u],[t*d,p,n*d],5),this.bar(e,o*.6,[t*u,f,n*u],[r*d,p,i*d],4),this.bar(e,o*.6,[t*d,p,n*d],[r*d,p,i*d],4)}return this}geo(){let e=bv(this.g);return this.g=[],e}},my=`uniform highp sampler2DArray tC,tN;`;function hy(e,t={}){let n=new tf({vertexColors:!0,roughness:1,metalness:1,side:t.side||0,transparent:!!t.glass,depthWrite:!t.glass});return n.onBeforeCompile=r=>{r.uniforms.tC={value:e[0]},r.uniforms.tN={value:e[1]},r.uniforms.aF={value:new xa},r.uniforms.uT=n.userData.uT=n.userData.uT||{value:0},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aM; attribute vec2 uv2x; varying vec4 vM; varying vec2 vU; varying vec3 vL;
#ifdef USE_INSTANCING
attribute vec4 aF;
#else
uniform vec4 aF;
#endif
varying vec4 vF;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vM=aM; vF=aF; vU=uv; vL=position;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
${my} uniform float uT; varying vec4 vM; varying vec2 vU; varying vec3 vL; varying vec4 vF; vec4 gN;`).replace(`#include <map_fragment>`,`float ly=floor(vM.x+.5); vec3 tx=texture(tC,vec3(vU,ly)).rgb; gN=texture(tN,vec3(vU,ly)); diffuseColor.rgb=vec3(1.);`).replace(`#include <color_fragment>`,`diffuseColor.rgb=vColor.rgb*tx; ${t.glass?`float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.5); diffuseColor.a=.10+.55*fr;`:``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(vM.y*gN.b,.04,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM.z;`).replace(`#include <normal_fragment_maps>`,`vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vU),s1=dFdy(vU); vec3 pT=normalize(q0*s1.t-q1*s0.t+1e-7),pB=normalize(-q0*s1.s+q1*s0.s+1e-7); vec2 nn=(gN.rg*2.-1.)*1.1; normal=normalize(normal+(pT*nn.x+pB*nn.y)*sign(dot(cross(pT,pB),normal))*1.);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vColor.rgb*vM.w*(1.+vF.y)+vec3(1.,.93,.80)*vF.x*1.5;`)},n.customProgramCacheKey=()=>`sm`+!!t.glass,n}var gy=class{constructor(e,t,n,r,i){e=e.clone(),this.f=new gu(new Float32Array(n*4),4),this.f.setUsage(hi),e.setAttribute(`aF`,this.f),this.m=new wu(e,t,n),this.m.instanceMatrix.setUsage(hi),this.m.frustumCulled=!1,this.m.castShadow=!!i,this.m.receiveShadow=!!i,this.n=0,this.max=n,r.add(this.m)}begin(){this.n=0}put(e,t=0,n=0){this.n>=this.max||(this.m.setMatrixAt(this.n,e),this.f.setXY(this.n,t,n),this.n++)}end(){this.m.count=this.n,this.m.visible=this.n>0,this.m.instanceMatrix.needsUpdate=!0,this.f.needsUpdate=!0}};function _y(e=`leaf`,t=`cream`){let n={},r=new py(1.2);r.lathe(`oak`,[[0,-.42],[.34,-.4],[.62,-.26],[.8,-.02],[.84,.1],[.78,.1],[.6,-.12],[0,-.2]],0,0,0,0,0,0,30,[1.18,1,.78]);for(let e=0;e<12;e++){let t=e/12*ry;r.box(`brass`,.035,.42,.03,Y(t)*.86,-.14,J(t)*.57,0,-t+X/2,0)}r.add(new vd(.84,.05,8,40),`brass`,0,.1,0,X/2,0,0,[1.18,.78,1]).add(new vd(.74,.03,8,36),e,0,-.16,0,X/2,0,0,[1.18,.8,1.6]);for(let n of[-1,1])r.lathe(e,[[0,-.36],[.1,-.34],[.17,-.18],[.19,.06],[.15,.26],[.05,.36],[0,.37]],n*1.24,-.06,0).tor(`brass`,.185,.025,n*1.24,.02,0,X/2).cyl(`dark`,.12,.15,.12,n*1.24,-.44,0).box(`brass`,.34,.07,.1,n*1.02,-.04,0).box(t,.035,.34,.3,n*1.42,.02,0,0,0,n*-.25).ball(`lamp`,.035,n*1.24,.34,0);r.cyl(`brass`,.05,.07,.26,0,.34,-.32).lathe(e,[[0,0],[.1,.02],[.13,.16],[.08,.34],[0,.36]],0,.44,-.32).cyl(`brass`,.045,.045,.26,0,.9,-.32).cyl(`dark`,.035,.035,.04,0,1.03,-.32),r.cyl(`brass`,.17,.17,.2,0,-.46,0,X/2).tor(`steel`,.17,.03,0,-.46,.11).cyl(`rope`,.13,.13,.16,0,-.46,0,X/2),r.box(`smoke`,.42,.2,.05,0,.16,.5,-.35).ball(`lamp`,.045,-.1,.2,.52).ball(`green`,.035,.1,.2,.52),n.body=r.geo(),(r=new py).add(new _d(.82,26,10,X*.15,X*.7,X*.22,X*.24),`glassy`,0,-.18,.02),n.glass=r.geo(),r=new py(1.6);for(let e=0;e<16;e++){let t=e/16*ry;r.bar(`wick`,.032,[Y(t)*.52,-.26,J(t)*.38],[Y(t+.12)*.74,.12,J(t+.12)*.54],6)}for(let e=0;e<4;e++){let t=e/3,n=.54+.2*t;r.add(new vd(1,.055,7,30),`wick`,0,-.24+.36*t,0,X/2,0,0,[n,n*.73,.7])}r.add(new ud(.5,.5,.05,24),`wick`,0,-.27,0,0,0,0,[1,1,.72]).add(new _d(.5,20,10),`felt`,0,-.23,0,0,0,0,[1.1,.22,.8]);for(let e of[-1,1])for(let t of[-1,1])r.bar(`rope`,.018,[e*.62,.12,t*.3],[e*.06,.74,0],5);return r.tor(`brass`,.07,.025,0,.8,0).ball(`lamp`,.05,.74,.14,0).ball(`lamp`,.05,-.74,.14,0),n.basket=r.geo(),n}function vy(e){let t={},n=new py(.7),r=e=>{t[e]=n.geo()};if(e===`overgrowth`){n.lathe(`plated`,[[0,-1],[.7,-.95],[1.35,-.4],[1.5,.1],[1.25,.7],[.6,1.05],[0,1.1]],0,0,0,0,0,0,34).tor(`brass`,1.5,.1,0,.08,0,X/2).tor(`brass`,1.15,.06,0,.8,0,X/2);for(let e=0;e<10;e++){let t=e/10*ry;n.cyl(`window`,.13,.13,.06,Y(t)*1.4,.36,J(t)*1.4,X/2,0,0,14).box(`brass`,.06,.9,.06,Y(t+.3)*1.44,.1,J(t+.3)*1.44)}let e=3,t=()=>(e=(e*9301+49297)%233280)/233280;for(let e=0;e<46;e++){let r=t()*ry,i=t()*1.5-.4,a=ty(ey(.1,1-(i/1.15)**2))*1.5;e%4?n.bush([`leaves`,`leafg`,`leafb`][e%3],.18+.22*t(),Y(r)*a,i,J(r)*a,40,[1,.7,1],.5):n.rock(`moss`,.16+.22*t(),Y(r)*a,i,J(r)*a,[1,.7,1],e,1)}for(let e=0;e<8;e++){let t=e/8*ry;n.bar(`bark`,.1,[Y(t)*1.3,-.2,J(t)*1.3],[+Y(t+.5),1.4,J(t+.5)*.8],7,.04)}r(`a`),n.ball(`hot`,.62,0,0,0).tor(`petal`,.74,.12,0,0,0),r(`core`);for(let e=0;e<6;e++)n.add(new _d(.55,14,8),`bulb`,Y(e/6*ry)*.62,J(e/6*ry)*.62,0,0,0,e/6*ry,[1,.62,.26]);r(`petals`),n.bar(`leaf`,.16,[0,0,0],[0,1,0],9).cone(`leaf`,.06,.24,.18,.5,0,0,0,-1.2,6).cone(`leaf`,.06,.24,-.16,.8,.05,0,0,1.2,6),r(`vine`),n.lathe(`bulb`,[[0,-.62],[.16,-.56],[.46,-.2],[.5,.1],[.3,.44],[0,.5]],0,0,0,0,0,0,24);for(let e=0;e<6;e++){let t=e/6*ry;n.cone(`leaf`,.1,.5,Y(t)*.34,.34,J(t)*.34,J(t)*.5,0,-Y(t)*.5,6).cone(`cream`,.05,.26,Y(t)*.2,-.6,J(t)*.2,X,0,0,6)}n.ball(`eye`,.13,0,-.1,.44),r(`tip`)}if(e===`lenses`){n.lathe(`brass`,[[1.05,-.22],[1.25,-.18],[1.3,.1],[1.15,.24],[1.02,.2]],0,0,0,X/2,0,0,44).tor(`oakd`,1.24,.09,0,0,-.05);for(let e=0;e<16;e++){let t=e/16*ry;n.box(`brass`,.1,.2,.34,Y(t)*1.28,J(t)*1.28,0,0,0,t-X/2)}n.lathe(`smoke`,[[0,-.9],[.5,-.86],[.95,-.5],[1.02,0]],0,0,-.15,-X/2,0,0,30);for(let e of[-1,1])n.box(`plated`,.5,.5,.5,e*1.55,0,-.1).bar(`brass`,.07,[e*1.5,0,0],[e*1.9,.9,-.2]).ball(`lamp`,.1,e*1.9,.9,-.2);r(`ring`);for(let e=0;e<5;e++)n.add(new vd(.92-e*.19,.075,5,40),[`#c8f4f0`,10,.8,.2],0,0,.1+e*.035);n.ball([`#eafffc`,10,.6,.1],.17,0,0,.28),r(`glass`),n.add(new ld(1,36),`hot`,0,0,0),r(`hot`);for(let e=0;e<8;e++)n.box(`steel`,.3,2.6,.08,-1.05+e*.3,0,0,0,.35,0);n.box(`brass`,2.6,.14,.2,0,1.3,0).box(`brass`,2.6,.14,.2,0,-1.3,0),r(`shutter`),n.box(`plated`,1,.16,.2,.5,0,0).box(`brass`,1,.05,.24,.5,0,0),r(`beam`)}if(e===`mill`){n.lathe(`rock`,[[0,-2.6],[.8,-2.2],[1.7,-1.2],[2,-.7],[1.6,-.5]],0,0,-1.6,0,0,0,18).lathe(`white`,[[1.35,-1],[1.15,.4],[1.05,1.5],[.95,1.7]],0,0,-1.6,0,0,0,24).lathe(`oakd`,[[1.2,0],[1.1,.4],[.6,1.1],[0,1.35]],0,1.6,-1.6,0,0,0,24);for(let[e,t]of[[-.55,.9],[.55,.9],[0,-.3]])n.box(`window`,.34,.5,.08,e,t,-.55).box(`oakd`,.44,.6,.05,e,t,-.6);for(let e=0;e<14;e++)n[e%2?`rock`:`bush`](e%2?`moss`:`leaves`,.34,Y(e*2.1)*1.7,-.75+J(e)*.2,-1.6+J(e*2.1)*1.7,e%2?[1,.6,1]:40,e%2?e:[1,.7,1],e%2?1:.5);r(`tower`),n.cyl(`brass`,.62,.72,.5,0,0,0,X/2,0,0,28).tor(`oakd`,.7,.1,0,0,.1).ball(`hot`,.42,0,0,.22);for(let e=0;e<4;e++)n.box(`oakd`,.3,1,.24,Y(e*X/2)*.8,J(e*X/2)*.8,0,0,0,e*X/2-X/2);r(`hub`);for(let e of[-1,1])n.add(new _d(.72,20,10,e>0?-X/2:X/2,X),`steel`,0,0,.1,0,0,0,[1,1,.8]);r(`lid`),n.bar(`oakd`,.09,[0,.7,0],[0,5.4,0],6).box(`oak`,.1,4.4,.06,.72,3.1,0).box(`oak`,.1,4.4,.06,-.18,3.1,0);for(let e=0;e<10;e++)n.box(`oak`,.98,.06,.05,.27,1+e*.47,0);n.add(new gd(.84,4.2,4,10),`cream`,.29,3.1,-.04).add(new gd(.84,4.2,4,10),`cream`,.29,3.1,-.045,0,X),r(`sail`),n.lathe(`ember`,[[0,-.4],[.34,-.32],[.46,0],[.34,.32],[0,.4]],0,0,0).tor(`brass`,.46,.06,0,0,0,X/2).ball(`eye`,.14,0,0,.42),r(`tip`)}if(e===`hull`){n.lathe(`plated`,[[0,1.6],[.35,1.25],[.8,.5],[1,-.3],[.92,-.9],[0,-1]],0,0,0,0,0,0,26).tor(`brass`,1,.08,0,-.25,0,X/2);for(let e=0;e<5;e++){let t=(e-2)*.5;n.box(`ice`,.16,1.7,.34,J(t)*.72,.45,Y(t)*.72,.35*Y(t),0,-.35*J(t),.05)}for(let e of[-1,1])n.ball(`eye`,.17,e*.58,.35,.62).add(new dd(.18,1.1,5),`ice`,e*.95,-.3,0,0,0,e*2.4);r(`head`);for(let e of[1]){n.box(`plated`,1.3,.2,.7,0,.5,.25,.25);for(let e=0;e<6;e++)n.cone(`ice`,.1,.38,-.5+e*.2,.78,.52,.3,0,0,5)}r(`jaw`),n.lathe(`plated`,[[.72,-.75],[.98,-.62],[1.02,.55],[.8,.75],[0,.75]],0,0,0,0,0,0,24).tor(`dark`,.96,.07,0,-.6,0,X/2);for(let e=0;e<5;e++){let t=(e-2)*.62;n.box(`ice`,.52,.95,.22,J(t)*.98,.02,Y(t)*.92,0,t,0,.06)}n.add(new dd(.22,.9,4),`ice`,0,0,-1.1,-X/2);for(let e of[-1,1])n.add(new dd(.16,.8,4),`ice`,e*1.15,0,0,0,0,-e*X/2);r(`seg`),n.ball(`hot`,.6,0,0,.52,[1,1,.6]).tor(`brass`,.6,.09,0,0,.72);for(let e=0;e<4;e++)n.box(`dark`,.08,.9,.08,-.33+e*.22,0,.98);r(`weak`)}if(e===`crown`){n.box(`plated`,1.2,1.35,.22,0,0,0,0,0,0,.06).box(`brass`,1.3,.16,.28,0,.56,0).box(`brass`,1.3,.16,.28,0,-.56,0).cone(`brass`,.24,1,0,1.15,0,0,0,0,5).cone(`brass`,.14,.6,-.42,.95,0,0,0,.12,5).cone(`brass`,.14,.6,.42,.95,0,0,0,-.12,5).ball([`#d83a5a`,10,.6,.1,.6],.24,0,0,.16).tor(`brass`,.27,.05,0,0,.14),r(`plate`),n.add(new _d(1,40,24),`glow`,0,0,0),r(`core`);for(let e of[-1,1])n.add(new _d(1.08,30,14,0,ry,0,X/2),`crust`,0,0,0,e>0?0:X,0,0);r(`lid`)}if(/latch/.test(e)){n.box(`oakd`,2,.62,1,0,-.12,0,0,0,0,.06).box(`plum`,2.1,.14,1.1,0,.22,0,0,0,0,.04).box(`brass`,2.12,.05,1.12,0,.32,0);for(let e=0;e<6;e++)n.box(`oak`,.28,.22,.05,-.8+e*.32,-.02,.52).ball(`brass`,.025,-.8+e*.32,-.02,.56);for(let e=0;e<6;e++)n.box(`oak`,.28,.22,.05,-.8+e*.32,-.28,.52).ball(`brass`,.025,-.8+e*.32,-.28,.56);for(let e of[-1,1])n.lathe(`plated`,[[0,-.4],[.16,-.36],[.24,0],[.18,.34],[0,.4]],e*1.28,-.06,0).cyl(`hot`,.13,.16,.08,e*1.28,-.48,0).box(`plum`,.05,.7,.6,e*1.52,.16,0,0,0,e*-.35).bar(`brass`,.035,[e*.9,.3,-.3],[e*1.3,1.1,-.3]).ball(`lamp`,.08,e*1.3,1.12,-.3);n.cyl(`brass`,.16,.16,.16,0,-.5,.1,X/2),r(`ship`);for(let e=0;e<3;e++){let t=e/3*ry;n.bar(`steel`,.05,[0,0,0],[Y(t)*.42,-.34,J(t)*.42]).bar(`steel`,.05,[Y(t)*.42,-.34,J(t)*.42],[Y(t)*.22,-.72,J(t)*.22],6,.015)}n.ball(`brass`,.13,0,0,0),r(`claw`),n.box(`steel`,.78,.9,.1,0,0,0,0,0,0,.04).box(`brass`,.86,.1,.14,0,.42,0).box(`ice`,.6,.6,.08,0,-.04,.06),r(`plate`),n.cyl([`#bfeef0`,10,.7,.5],.95,.95,.05,0,0,0,X/2,0,0,30).tor(`brass`,.95,.05,0,0,0),r(`mirror`)}return t}function yy(e){let t=[],n=new py(.35),r=7,i=(e,t)=>(r=r*16807%0x7fffffff,e+(t-e)*(r/0x7fffffff)),a=(e,r,i,a,o,s=0,c=0)=>t.push({g:n.geo(),n:e,near:r,far:i,lo:a,hi:o,sink:s,big:c});if(e===`moss`){n.rock(`rock`,1,0,.3,0,[1.2,.8,1],2,3).rock(`moss`,.96,0,.46,0,[1.18,.72,.98],2,3),a(46,-2,-26,.3,2.2,.2),n.rock(`rock`,1,.8,.2,0,[.8,.7,.9],5,3).rock(`rock`,.6,-.6,.1,.3,1,8,2).rock(`moss`,.56,-.6,.2,.3,1,8,2),a(30,-1.6,-20,.3,1.4,.1),(e=>{n.bar(`bark`,.24,[0,-.2,0],[.2,2.2,0],9,.15).bar(`bark`,.15,[.2,2.2,0],[-.1,3.8,.1],8,.1),n.lathe(`ember`,[[0,.85],[.9,.72],[1.7,.28],[1.85,0],[1.2,.02],[.2,.12]],-.1,3.6,.1,.06,0,.08,22).lathe(`cream`,[[.2,-.05],[1.2,-.06],[1.78,-.01]],-.1,3.64,.1,.06,0,.08,22);for(let e=0;e<9;e++)n.ball(`cream`,.12+e%3*.06,-.1+Y(e*2.4)*(.5+.12*e),4.36-.055*e,.1+J(e*2.4)*(.5+.12*e),[1,.4,1])})(),a(17,-4,-30,.7,1.7,0,1);for(let e=0;e<9;e++){let t=e/9*ry;for(let e=0;e<3;e++)n.add(new cd(.12-e*.03,.02,.36),`leaves`,Y(t)*(.15+e*.28),.3+.16*e-.1*e*e,J(t)*(.15+e*.28),-.5+e*.5,-t+X/2,0)}a(80,.9,-12,.6,1.5);for(let e=0;e<14;e++)n.add(new dd(.03,.5,4),`grass`,J(e*3.7)*.3,.2,Y(e*2.9)*.3,Y(e*5)*.4,0,J(e*4)*.4);a(170,1.6,-9,.6,1.4)}if(e===`glass`){let e=[[`#9fe4dc`,10,1,.15],[`#c8ecf0`,10,1,.15]];for(let t=0;t<7;t++){let r=1+3.2*i(0,1);n.add(new ud(.04,.32+t%2*.1,r,5),e[t%2],i(-.8,.8),r*.38,i(-.6,.6),i(-.35,.35),i(0,3),i(-.45,.45))}a(30,-3,-28,.5,1.7,.1,1),n.rock(`rockd`,1,0,.2,0,[1.3,.7,1],4,3).rock(`sand`,.97,0,.28,0,[1.3,.6,1],4,3),a(40,-1.8,-26,.3,1.8,.2),n.cyl(`rockd`,.62,.54,5,0,2.2,0,0,0,0,14).box(`rockd`,1.6,.4,1.6,0,4.8,0).box(`rockd`,1.5,.4,1.5,0,-.1,0).tor(`rockd`,.6,.1,0,4.4,0,X/2),a(10,-7,-30,.8,1.5,.6,1);for(let t=0;t<5;t++)n.add(new hd(.2,0),e[t%2],i(-.5,.5),.08,i(-.4,.4),i(0,3),i(0,3),0,[1,1.7,.7]);a(80,1.4,-10,.4,1.4);for(let e=0;e<9;e++)n.add(new dd(.02,.7,4),[`#c8a860`,17,1,0],J(e*3.7)*.16,.3,Y(e*2.9)*.16,Y(e*5)*.45,0,J(e*4)*.45);a(60,1.2,-9,.6,1.4)}if(e===`isles`){n.bar(`bark`,.22,[0,-.2,0],[.3,1.8,0],9,.15).bar(`bark`,.13,[.3,1.8,0],[-.3,3.1,.2],8,.08).bar(`bark`,.1,[.3,1.8,0],[1.1,2.9,-.2],7,.06);for(let[e,t,r,i]of[[-.4,3.5,.1,1.05],[.5,3.8,0,.95],[1.2,3.2,-.2,.8],[-1,3,.3,.7]])n.bush(e>0?`leaves`:`leafb`,i,e,t,r,150,[1.1,.75,1],.3).bush(`leafg`,i*.72,e,t-.1,r,60,[1.1,.7,1],.4);a(26,-1.8,-12,.6,1.2,0,1),n.rock(`rock`,.8,0,.2,0,[1.2,.8,1],6,3).rock(`moss`,.77,0,.32,0,[1.18,.7,.98],6,3),a(34,-1.2,-10,.3,1.2,.1);for(let e=0;e<14;e++)n.add(new dd(.03,.5,4),`grass`,J(e*3.7)*.3,.2,Y(e*2.9)*.3,Y(e*5)*.4,0,J(e*4)*.4);for(let e=0;e<4;e++)n.ball(e%2?`cream`:`petal`,.05,J(e*5)*.25,.42+.05*e,Y(e*3)*.25);a(150,1.4,-8,.6,1.4),n.box(`oakd`,.14,1.1,.14,0,.5,0).box(`oakd`,1.9,.1,.06,.9,.85,0).box(`oakd`,1.9,.1,.06,.9,.45,0),a(18,-1.2,-1.6,.8,1)}if(e===`ice`){n.rock(`ice`,1,0,.4,0,[1.1,1,.9],3,1,0,1).rock(`snow`,.8,0,1,0,[1.1,.4,.9],3,2),a(40,-2.2,-26,.4,2,.3);for(let e=0;e<6;e++)n.add(new ud(.1,.5,2+3*i(0,1),5),`ice`,i(-1.3,1.3),1,i(-.8,.8),i(-.2,.2),i(0,3),i(-.25,.25));n.rock(`snow`,1.4,0,0,0,[1.3,.4,1],5,2),a(18,-5,-30,.8,2,.2,1),n.rock(`snow`,.8,0,.05,0,[1.4,.45,1],7,2),a(60,1.2,-14,.3,1.3,.1),n.box(`oakd`,4.4,1,1.5,0,.3,0,.06,0,.16).box(`oakd`,1.4,1,1.2,-.9,1.2,0,.06,0,.16).bar(`oakd`,.09,[.6,.6,0],[1.4,4.6,.2],6).rock(`snow`,1.2,.8,.7,.2,[1.6,.3,.8],3,2),a(3,-9,-17,1,1.4,.3,1)}if(e===`ember`){for(let e=0;e<9;e++){let t=1+3.4*i(0,1);n.add(new ud(.42,.44,t,6),`basalt`,(e%3-1)*.78+(e/3|0)%2*.39,t*.4,(e/3|0)*.7-.7)}a(26,-3,-28,.5,1.7,.2,1),n.rock(`basalt`,1,0,.2,0,[1.3,.8,1],4,3),a(44,-1.6,-24,.3,1.7,.2),n.rock(`crust`,.8,0,.05,0,[1.4,.5,1],7,2).rock(`glow`,.42,.3,.1,.3,[1.4,.5,1],2,1),a(30,.8,-16,.4,1.4,.1),n.bar(`bark`,.18,[0,-.2,0],[.2,2,0],7,.1).bar(`bark`,.1,[.2,2,0],[-.7,3.4,.2],6,.03).bar(`bark`,.09,[.2,2,0],[1,3.1,-.1],6,.02).bar(`bark`,.05,[-.2,2.6,.1],[-1.1,2.7,.3],5,.01),a(16,-2.4,-20,.7,1.5,0,1);for(let e=0;e<6;e++)n.add(new dd(.025,.6,4),[`#3a2a22`,17,1,0],J(e*3.7)*.2,.2,Y(e*2.9)*.2,Y(e*5)*.4,0,J(e*4)*.4);a(70,1.4,-8,.6,1.4)}return t}var by=[{k:`tuffet`,v:8516,f:16972,o:0,top:.817},{k:`hopkin`,v:9150,f:18244,o:374344,top:1.054},{k:`dewbell`,v:6408,f:12744,o:776608,top:1.355},{k:`moonmop`,v:5888,f:11728,o:1058128,top:.874},{k:`sandlit`,v:5604,f:11152,o:1316912,top:.957},{k:`rollo`,v:7026,f:13992,o:1563152,top:.606},{k:`prismule`,v:9974,f:19832,o:1871936,top:1.163},{k:`mirajay`,v:7668,f:15252,o:2310096,top:.729},{k:`puffle`,v:5668,f:11284,o:2646984,top:.999},{k:`dangle`,v:6124,f:12204,o:2896064,top:1.34},{k:`cloudgoat`,v:5672,f:11276,o:3165256,top:1.053},{k:`kitewing`,v:6216,f:12384,o:3414416,top:.565},{k:`skimmel`,v:5262,f:10460,o:3687632,top:.59},{k:`blubbin`,v:5872,f:11696,o:3918776,top:1.164},{k:`snowcap`,v:6078,f:12104,o:4176856,top:.984},{k:`aurorabbit`,v:6374,f:12692,o:4443976,top:.998},{k:`cindercat`,v:6200,f:12336,o:4724096,top:.93},{k:`kilnkin`,v:9714,f:19364,o:4996512,top:.585},{k:`emberoo`,v:7474,f:14864,o:5423544,top:1.256},{k:`phoenling`,v:6420,f:12772,o:5751896,top:.909},{k:`oma`,v:10454,f:20820,o:6033968,top:1.046},{k:`pip`,v:11972,f:23860,o:6493416,top:1.013},{k:`latch`,v:11308,f:22548,o:7019680,top:1.035},{k:`latchface`,v:9836,f:19596,o:7516824,top:1.013}];async function xy(){let e=await fetch(`./models/beasts.bin`);if(!e.ok)throw Error(`missing models/beasts.bin`);let t=await e.arrayBuffer(),n={};for(let e of by){let r=new Cp,i=e.v,a=e.o;r.setAttribute(`position`,new bc(new Float32Array(t,a,i*3),3)),a+=i*12,r.setAttribute(`normal`,new bc(new Int8Array(t,a,i*4),4,!0)),a+=i*4;let o=new Uint8Array(t,a,i*4),s=new Uint8Array(i*4);for(let e=0;e<i*4;e++)s[e]=o[e];r.setAttribute(`aC`,new bc(s,4,!0)),a+=i*4,r.setAttribute(`aA`,new bc(new Uint8Array(t,a,i*4),4,!0)),a+=i*4,r.setAttribute(`aP`,new bc(new Float32Array(t,a,i*2),2)),a+=i*8,r.setIndex(new bc(new Uint16Array(t,a,e.f*3),1)),n[e.k]={g:r,top:e.top}}return n}var Sy=`attribute vec4 aC,aA; attribute vec2 aP; attribute vec4 i0,i1,i2,i3; varying vec4 vC; varying vec3 vR; varying float vS,vL,vM; varying vec4 vI; uniform float uT;
mat2 r2(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
vec3 pose(vec3 p,bool dir){ float part=floor(aA.x*8.+.5); vec3 pv=dir?vec3(0.):vec3(0.,aP.x,aP.y); vec3 q=p-pv; float ph=i1.z,am=i1.w;
 if(part==1.||part==5.){ q.yz=r2(-(sin(ph*.5)*.04+i3.x))*q.yz; q.xz=r2(i3.y)*q.xz; } if(part==5.){ q.yz=r2(-i2.w*.8+sin(ph*.7+aP.x)*.05)*q.yz; }
 if(part==2.) q.yz=r2(sin(ph)*am)*q.yz; if(part==3.) q.yz=r2(-sin(ph)*am)*q.yz; if(part==4.){ q.xz=r2(sin(uT*5.+i0.x)*.28)*q.xz; }
 if(part==6.){ float s=sign(p.x+1e-4); q.xy=r2(s*(i3.z*sin(uT*13.+i0.x)+i2.w*.5))*q.xy; }
 q+=pv; if(!dir) { q.y*=1.-.30*i2.y; q.xz*=1.+.18*i2.y; } float cy=.34; if(i1.y!=0.){ if(!dir) q.y-=cy; q.yz=r2(-i1.y)*q.yz; if(!dir) q.y+=cy; } q.xz=r2(-i1.x)*q.xz; q.xy=r2(i3.w)*q.xy; return q; }`;function Cy(e,t,n){e.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
`+Sy).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=pose(normalize(normal.xyz),true);`).replace(`#include <begin_vertex>`,`float fur=aA.y*.1; vS=i2.z; vL=fur; vM=floor(aA.z*4.+.5); vC=vec4(aC.rgb*aC.rgb,aC.a); vR=position; vI=vec4(i2.x,i0.w,i3.x,0.); vec3 transformed=position; ${t?`transformed+=normalize(normal.xyz)*fur*vS*1.05; transformed.y-=fur*vS*vS*.45; transformed.xz+=fur*vS*.25*vec2(sin(position.y*19.),cos(position.x*17.+position.y*7.)); if(vS>0.&&fur<.004) transformed=vec3(0.);`:``} transformed=pose(transformed,false)*i0.w+i0.xyz;`),e.isMeshDepthMaterial||(r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vC; varying vec3 vR; varying float vS,vL,vM; varying vec4 vI; uniform float uD,uSee; float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }`).replace(`#include <map_fragment>`,`float isF=step(.004,vL); vec3 base=vC.rgb; float tip=1.; if(isF>.5){ vec3 q=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*(vR+.012*sin(vR.zxy*41.+vR.yzx*23.))*uD; vec3 id=floor(q); float h=h3(id); vec3 f=fract(q)-.5-.42*(vec3(h,h3(id+7.),h3(id+13.))-.5); float d=length(f); float L=.55+.45*h3(id+3.); if(vS>0.){ float t=vS/L; if(t>1.) discard; float w=mix(.66,.14,t); float a=1.-smoothstep(w-.10,w+.02,d); if(a<.35) discard; diffuseColor.a*=a; } tip=mix(.40,1.14,vS)*mix(.86,1.12,h); base*=mix(vec3(1.),vec3(1.05,1.,.94),h); } diffuseColor.rgb=base*tip;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=isF>.5?1.:clamp(vC.a,.04,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vM==1.?1.:0.;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vec3(1.,.93,.80)*vI.x*.9+(vM==2.?vC.rgb*2.2:vec3(0.)); if(isF>.5){ float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.); totalEmissiveRadiance+=base*fr*uSee*.55*(.3+vS); }`))},e.customProgramCacheKey=()=>`fur`+t+e.type}var wy=class{constructor(e,t,n,r,i,a=14,o=!0){let s=e[t].g,c=new Cp;for(let e in s.attributes)c.setAttribute(e,s.attributes[e]);c.setIndex(s.index),this.S=r+1,this.cap=a*this.S,this.a=[`i0`,`i1`,`i2`,`i3`].map(e=>{let t=new gu(new Float32Array(this.cap*4),4);return t.setUsage(hi),c.setAttribute(e,t),t}),c.instanceCount=0;let l=new tf({roughness:1,metalness:1});if(l.alphaToCoverage=!!i.msaa,Cy(l,!0,i),this.mesh=new pu(c,l),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=o,this.g=c,o){let e=new Cp;for(let t in s.attributes)e.setAttribute(t,s.attributes[t]);e.setIndex(s.index),this.b=[`i0`,`i1`,`i2`,`i3`].map(t=>{let n=new gu(new Float32Array(a*4),4);return n.setUsage(hi),e.setAttribute(t,n),n}),e.instanceCount=0;let t=new nf({depthPacking:ci});Cy(t,!1,i);let r=new Sl({colorWrite:!1,depthWrite:!1});this.sh=new pu(e,r),this.sh.castShadow=!0,this.sh.customDepthMaterial=t,this.sh.frustumCulled=!1,Cy(r,!1,i),this.gs=e,n.add(this.sh)}n.add(this.mesh),this.max=a,this.n=0,this.top=e[t].top}begin(){this.n=0}put(e,t,n,r,i){if(this.n>=this.max)return;let a=this.S,o=[e,t,n,r,i.yaw||0,i.roll||0,i.ph||0,i.amp||0,i.flash||0,i.sq||0,0,i.ears||0,i.nod||0,i.look||0,i.flap||0,i.tilt||0];if(this.b)for(let e=0;e<4;e++)this.b[e].array.set(o.slice(e*4,e*4+4),this.n*4);for(let e=0;e<a;e++){o[10]=e/(a-1||1);let t=(this.n*a+e)*4;for(let e=0;e<4;e++){let n=this.a[e].array;for(let r=0;r<4;r++)n[t+r]=o[e*4+r]}}this.n++}end(){let e=this.n*this.S;this.g.instanceCount=e,this.mesh.visible=e>0;for(let t of this.a)t.clearUpdateRanges(),t.addUpdateRange(0,e*4),t.needsUpdate=!0;if(this.sh){this.gs.instanceCount=this.n,this.sh.visible=e>0;for(let e of this.b)e.needsUpdate=!0}}},{sin:Z,cos:Ty,PI:Ey,min:e2,max:t2,abs:n2,floor:r2,sqrt:i2,hypot:a2,sign:o2,random:s2,pow:c2}=Math,l2=Ey*2,u2=(e,t,n)=>e<t?t:e>n?n:e,d2=(e,t,n)=>(n=u2((n-e)/(t-e),0,1))*n*(3-2*n),f2=(e,t,n)=>e+(t-e)*n,p2=new Ea,m2=new W,h2=new ia,g2=new W,_2=new lo,v2=(e,t,n,r=0,i=0,a=0,o=1,s=o,c=o)=>p2.compose(m2.set(e,t,n),h2.setFromEuler(_2.set(r,i,a)),g2.set(o,s,c)),y2=(e,t)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},b2=(e,t)=>{let n=r2(e),r=r2(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),f2(f2(y2(n,r),y2(n+1,r),i),f2(y2(n,r+1),y2(n+1,r+1),i),a)*2-1},x2=(e,t)=>b2(e,t)*.55+b2(e*2.1+5,t*2.1)*.28+b2(e*4.3,t*4.3+9)*.14,S2=1.6,C2={moss:[8,7,15,.55],glass:[9,7,10,.3],isles:[8,7,8,.55],ice:[11,12,12,.45],ember:[13,13,14,.42],new:[8,7,8,.55]},w2={moss:[1,1,1],glass:[1,.96,.9],isles:[1.05,1.12,.9],ice:[1,1,1],ember:[.95,.9,.9],new:[1,1.18,.82]},T2=class{constructor(e){this.v=e,this.G=new rs,e.stage.scene.add(this.G),this.z=null,this.U={uFront:{value:-99},uT:{value:0},uL:{value:new xa},uTint:{value:new W(1,1,1)},tC:{value:e.S[0]},tN:{value:e.S[1]}},this.gm=this.groundMat(),this.kits={}}groundMat(){let e=this.U,t=new tf({roughness:1,metalness:0,side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW,vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position; vWN=normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${my} uniform vec4 uL; uniform vec3 uTint; uniform float uFront,uT; varying vec3 vW,vWN; vec4 gN; vec2 gU; float gA; ${cv} vec4 lay(sampler2DArray t,vec2 u,float l){ return texture(t,vec3(u,l)); }`).replace(`#include <map_fragment>`,`vec3 wn=normalize(vWN); float n1=fbm3(vW.xz*.23+3.),n2=fbm3(vW.xz*.9+11.); float up=abs(wn.y); float side=smoothstep(.80,.55,up+(n2-.5)*.25); float k=uL.w; vec2 a=vW.xz*k,b=abs(wn.x)>abs(wn.z)?vW.zy*k:vW.xy*k; float alt=smoothstep(.60,.74,n1+(n2-.5)*.3)*(1.-side);
      vec3 c1=mix(lay(tC,a,uL.x).rgb,lay(tC,a.yx*.31+.4,uL.x).rgb,.42)*uTint,c2=lay(tC,b*.8,uL.y).rgb,c3=lay(tC,a*.8+.3,uL.z).rgb; vec3 col=mix(mix(c1,c3,alt*.75),c2,side); vec4 g1=lay(tN,a,uL.x),g2=lay(tN,b*.8,uL.y),g3=lay(tN,a*.8+.3,uL.z); gN=mix(mix(g1,g3,alt*.75),g2,side); col*=.72+.55*n1; gA=side; float ch=smoothstep(uFront+3.5+4.*(n2-.5),uFront-.5,vW.x); col=mix(col,col*.10,ch); diffuseColor.rgb=col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(gN.b,.05,1.);`).replace(`#include <normal_fragment_maps>`,`vec2 nn=(gN.rg*2.-1.)*1.15; vec3 tw=gA<.5?normalize(vec3(nn.x,0.,-nn.y)*.9+wn):normalize((abs(wn.x)>abs(wn.z)?vec3(0.,nn.y,nn.x):vec3(nn.x,nn.y,0.))*.9+wn); normal=normalize((viewMatrix*vec4(tw*(gl_FrontFacing?1.:1.),0.)).xyz);`).replace(`#include <emissivemap_fragment>`,`float cr=smoothstep(.13,.02,abs(vn(vW.xz*1.3+n2*2.)-.5))*ch; totalEmissiveRadiance+=vec3(3.2,.62,.06)*cr*(.6+.4*sin(uT*3.+vW.x))+vec3(1.4,.22,.02)*ch*pow(n2,2.);`)},t}clear(){this.G.traverse(e=>{e.geometry&&!e.userData.keep&&e.geometry.dispose()}),this.G.clear(),this.many=null,this.z=null}kit(e){return this.kits[e]||=function(e){let t={},n=new py(.6),r=e=>{t[e]=n.geo()};if(e===`ice`){n.cyl(`snow`,.5,.3,.5,0,.2,0,0,0,0,12).cone(`ice`,.42,1.1,0,.85,0,0,0,0,6).ball(`eye`,.13,0,.75,.34);for(let e=0;e<5;e++)n.cone(`ice`,.14,.7,Y(e*1.26)*.42,.4,J(e*1.26)*.42,J(e*1.26)*.6,0,-Y(e*1.26)*.6,5)}else if(e===`glass`)n.cyl(`brass`,.5,.36,.3,0,.15,0).lathe([`#bdeee8`,10,.8,.2],[[.3,0],[.46,.3],[.34,.8],[.12,1.05],[0,1.08]],0,.28,0).tor(`brass`,.44,.04,0,.6,0,X/2).ball(`hot`,.18,0,.62,0).cyl(`dark`,.1,.14,.2,0,1.4,0);else if(e===`ember`)n.rock(`basalt`,.6,0,.3,0,[1,.8,1],4,2).lathe(`basalt`,[[.5,0],[.36,.5],[.3,.8],[.18,.8],[.14,.4]],0,.4,0,0,0,0,12).cyl(`hot`,.2,.2,.05,0,1.05,0).ball(`eye`,.1,-.18,.75,.32).ball(`eye`,.1,.18,.75,.32);else{n.lathe(`bulb`,[[0,0],[.3,.06],[.46,.36],[.36,.72],[.2,.84]],0,.28,0).tor(`ember`,.22,.06,0,1.12,0,X/2).ball(`eye`,.09,-.17,.72,.38).ball(`eye`,.09,.17,.72,.38);for(let e=0;e<7;e++){let t=e/7*ry;n.add(new _d(.4,10,6),`leaves`,Y(t)*.52,.22,J(t)*.52,0,-t,.5,[1,.14,.42])}}if(r(`snap`),e===`glass`)n.add(new _d(1,9,6,0,ry,0,X*.55),`glassy`,0,.1,0);else if(e===`ice`)n.rock(`snow`,1,0,.35,0,[1.05,.85,1],3,3).rock(`snow`,.5,.8,.1,.3,1,5,2).rock(`snow`,.4,-.8,.05,.3,1,8,2);else if(e===`ember`){n.rock(`crust`,1,0,.4,0,[1,.9,1],9,3);for(let e=0;e<9;e++)n.rock(`glow`,.16,Y(e*2.4)*.85,.35+.5*J(e*1.7),J(e*2.4)*.8,1,e,1)}else{for(let e=0;e<12;e++){let t=e/12*ry;n.bar(`bark`,.07,[Y(t)*.95,-.1,J(t)*.95],[Y(t)*.62,1.2,J(t)*.62],6,.05)}n.tor(`rope`,.9,.06,0,.4,0,X/2).tor(`rope`,.75,.06,0,.85,0,X/2).lathe(`leaves`,[[.9,0],[.6,.3],[0,.55]],0,1.05,0,0,0,0,12)}r(`dome`),n.lathe(e===`glass`?`sand`:`snow`,[[.9,-.1],[.62,.12],[.34,.26],[0,.3]],0,0,0,0,0,0,16),r(`mound`),n.lathe({ice:`ice`,ember:`crust`,glass:`sand`}[e]||`moss`,[[1.1,-.2],[.9,.18],[.66,.34],[.5,.3],[.44,-.1]],0,0,0,0,0,0,18),r(`vent`),n.bar(`oakd`,.08,[0,.25,0],[0,2.5,0],6).box(`cream`,.62,1.9,.03,.26,1.45,0).box(`oak`,.06,2,.06,.58,1.45,0);for(let e=0;e<5;e++)n.box(`oak`,.7,.05,.05,.26,.6+e*.45,.03);r(`blade`),n.cyl(`brass`,.24,.28,.3,0,0,0,X/2).ball(`ember`,.2,0,0,.2),r(`hub`),n.bar(`oakd`,.12,[0,0,0],[0,-9,0],7,.1).box(`oakd`,.5,.3,.5,0,0,0),r(`post`),n.tor(`brass`,2,.1,0,0,0,X/2).tor(`oakd`,2,.06,0,.16,0,X/2);for(let e=0;e<12;e++){let t=e/12*ry;n.ball(e%2?`green`:`lamp`,.08,Y(t)*2,.1,J(t)*2)}for(let e of[-1,1])n.bar(`rope`,.03,[e*2,0,0],[e*.9,7,0],5);return r(`gate`),t}(e)}build(e,t){this.clear(),this.z=e,this.res=t;let n=this.v,r=t?t.w:44,i=this.U,a=C2[e];i.uL.value.set(...a),i.uTint.value.set(...w2[e]),i.uFront.value=-99;let o=t?e=>t.floorAt(e):e=>1.6+.5*Z(e*.19)+.22*Z(e*.5+1),s=t?e=>t.solid(e):()=>!0,c=t?t.L.segs:[[-30,74,2,.6]],l=r+34;this.fl=o,this.solid=s;let u=t?.L.void,d;if(e===`isles`){d=(e,t)=>{let n=t2(0,n2(t)-1.4);return o(e)+x2(e*.3,t*.3)*.7*d2(0,4,n)};for(let e of c)this.island(e,d);for(let e of t.L.roof||[])this.island([e[0]-1.2,e[1]+1.2,e[2]+2.6,.4],(t,n)=>e[2]+2.5+x2(t*.3,n*.3)*.6,2.6);let e=new py(.35),n=[];e.rock(`rock`,1,0,-.5,0,[1,1.2,1],3,3).rock(`moss`,1.02,0,.12,0,[1.02,.42,1.02],3,3).bush(`leaves`,.36,.2,.75,0,40,[1,.9,1],.5).bush(`leafg`,.3,-.3,.66,.2,34,[1,.9,1],.5);for(let e=0;e<34;e++)n.push([f2(-30,l,y2(e,1)),.5+10*y2(e,2),-13-34*y2(e,3),y2(e,4)*6,.9+2.6*y2(e,5)]);this.scatter(e.geo(),n,!1)}else{d=(t,n)=>{let r=t2(0,n2(n)-1.5),i=t+(u==null?0:x2(n*.22,t*.02)*2.2*d2(0,5,r)),a=o(i),c=s(i);if(u!=null&&n<-9){let e=b2(t*.11+3,n*.13);a=f2(a,+(e>-.25)?1.5+.5*e:u-.8,d2(-9,-14,n))}else c||(a=u-.8);return(c||n<-9)&&(a+=(x2(t*.13,n*.13)*1.9+x2(t*.4,n*.4)*.5)*d2(0,e===`ice`?26:13,r)*(n>0?.3:1)+(n<0?.035*r:-.16*r)),a};let t=[7,5,3.6,2.6,1.8,1.2,.6,0,-.6,-1.2,-2,-2.8,-3.7,-4.7,-5.8,-7,-8.4,-10,-12,-14.4,-17.4,-21,-26,-32,-40,-52,-70],r=Math.round((l- -30)/.5)+1,i=t.length,a=new Float32Array(r*i*3),c=[];for(let e=0;e<i;e++)for(let n=0;n<r;n++){let o=-30+n*.5,s=(e*r+n)*3;if(a[s]=o,a[s+1]=d(o,t[e]),a[s+2]=t[e],n<r-1&&e<i-1){let t=e*r+n;c.push(t,t+1,t+r,t+1,t+r+1,t+r)}}let f=new ul;f.setAttribute(`position`,new bc(a,3)),f.setIndex(c),f.computeVertexNormals();let p=f.attributes.normal;for(let e=0;e<p.count;e++)p.getY(e)<0&&p.setXYZ(e,-p.getX(e),-p.getY(e),-p.getZ(e));let m=new pu(f,this.gm);m.receiveShadow=n.hi,this.G.add(m),(u!=null||e===`moss`)&&this.liquid(e,e===`moss`?.25:u,-30,l)}let f=11,p=()=>(f=f*16807%0x7fffffff)/0x7fffffff,m=yy(e===`new`?`isles`:e),h=!n.hi,g=e===`isles`,_=(l- -30)/60*(h?.45:.75);e===`new`&&m.push(...yy(`moss`).slice(3));for(let t of m){let n=[],r=Math.round(t.n*_*(e===`new`&&t.n>60?2:1));for(let e=0;e<r;e++){let e=f2(-30,l,p()),r=t.near+(t.far-t.near)*c2(p(),1.7);if(g){let t=c[r2(p()*c.length)];e=f2(t2(-24,t[0])+1,e2(l,t[1])-1,p()),r=t2(r,-4.6)}else if(!s(e)&&r>-9)continue;if(u!=null&&!g&&r<-9&&b2(e*.11+3,r*.13)<0)continue;let i=d(e,r);i<(u??0)+.2||n.push([e,i-t.sink,r,p()*l2,f2(t.lo,t.hi,c2(p(),1.5))*(r<-14?1.5:1)])}this.scatter(t.g,n,t.near<0)}t&&this.features(e,t)}scatter(e,t,n){let r=this.v,i={};for(let e of t)(i[r2(e[0]/40)]||=[]).push(e);for(let t in i){let a=i[t],o=new wu(e,r.mat2,a.length);a.forEach((e,t)=>o.setMatrixAt(t,v2(e[0],e[1],e[2],0,e[3],0,e[4]))),o.castShadow=n&&r.hi,o.receiveShadow=r.hi,o.computeBoundingSphere(),this.G.add(o)}}island(e,t,n){let[r,i]=e,a=t2(8,Math.round((i-r)/.6)),o=[],s=[],c=r*.7;for(let e=0;e<=a;e++){let l=e/a,u=f2(r,i,l),d=i2(t2(0,1-c2(n2(2*l-1),3.2))),f=5.4*d+.02,p=(n||2.6+e2(5,(i-r)*.22))*c2(1-c2(n2(2*l-1),2.4),.6);for(let e=0;e<=30;e++){let r=e/30*2,i,a;if(r<=1){let e=1-2*r;a=-2.4+f*o2(e)*c2(n2(e),.85),i=t(u,a)-.25*c2(n2(e),8)*d}else{let e=-1+2*(r-1);a=-2.4+f*o2(e)*c2(n2(e),.9);let o=i2(t2(0,1-e*e));i=t(u,a)-.3-p*o*(.72+.55*b2(u*.55+c,a*.55)+.25*b2(u*1.6,a*1.6+c)),n&&(i=t2(i,t(u,0)-n-.1+.25*b2(u,a)))}o.push(u+.25*b2(a*.7,i*.7),i,a)}if(e<a)for(let t=0;t<30;t++){let n=e*31+t;s.push(n,n+1,n+30+1,n+1,n+30+2,n+30+1)}}let l=new ul;l.setAttribute(`position`,new Cc(o,3)),l.setIndex(s),l.computeVertexNormals();let u=new pu(l,this.gm),d=l.attributes.normal;if(d.getY((a>>1)*31+7)<0)for(let e=0;e<d.array.length;e++)d.array[e]*=-1;u.castShadow=u.receiveShadow=this.v.hi,this.G.add(u)}liquid(e,t,n,r){let i=new gd(r-n,80);i.rotateX(-Ey/2),i.translate((n+r)/2,t,-32);let a=e===`ember`,o=this.U,s=new tf({color:a?1574916:e===`moss`?793108:664115,roughness:a?.7:.05,metalness:0});s.onBeforeCompile=e=>{e.uniforms.uT=o.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform float uT; ${cv}`).replace(`#include <normal_fragment_maps>`,`vec2 w=vec2(fbm3(vW.xz*1.6+uT*.35)-.5,fbm3(vW.zx*1.7-uT*.3)-.5)*${a?`.5`:`.10`}; normal=normalize((viewMatrix*vec4(normalize(vec3(w.x,1.,w.y)),0.)).xyz);`).replace(`#include <emissivemap_fragment>`,a?`float f=fbm5(vW.xz*.45+vec2(uT*.06,uT*.03)+fbm3(vW.xz*.8-uT*.04)*1.2); totalEmissiveRadiance+=mix(vec3(.9,.09,.008),vec3(5.,1.7,.28),smoothstep(.45,.72,f))*(.35+1.1*smoothstep(.36,.62,f));`:`float f=fbm5(vW.xz*.5+uT*.03); totalEmissiveRadiance+=vec3(.55,.65,.7)*smoothstep(.62,.70,f)*.12;`)};let c=new pu(i,s);c.receiveShadow=this.v.hi&&!a,this.G.add(c)}features(e,t){let n=this.kit(e),r=this.v,i=this.G,a=(e,t,a=r.mat,o=!0)=>{let s=new gy(n[e],a,t,i,o&&r.hi);return s.m.userData.keep=!1,s},o=new py(.5);o.bar(`bark`,.17,[0,-4.9,-.9],[.1,.3,-.9],8,.1).bar(`bark`,.09,[.05,-.6,-.9],[0,0,0],7,.06).bush(`leaves`,.8,.2,.8,-.9,130,[1.3,.7,1],.32).bush(`leafb`,.6,-.7,.5,-1.1,90,[1.3,.7,1],.36),this.many={snap:a(`snap`,14),dome:a(`dome`,8,e===`glass`?r.matG:r.mat2,e!==`glass`),mound:a(`mound`,8),vent:a(`vent`,10),blade:a(`blade`,40,r.mat2),hub:a(`hub`,10),post:a(`post`,10),perch:new gy(o.geo(),r.mat2,6,i,r.hi)},this.gate=new rs;let s=r.mesh(n.gate);this.gate.add(s),this.gate.position.set(t.ring,9.4,0),i.add(this.gate)}beast(e,t,n,r,i,o={}){let s=a[e.sp];this.v.herd(e.sp).put(t,n,r,S2*s.s*i,o)}drawWho(e,t,n){let r=this.v,i=r.t,o=e.res,s=this.many,c=r.vh*r.a/2+2,l=r.gl,u=null,d=null;o.seat&&(u=o.seat,d=e.players[0]);for(let t of e.players)t.riders[0]&&(u=t.riders[0],d=t);for(let f of o.who){if(f.st===`home`||f.st===`taken`)continue;let p=n2(f.x-n)<c,m=a[f.sp],h=f.face||1,g=n2(f.vx||0),_=r.beasts[f.sp].top*S2*m.s;if(f.st===`seat`){let t=e.players[0],n=r.F.scale;if(t.inv>0&&t.inv<9&&Math.floor(i*14)%2==0)continue;r.herd(f.sp).put(t.x+.5*n,t.y-.2*n+Z(i*2.1)*.04,-.26,.62*n*m.s*e2(1,1/r.beasts[f.sp].top),{yaw:.3+Z(i)*.3,ph:i*3,look:Z(i*.8)*.4,ears:.1});continue}if(f.st===`cradle`){let n=e.players.find(e=>e.riders.includes(f)),a=n&&n.riders.length>1,o=n?u2(n.vx*.035,-.35,.35)*e2(1,n.L*.4):0;r.herd(f.sp).put(f.x-o,f.y+.02,.12,S2*m.s*(a?.62:.74)*r.F.scale*(f.sp===`dewbell`||f.sp===`emberoo`||f.sp===`prismule`?.82:1),{yaw:a?f.face>0?.5:-.5:.35*Z(i*.8),ph:i*4,sq:n2(Z(i*5))*.12,ears:.12,flap:.4,look:a?h*.3:0}),a&&s2()<t*3&&r.hearts(f.x,f.y+1,1);continue}if(!p){f.st===`free`&&f.call&&this.pointer(f,d,n,c-2.6,i);continue}if(f.st===`hook`){this.beast(f,f.x,f.y,.1,.9,{yaw:Z(i*3)*.5,ph:i*12,amp:.7,flap:.6,ears:.5});continue}if(f.st===`fall`){this.beast(f,f.x,f.y,.1,.95,{yaw:.4*Z(i*2),ph:i*5,amp:.5,flap:.8,tilt:Z(f.t*2.6)*.2,ears:.5}),r.small.chute.put(v2(f.x+Z(f.t*2.6)*-.2,f.y+_+.55,.1,0,0,Z(f.t*2.6)*.2,1.5));continue}let v=+!!this.can(f,o),y={yaw:h*(f.call?.55:1),ph:f.walk*5+f.id,amp:u2(g*.22,0,.7),sq:f.sq*.7,look:Z(i*.7+f.id)*.25,ears:f.call?.1*n2(Z(i*6)):u2(g*.06,0,.5),flap:0},b=f.y,x=f.x,S=1;switch(f.call&&(b+=n2(Z(i*5+f.id))*.16,y.flap=.5,y.nod=-.15),f.hid&&f.move===`dome`?`shell`:f.move){case`shell`:S=.72,y.yaw=Z(i*.8+f.id)*.6,y.look=Z(i*1.3)*.4,s.dome.put(v2(x,b-.05,0,0,f.id,0,1.25+.06*f.flash*Z(i*80)),f.flash*.6),this.z!==`glass`&&this.z!==`moss`?S=0:b+=.05,Z(i*1.5+f.id)>.93&&l.put(x,b+2.2,.22,2,1,.85,.4,1);break;case`hop`:f.up<1&&(y.ears=.5,y.amp=.7,y.ph=1.6,y.nod=-.1);break;case`leap`:f.up<1&&(y.amp=.8,y.ph=1.6,y.tilt=h*(.4-.8*f.up));break;case`burrow`:s.mound.put(v2(x,this.fl(x)-.05,0,0,f.id,0,1.15+(f.peek===.3?.1*Z(i*24):0))),f.hid?(f.peek&&l.put(x,b+1,.2,2,1,.85,.4,.9),S=0):b-=.32;break;case`roll`:if(!(f.dz>0)&&!f.call)y.roll=n2(f.ang)%l2,y.yaw=f.dir*1.45,y.ears=0;else if(f.dz>0){y.tilt=Z(i*9)*.12,y.look=Z(i*7)*.6;for(let e=0;e<3;e++)r.sparks.add(0,x+Ty(i*5+e*2.1)*.5,b+1.25+Z(i*5+e*2.1)*.12,.5,0,0,.07,.04,2.4,2,.8)}break;case`glint`:f.see<.97&&(S=+(f.see>.25),s2()<t*24&&r.sparks.add(0,x+(s2()-.5)*1.2,b+s2()*.9,.3,0,.3,.06,.4,2,2.4,2.4),f.see<.8&&f.see>.25&&r2(i*20)%2&&(S=0));break;case`float`:y.flap=.5,y.yaw=.5*Z(i*.6+f.id),y.sq=.1*Z(i*2.2+f.id);break;case`glide`:y.flap=.22,y.tilt=-u2(f.vx*.06,-.5,.5),y.yaw=u2(f.vx*.3,-1,1),S=1.05;break;case`swing`:y.tilt=f.ang,y.yaw=.3*Z(i),s.perch.put(v2(f.home,f.py,-.05,0,0,0,1)),r.col(f.home,f.py,x-Z(f.ang)*_*.92,b+_*.92*Ty(f.ang),.05,9,1,.16,.2,.08);break;case`slide`:y.tilt=0,y.nod=-.1,y.flap=.1,g>1&&s2()<t*14&&r.smoke(x-f.dir*.5,b+.1,1,.2,.8,.85,.95,.4,.5,.5,0);break;case`hole`:{let e=o.L.void;y.yaw=.4*Z(i*.7+f.id),f.hid&&f.y<e-1&&(S=0),s2()<t*5&&r.sparks.add(2,x,e+.05,0,0,0,.3,1,.5,.8,1,.5,{grow:1.4,width:.08});break}case`dark`:case`shy`:f.run>0&&(y.amp=.9,y.ph=i*22,y.ears=.5)}S>0&&this.beast(f,x,b,0,S,{...y,flash:f.flash*.5}),f.call&&S>0?(this.pointer(f,d,n,c-2.6,i,_),s2()<t*2.2&&r.poses.push({k:1,x:x+.5*h,y:b+_,vx:.3*h,vy:1,t:1,s:.2,c:[.65,1,.6]})):v&&!u&&n2(e.near(x).x-x)<1.6&&S>0&&this.v.col(x-.8,this.floorY(f)+.06,x+.8,this.floorY(f)+.06,.16,1,.6,.6,1.4,.6,0,.3)}}floorY(e){return t2(this.fl(e.x),e.y-.1)}can(e,t){return t.can(e)}pointer(e,t,n,r,i,a){let o=this.v;if(!t||o.opt.marks===0)return;let s=u2(e.x,n-r,n+r),c=s!==e.x,l=t.x,u=t.y-(t.L||0)-.5,d=c?u2(e.y+3,3,10):e.y+(a||1)+.3,f=l,p=u;for(let e=1;e<=9;e++){let t=e/9,n=f2(l,s,t),r=f2(u,d,t)+Z(t*Ey)*e2(1.6,n2(s-l)*.16)+.08*Z(i*4+e);o.col(f,p,n,r,.055,5,.8,.55,1.5,.5,0,.25),f=n,p=r}c?(o.gl.put(s,d,.42+.05*Z(i*6),3,.55,1,.5,1,e.x>n?Ey/2:-Ey/2),o.gl.put(s-o2(e.x-n)*.95,d,.26,0,1,.45,.55,1)):o.gl.put(s,d+.35+.1*Z(i*6),.26,0,1,.45,.55,1,0)}draw(e,t,n,r){let i=this.v,a=i.t,o=i.gl;if(this.U.uT.value=a,!this.z)return;if(!e||!e.res){this.ending(r,t);return}let s=e.res,c=this.many;if(!c)return;this.U.uFront.value=s.front;for(let e in c)c[e].begin();this.drawWho(e,t,n);let l=i.vh*i.a/2+3;for(let e of s.feats){if(n2(e.x-n)>l+3)continue;let r=e.k===`mill`?e.y:s.floorAt(e.x);if(e.k===`snap`&&e.on&&(c.snap.put(v2(e.x+e.flash*.06*Z(a*80),r-.05,0,0,Z(a*.8+e.i)*.3,Z(a*1.4+e.i)*.06,1.2*(1+.1*e.open),1.2*(1-.16*e.open),1.2*(1+.1*e.open)),e.flash,e.open),e.open>0&&i.halo(e.x,r+1.3,.5+e.open*.6,1.6*e.open,.5*e.open,.2*e.open,.4)),e.k===`vent`&&(c.vent.put(v2(e.x,r-.05,0,0,e.i,0,1.1)),s2()<t*5&&i.smoke(e.x,r+.4,1,.25,...i.dustC,.3,.4,1.2,0)),e.k===`mill`){c.post.put(v2(e.x,e.y,-.7)),c.hub.put(v2(e.x,e.y,.1,0,0,e.ang,1.1));for(let t=0;t<4;t++)c.blade.put(v2(e.x,e.y,0,0,0,e.ang+t*Ey/2-Ey/2))}}for(let e of s.falls){let t=t2(s.floorAt(e.x),0);i.col(e.x-.9,t+.08,e.x+.9,t+.08,.3,1,1,1.8,.5,.2,0,.3),o.put(e.x,t+1.4,.3,2,1,.6,.2,.5+.5*Z(a*20)),i.col(e.x,t,e.x,16,.06,5,.5,1.6,.5,.2)}{let e=this.gate;if(e.rotation.y=a*.3,e.position.y=9.4+Z(a)*.15,n2(s.ring-n)<l+4&&(i.col(s.ring,s.floorAt(s.ring),s.ring,9.2,2,1,.35+.3*u2(s.ringT,0,1),.5,1.4,.5),s.ringT>0)){let e=s.saved<s.total?2.2:.8,t=s.ringT/e;for(let e=0;e<14;e++)e/14<t&&i.sparks.add(0,s.ring+Ty(e/14*l2)*1.7,8+Z(e/14*l2)*.5,.8,0,0,.16,.03,.8,2.4,.7)}}if(s.front>n-l-4){let e=s.front;i.col(e-9,-3,e-9,17,10.5,7,1.15,1,1,1,0,.85),s2()<t*60&&i.sparks.add(0,e+s2()*2,s2()*13,.5,3+s2()*5,s2()*2-.5,.08,1.4,3.4,1.1,.2,1,{drag:.3})}if(s.latch){let e=s.latch,t=i.ships[2],n=i.F.scale;i.latchOn=!0,t.g.visible=!0,t.bask.visible=!1,t.g.position.set(e.x,e.y,-.3),t.g.scale.setScalar(n*.9),t.tilt.rotation.set(.12,u2((e.vx||0)*.05,-.4,.4),0),i.herd(`latch`).put(e.x,e.y-.14,-.28,+n,{yaw:u2((e.vx||0)*.15,-.9,.9),ph:a*3,flash:e.flash});let r=e.y-.6-e.L;i.col(e.x,e.y-.4,e.x,r,.07,9,1,.22+e.flash,.2,.18),i.herdClaw(e.x,r),e.st===`warn`&&(i.col(e.x,s.floorAt(e.x),e.x,e.y-.6,.8,1,.9,1.2,1,1.5),o.put(e.x,e.y-1.6,.32,2,1,.8,.3,.5+.5*Z(a*20)))}for(let e in c)c[e].end()}ending(e,t){let n=this.v,r=n.t,i=e.end;if(i===void 0)return;let o=this.fl;[[`tuffet`,-7.6],[`hopkin`,-6],[`prismule`,-9.6],[`cloudgoat`,7.4],[`puffle`,5.6],[`skimmel`,-4.4],[`emberoo`,9.4],[`kilnkin`,4.2],[`aurorabbit`,8.4],[`cindercat`,-8.6],[`rollo`,6.6],[`dewbell`,-11]].forEach(([e,t],i)=>{for(let s of[-1,1]){let c=20+t+s*.62+Z(r*.3+i)*.3,l=-2.2-i%3*1.6;n.herd(e).put(c,o(c)+(e===`puffle`?1.6+.3*Z(r+s):n2(Z(r*2.2+i*1.3+s))*.14),l,S2*a[e].s*.92,{yaw:u2(-t*.07,-.7,.7)+s*.25,ph:r*3+s,look:Z(r*.6+i)*.3,flap:.3,ears:.05})}});let s=u2((i-.4)/5.5,0,1),c=i*8;for(let[e,t]of[[`pip`,-1],[`latchface`,1]]){let i=20+t*f2(3.6,.62,s*s*(3-2*s)),a=s>0&&s<1;n.herd(e).put(i,o(i)+.2+(a?n2(Z(c+t))*.12:n2(Z(r*3+t))*.03),.2,1.55,{yaw:a?+-t:-t*.55,ph:a?c*1.4:r*2,amp:a?.6:0,look:-t*.2,ears:.05})}s>=1&&s2()<t*2.5&&n.hearts(20,o(20)+2.2,1),n.herd(`oma`).put(14.6,o(14.6)+.22,-.8,1.6,{yaw:.7,ph:r*2,nod:.05*Z(r)})}},{sin:Q,cos:E2,PI:e4,min:t4,max:n4,abs:r4,floor:i4,hypot:a4,random:o4,atan2:s4,sign:c4,exp:l4}=Math,u4=e4*2,d4=(e,t,n)=>e<t?t:e>n?n:e,f4=(e,t,n)=>e+(t-e)*n,$=(e,t)=>e+(t-e)*o4(),p4=new W,m4=new ia,h4=new Ea,g4=new W,_4=new lo,v4={pip:[1,.88,.55],scatter:[.5,.88,1],acorn:[1,.55,.22],tendril:[.5,1,.45]},y4=(e,t,n,r=0,i=0,a=0,o=1,s=o,c=o)=>h4.compose(p4.set(e,t,n),m4.setFromEuler(_4.set(r,i,a)),g4.set(o,s,c)),b4={moss:{o:{sun:[-.6,.55,.6],sc:[3.2,2.5,1.9],env:.95,sky:.5,con:1.22},g:{sun:[-.55,.62,.42],sc:[3.4,2.6,1.8],env:.95,sky:.8,con:1.12,fog:[.2,.25,.2],ff:[26,120],air:[.22,.3,0,[.9,1.1,.5]]}},glass:{o:{sun:[.6,.6,.55],sc:[3.3,2.4,1.6],env:.9,sky:.55,con:1.28},g:{sun:[.55,.75,.4],sc:[3.5,2.6,1.7],env:.8,sky:.72,con:1.15,fog:[.58,.42,.28],ff:[24,110],air:[.45,1.6,0,[1.1,.8,.5]]}},isles:{o:{sun:[-.6,.5,.6],sc:[3,2.2,1.7],env:.95,sky:.52,con:1.2},g:{sun:[-.55,.6,.5],sc:[3.3,2.6,2],env:.85,sky:.68,con:1.12,fog:[.4,.52,.56],ff:[30,150],air:[.2,.9,0,[1.2,1.1,.9]]}},ice:{o:{sun:[.6,.45,.6],sc:[2.8,1.9,1.6],env:1,sky:.56,con:1.2},g:{sun:[.6,.45,.5],sc:[2.8,1.9,1.6],env:.75,sky:.66,con:1.14,fog:[.36,.36,.46],ff:[22,110],air:[1,1.1,0,[1,1.05,1.15]]}},ember:{o:{sun:[-.3,.55,.7],sc:[3.4,1.7,.95],env:.8,sky:.27,con:1.3},g:{sun:[-.25,.6,.55],sc:[3.3,1.7,.95],env:.75,sky:.44,con:1.2,fog:[.42,.13,.045],ff:[20,95],air:[.8,.7,0,[2.6,.8,.2]]}},new:{o:{sun:[-.6,.6,.5],sc:[3.3,2.9,2.4],env:1,sky:.62,con:1.12},g:{sun:[-.5,.7,.5],sc:[3.4,3,2.4],env:.9,sky:.72,con:1.08,fog:[.5,.56,.58],ff:[34,170],air:[.35,.4,0,[1.3,1.2,.8]]}}},x4=class{constructor(e){this.stage=new fv(e),this.t=0,this.skies={},this.shake=0,this.hurt=0,this.flash=0,this.white=0,this.opt={shake:1,flash:1,safe:0,core:1,dim:1},this.zone=null,this.dark=0,this.home={},this.open={},this.scn=`orbit`,this.herds={},this.warm=0,this.poses=[]}async load(e,t){this.q=e;let n=this.stage,r=n.scene;n.setQuality(e);let i=setInterval(()=>t&&t(t4(1,ay.d/n4(ay.n,5))),80),a=e===`low`,[o,s]=await Promise.all([uy(a),xy()]);clearInterval(i),this.S=o,this.beasts=s,this.fu={uT:{value:0},uD:{value:50},uSee:{value:1},msaa:n.q.msaa>0},this.mat=hy(o),this.mat2=hy(o,{side:2}),this.matG=hy(o,{glass:!0,side:2});let c=!a;this.hi=c,n.r.shadowMap.enabled=c,n.r.shadowMap.type=1,this.sun=new Sp(0xffffff,1),r.add(this.sun,this.sun.target),this.sun.castShadow=c,this.sun.shadow.mapSize.set(e===`medium`?2048:3072,e===`medium`?2048:3072);let l=this.sun.shadow.camera;l.left=-17,l.right=17,l.top=14,l.bottom=-14,l.near=1,l.far=90,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.key=new Sp(0xffffff,1),r.add(this.key,this.key.target),this.gunL=new yp(0xffe0a0,0,14,1.4),this.boomL=new yp(0xffa050,0,16,1.4),r.add(this.gunL,this.boomL),r.fog=new fs(0xffffff,1e5,1e6),this.buildBack(),this.cols=this.buildCols(),this.shots=new hv,r.add(this.shots.mesh),this.sparks=new _v(c?1300:600),this.sparks.meshes.forEach(e=>r.add(e)),this.snow=new vv(n.q.snow),r.add(this.snow.mesh),this.gl=new yv,r.add(this.gl.mesh);let u=function(){let e={},t;(t=new py(1)).rock(`crust`,.62,0,0,0,1,3,3);for(let e=0;e<7;e++){let n=e*2.4,r=1-(e+.5)/3.5,i=ty(1-r*r);t.rock(`glow`,.2,Y(n)*i*.5,J(n)*i*.5,r*.5,1,e,1)}e.cinder={a:t.geo()},(t=new py).rock(`bark`,.34,0,0,0,1,5,2);for(let e=0;e<26;e++){let n=1-(e+.5)/13,r=e*2.4,i=ty(ey(0,1-n*n));t.bar(e%3?`leaf`:`ember`,.055,[Y(r)*i*.28,J(r)*i*.28,n*.28],[Y(r)*i*.6,J(r)*i*.6,n*.6],6,.006)}t.ball(`eye`,.1,0,.02,.32),e.burr={a:t.geo()},(t=new py).cone(`ember`,.1,.5,0,.15,0).cone(`leaf`,.1,.22,0,-.2,0,X),e.thorn={a:t.geo()},(t=new py).lathe(`plum`,[[.1,.1],[.52,.02],[.66,.16],[.6,.44],[.34,.66],[0,.72]],0,-.1,0,0,0,0,28).tor(`brass`,.645,.035,0,.06,0,X/2);for(let e=0;e<8;e++){let n=e/8*ry;t.ball(`cold`,.055,Y(n)*.6,.1,J(n)*.6);for(let r=0;r<5;r++)t.bar(`petal`,.035-r*.005,[Y(n)*(.4-r*.02),-.06-r*.16,J(n)*(.4-r*.02)+.05*J(r*2+e)],[Y(n)*(.38-r*.02),-.22-r*.16,J(n)*(.38-r*.02)+.05*J(r*2+2+e)],5)}t.ball(`lamp`,.2,0,-.02,0),e.jelly={a:t.geo()},(t=new py).lathe(`blue`,[[0,-.52],[.1,-.44],[.2,-.1],[.17,.2],[.05,.52],[0,.56]],0,0,0).tor(`brass`,.19,.025,0,-.12,0,X/2).ball(`eye`,.075,0,-.26,.15);for(let e of[-1,1])t.add(new cd(.42,.3,.03),`cream`,e*.27,.16,0,0,0,e*.75).box(`brass`,.3,.03,.04,e*.26,.02,0,0,0,e*.75);t.box(`ember`,.03,.3,.26,0,.34,-.08),e.dart={a:t.geo()},(t=new py).tor(`brass`,.8,.06,0,0,0,0,0,0).tor(`brass`,.62,.03,0,0,.06);for(let e=0;e<6;e++){let n=e/6*ry;t.box(`brass`,.05,.84,.05,Y(n)*.4,J(n)*.4,0,0,0,n-X/2).ball(`steel`,.07,Y(n)*.8,J(n)*.8,.03)}e.prism={a:t.geo()},(t=new py).add(new ud(.76,.76,.12,6),[`#bff2f4`,10,.8,.35],0,0,0,X/2).add(new dd(.5,.26,6),[`#d8c0ff`,10,.8,.35],0,0,.17,X/2),e.prism.b=t.geo(),(t=new py).lathe(`ember`,[[0,-.2],[.3,-.16],[.38,.06],[.28,.3],[0,.38]],0,.05,0).tor(`brass`,.37,.035,0,.08,0,X/2).cyl(`brass`,.045,.07,.66,0,-.42,0).cyl(`dark`,.03,.03,.1,0,-.78,0).ball(`eye`,.1,0,.06,.34);for(let e of[-1,1])t.lathe(`cream`,[[0,-.16],[.09,-.12],[.11,.06],[0,.18]],e*.44,.12,0).bar(`brass`,.03,[e*.2,.1,0],[e*.44,.12,0]);e.lancer={a:t.geo()},(t=new py).ball(`teal`,.34,0,0,0,[1,1,.9]).tor(`brass`,.33,.03,0,0,0,0,X/2);for(let e of[-1,1])t.add(new _d(.24,12,6),`petal`,0,e*.34,0,0,0,0,[.35,1,.16]);e.ribbon={a:t.geo()},(t=new py).lathe(`teal`,[[0,-.4],[.22,-.34],[.4,0],[.34,.28],[0,.36]],0,0,0,0,0,0,24).tor(`brass`,.39,.04,0,.02,0,X/2).ball(`eye`,.09,-.17,-.12,.29).ball(`eye`,.09,.17,-.12,.29);for(let e of[-1,1])t.bar(`brass`,.03,[e*.16,.28,0],[e*.34,.62,0],6,.01);e.ribbonh={a:t.geo()},(t=new py).add(new _d(1,26,12),`plum`,0,0,0,0,0,0,[.62,.22,.5]).tor(`brass`,.36,.04,0,.06,0,X/2);for(let e of[-1,1])t.add(new dd(.42,1.1,5),`plum`,e*.62,0,-.04,0,0,-e*X/2,[1,1,.28]).box(`brass`,.9,.035,.05,e*.58,.06,.1,0,0,e*-.05).ball(`eye`,.07,e*.2,-.04,.47);t.lathe(`dark`,[[0,-.16],[.16,-.1],[.18,.06],[0,.12]],0,-.24,0).bar(`steel`,.025,[0,.1,-.4],[0,.3,-.8]),e.skate={a:t.geo()},(t=new py).lathe(`bulb`,[[.1,0],[.36,.02],[.44,.16],[.34,.36],[.14,.46],[0,.47]],0,0,0,0,0,0,24).tor(`ember`,.38,.05,0,.04,0,X/2);for(let e=0;e<6;e++){let n=e/6*ry;t.bar(`ember`,.05,[Y(n)*.34,.06,J(n)*.34],[Y(n)*.52,-.12,J(n)*.52],6,.015)}t.ball(`lamp`,.09,0,.3,.32).ball(`eye`,.06,-.17,.24,.33).ball(`eye`,.06,.17,.24,.33),e.limpet={a:t.geo()},(t=new py).ball(`ice`,.4,0,0,0).ball(`cold`,.24,0,0,.24).tor(`steel`,.4,.035,0,0,0),e.bloom={a:t.geo()},(t=new py(1.3)).add(new dd(.3,.85,4),[`#dff4fb`,12,1.2,0],0,.42,0,0,X/4,0,[1,1,.38]),e.bloomp={a:t.geo()},(t=new py).lathe(`smoke`,[[0,.55],[.28,.5],[.56,.22],[.58,.02],[.46,-.06],[0,-.05]],0,0,0,0,0,0,26).tor(`brass`,.57,.045,0,.02,0,X/2).cyl(`brass`,.3,.44,.26,0,-.16,0,0,0,0,24,!0).cyl(`hot`,.26,.26,.05,0,-.12,0).tor(`brass`,.1,.03,0,.64,0);for(let e of[-1,1])t.box(`leaf`,.3,.3,.05,e*.62,.24,0,0,0,e*-.4);return e.sconce={a:t.geo()},e}(),d={ribbon:40,bloomp:60,cinder:24,thorn:30,dart:24};this.foes={};for(let e in u)this.foes[e]={a:new gy(u[e].a,this.mat,d[e]||14,r,c),b:u[e].b&&new gy(u[e].b,this.matG,14,r,!1)};let f=function(){let e={},t=new py;t.lathe([`#ffb030`,10,1,0,1.1],[[0,-.2],[.12,-.17],[.18,-.04],[.13,.12],[.04,.26],[0,.34]],0,0,0),e.drop=t.geo(),(t=new py).lathe(`oil`,[[0,0],[.22,.01],[.25,.1],[.25,.34],[0,.36]],0,-.2,0).tor(`brass`,.26,.025,0,-.18,0,X/2).tor(`brass`,.26,.025,0,.17,0,X/2).cyl(`oak`,.1,.11,.14,0,.24,0),t.bar(`rope`,.012,[0,.3,0],[0,3.4,0],5),e.jar=t.geo(),(t=new py).lathe(`oak`,[[0,-.34],[.17,-.24],[.23,-.02],[.16,.2],[0,.26]],0,0,0).tor(`brass`,.23,.03,0,-.02,0,X/2);for(let e=0;e<4;e++)t.box(`leaves`,.16,.34,.02,Y(e*X/2)*.1,.34,J(e*X/2)*.1,.3*J(e*X/2),0,-.3*Y(e*X/2));e.pod=t.geo(),(t=new py).box(`plated`,.5,.28,.1,0,0,0).box(`oak`,.1,.5,.08,.1,.05,.04),e.chunk=t.geo(),(t=new py).rock(`crust`,.52,0,0,0,1,7,2).rock(`glow`,.3,.12,.18,.25,1,2,1),e.rockf=t.geo(),(t=new py).box(`oak`,.84,.84,.84,0,0,0,0,0,0,.03);for(let e of[-.36,.36])t.box(`oakd`,.92,.12,.92,0,e,0);t.box(`brass`,.3,.3,.05,0,0,.44).box(`oakd`,.1,.84,.92,.36,0,0).box(`oakd`,.1,.84,.92,-.36,0,0),e.crate=t.geo(),(t=new py).ball(`dark`,.24,0,0,0).tor(`brass`,.24,.03,0,0,0,X/2);for(let e=0;e<8;e++){let n=e/8*ry;t.cone(`hot`,.05,.18,Y(n)*.28,J(n)*.28,0,0,0,n-X/2,6)}e.mine=t.geo(),(t=new py).add(new _d(.62,18,8,0,ry,0,X*.42),`leaves`,0,-.28,0,0,0,0,[1,.8,1]);for(let e=0;e<6;e++)t.bar(`leaf`,.01,[Y(e)*.5,0,J(e)*.5],[0,-.9,0],4);return t.bar(`bark`,.02,[0,.2,0],[0,.44,0],5),e.chute=t.geo(),e}();this.small={};for(let e in f)this.small[e]=new gy(f[e],this.mat2,e===`chunk`?c?260:120:26,r,c&&e!==`chunk`);this.debris=new gv(this.small.chunk),this.ships=[this.ship(`leaf`,`cream`,`oma`),this.ship(`blue`,`yellow`,`pip`),this.ship(`plum`,`cream`,`latch`)],this.buildArk(),this.bossG=new rs,this.placeG=new rs,r.add(this.bossG,this.placeG),this.land=new T2(this),t&&t(1)}mesh(e,t=this.mat,n=!0){let r=new pu(e,t);return r.castShadow=n&&this.hi&&!t.transparent,r.receiveShadow=this.hi,r}herd(e){return this.herds[e]||=(this.fresh=this.fresh||[],this.fresh.push(e),new wy(this.beasts,e,this.stage.scene,e===`oma`||e===`pip`||/latch/.test(e)?t4(12,this.stage.q.shells+1):this.stage.q.shells,this.fu,/oma|pip|latch/.test(e)?3:12,this.hi))}ship(e,t,n){let r=this.sk||={},i=r[e]||=_y(e,t),a=new rs,o=new rs;a.add(o),o.add(this.mesh(i.body)),o.add(this.mesh(i.glass,this.matG));let s=new rs;return s.add(this.mesh(i.basket)),a.visible=s.visible=!1,this.stage.scene.add(a,s),{g:a,tilt:o,bask:s,who:n}}buildArk(){let e=function(){let e={},t=new py(.8);t.box(`oak`,10,1.34,1.5,0,0,-.1,0,0,0,.05).box(`oakd`,10.24,.14,1.74,0,.72,-.1,0,0,0,.04).box(`oakd`,10.24,.16,1.74,0,-.74,-.1,0,0,0,.04).box(`brass`,10.28,.05,1.78,0,.62,-.1);for(let e=0;e<=10;e++)t.box(`oakd`,.07,1.32,.06,-5+e*1,0,.66);for(let e of[0])t.box(`oakd`,10,.06,.06,0,e,.66);for(let e of[-1,1]){t.lathe(`brass`,[[.82,0],[.8,.3],[.62,.66],[.3,.92],[0,1]],e*5,0,-.1,0,0,-e*X/2,30).tor(`oakd`,.8,.07,e*5.02,0,-.1,0,X/2).tor(`brass`,.62,.035,e*5.66,0,-.1,0,X/2),t.cyl(`window`,.2,.2,.08,e*5.3,.12,.64,X/2,e*.32).tor(`brass`,.2,.04,e*5.3,.12,.68,0,e*.32),t.lathe(`plated`,[[0,-.9],[.26,-.86],[.36,-.4],[.34,.3],[.24,.6],[0,.66]],e*5.1,-1.02,-.5,0,0,e*X/2,24).tor(`brass`,.35,.03,e*5.1,-1.02,-.5,0,X/2).cyl(`hot`,.22,.16,.1,e*6,-1.02,-.5,0,0,X/2);for(let n of[-1,0,1])t.box(n?`cream`:`leaf`,1.5,.05,.46,e*6.2,.3+n*.02,-.35+n*.5,0,e*-.18,e*.2);t.bar(`brass`,.03,[e*5.5,.1,-.9],[e*6.8,.55,-.9])}t.box(`plated`,7.2,.3,1.1,0,-.96,-.2,0,0,0,.06);for(let e=0;e<9;e++)t.cyl(`brass`,.05,.05,.34,-3.2+e*.8,-.96,.38);e.hull=t.geo(),(t=new py(1)).box(`oak`,.88,.56,.2,0,0,0,0,0,0,.025).box(`oakd`,.8,.48,.03,0,0,.1,0,0,0,.012).box(`cream`,.34,.15,.02,0,.1,.125,0,0,0,.005).box(`brass`,.4,.2,.012,0,.1,.118,0,0,0,.005).tor(`brass`,.075,.018,0,-.1,.14,.35,0,0).ball(`brass`,.028,0,-.03,.13),e.drawer=t.geo(),(t=new py(1)).box(`oakd`,.84,.04,.7,0,-.24,-.45).box(`oakd`,.04,.4,.7,-.42,-.06,-.45).box(`oakd`,.04,.4,.7,.42,-.06,-.45),e.tray=t.geo(),t=new py(.9);let n=new py(1);for(let[e,r]of[[-3.1,1.05],[0,1.42],[3.1,1.05]]){t.cyl(`oakd`,r*1.06,r*1.02,.14,e,.84,-.1,0,0,0,34).tor(`brass`,r,.045,e,.92,-.1,X/2);for(let n=0;n<6;n++)t.add(new vd(r,.022,6,22,X/2),`brass`,e,.92,-.1,0,n/6*ry,0);t.add(new vd(r*.74,.02,6,34),`brass`,e,.92+r*.67,-.1,X/2).ball(`brass`,.07,e,.94+r,-.1).cyl(`brass`,.02,.01,.3,e,1.1+r,-.1).ball(`green`,.05,e,1.28+r,-.1),t.add(new _d(r*.94,24,8,0,ry,0,X/2),`moss`,e,.86,-.1,0,0,0,[1,.22,1]);let i=e*7+11,a=()=>(i=(i*9301+49297)%233280)/233280;for(let n=0;n<7;n++){let i=a()*ry,o=r*(.25+.5*a()),s=r*(.3+.3*a());t.bar(`bark`,.035,[e+Y(i)*o,.9,-.1+J(i)*o],[e+Y(i)*o*.9,.9+s,-.1+J(i)*o*.9],6,.02),t.bush([`leaves`,`leafy`,`leafg`][n%3],r*(.17+.1*a()),e+Y(i)*o*.9,.95+s,-.1+J(i)*o*.9,60,[1,.8,1],.42)}n.add(new _d(r,34,16,0,ry,0,X/2),`glassy`,e,.92,-.1)}return e.garden=t.geo(),e.glass=n.geo(),e}(),t=this.ark=new rs;t.add(this.mesh(e.hull)),t.add(this.mesh(e.garden,this.mat2)),t.add(this.mesh(e.glass,this.matG)),this.dr=o.map((n,r)=>{let i=new rs;i.add(this.mesh(e.drawer));let a=this.mesh(e.tray);return i.add(a),i.position.set(-4.5+r%10,r<10?.32:-.32,.66),i.userData={t:a,z:0,i:r},t.add(i),i}),this.stage.scene.add(t),t.visible=!1}buildBack(){this.bu={tS:{value:null},uMode:{value:0},uAsp:{value:1.7},uPan:{value:new U},uEye:{value:new xa},uT:{value:0},uSky:{value:.6},uCon:{value:1.1},uFlash:{value:0},uDark:{value:0},uDim:{value:0},uLoop:{value:0},uWarm:{value:0},uDrop:{value:0}};let e=new Ed({uniforms:this.bu,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D tS; uniform float uMode,uAsp,uT,uSky,uCon,uFlash,uDark,uDim,uLoop,uWarm,uDrop; uniform vec2 uPan; uniform vec4 uEye; ${cv} vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.-min(c,vec3(.97))); }
      void main(){ vec2 p=vUv-.5; vec3 c; if(uMode<.5){ vec2 q=p; float a=uAsp/1.7778; if(a<1.) q.x*=a; else q.y/=a; q=q*.95+uPan; float wob=.0009*sin(q.y*60.+uT*.4)*smoothstep(.1,-.4,q.y); c=dec(texture2D(tS,q+.5+vec2(wob,0.)).rgb); vec2 st=floor(vUv*vec2(uAsp,1.)*420.); float tw=h21(st); c*=1.+.25*step(.985,tw)*sin(uT*2.+tw*900.); }
        else { vec2 d=vec2(mix(uEye.x,uEye.z,vUv.x),mix(uEye.y,uEye.w,vUv.y)); float az=atan(d.x)+uPan.x; float ty=d.y*cos(atan(d.x))+uPan.y; vec2 u=vec2(az/3.4907+.5,1.-(.62-ty)/.80); float up=u.y; u.y=min(max(u.y,-.9),.996); u.y=u.y<.003?.006-u.y:u.y; u.x=1.-abs(1.-mod(u.x,2.)); c=dec(texture2D(tS,u).rgb); float hi=smoothstep(.86,.985,up); if(hi>0.){ vec3 b=vec3(0.); for(int i=0;i<8;i++) b+=dec(texture2D(tS,vec2(u.x+(float(i)-3.5)*.012,.90+.09*fract(float(i)*.37)),5.).rgb); c=mix(c,b*.125*mix(1.,.55,clamp((up-1.)*1.6,0.,1.)),hi); vec2 g=floor(vUv*vec2(uAsp,1.)*300.); c+=vec3(.5,.46,.42)*step(.9988,h21(g+7.))*smoothstep(.95,1.1,up); } }
        float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.10); c=pow(max(c,0.)*1.5,vec3(uCon))/1.5*uSky; if(uLoop>.5) c=mix(vec3(dot(c,vec3(.33))),c,.7)*vec3(.62,.55,1.0)*.8; c=mix(c,c*vec3(1.7,.62,.34)+vec3(.10,.012,.0),uWarm); c+=vec3(1.,.8,.6)*uFlash*.35; if(uDrop>0.){ float n=fbm5(vec2(p.x*3.,p.y*.8-uT*2.5)); c=mix(c,vec3(.75,.68,.62)*uSky*(.5+.9*n),smoothstep(.55-uDrop*.75,.9-uDrop*.5,n)); } c*=1.-uDark*.62; c*=1.-uDim; gl_FragColor=vec4(c,1.); }`});this.back=new pu(new gd(2,2),e),this.back.frustumCulled=!1,this.back.renderOrder=-10,this.stage.scene.add(this.back)}buildCols(){let e=new Cp,t=new gd(1,1);e.setAttribute(`position`,t.attributes.position),e.setIndex(t.index),this.ca=[`iA`,`iB`,`iC`].map(t=>{let n=new gu(new Float32Array(880),4);return n.setUsage(hi),e.setAttribute(t,n),n}),this.cu={uT:{value:0}},this.cn=0;let n=new pu(e,new Ed({transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendSrc:201,blendDst:205,uniforms:this.cu,vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q; varying vec4 vB,vC; varying float vL; void main(){ q=position.xy*2.; vB=iB; vC=iC; vec2 a=iA.xy,b=iA.zw,d=b-a; float L=length(d); vL=L; vec2 t=d/max(L,.001),n=vec2(t.y,-t.x); vec2 p=mix(a,b,position.y+.5)+n*position.x*iB.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,iB.w,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB,vC; varying float vL; uniform float uT; ${cv} void main(){ int k=int(vB.y+.5); float x=q.x,u=q.y*.5+.5,y=u*vL; float a=0.,al=0.; vec3 c=vC.rgb;
        if(k==0){ float core=exp(-x*x*9.); a=(smoothstep(1.,.75,abs(x))*.5+core)*(.8+.3*vn(vec2(y*2.-uT*9.,x*2.))); al=.35*smoothstep(1.,.8,abs(x)); c=mix(c,vec3(1.,.97,.9),core*.85); a*=2.2; }
        else if(k==1){ float e=smoothstep(1.,.90,abs(x))*smoothstep(.74,.92,abs(x)); float st=step(.5,fract(y*1.1-uT*1.8)); a=e*1.6+.12+.14*st; al=a*.3; }
        else if(k==5){ float da=step(.42,fract(y*1.6-uT*1.4)); a=smoothstep(1.,.3,abs(x))*da*1.5; al=smoothstep(1.,.3,abs(x))*da*.6; }
        else if(k==6){ float w=x+.35*(fbm3(vec2(y*.6-uT*3.,vC.a))-.5)*u*2.; float n=fbm5(vec2(w*2.2+vC.a,y*.9-uT*4.5)); float s=smoothstep(1.,.35,abs(w))*smoothstep(1.,.72,u+.3*(n-.5)); a=s*(.35+1.5*n*n*2.); al=s*(.35+.6*n); c=mix(c,c*c*1.2+.05,1.-n); }
        else if(k==7){ float w=x*.5+.5; float n=fbm5(vec2(w*3.+uT*.5,y*.5-uT*1.6)),n2=fbm3(vec2(w*7.+uT*1.2,y*1.6-uT*3.)); float s=smoothstep(1.,.0,w+.55*(n-.5)); a=s*(.25+2.2*pow(n2,2.)+1.6*s*s); al=s*.92; c=mix(vec3(1.,.10,.01),vec3(1.,.62,.20),clamp(s*1.2*n2+s*s*.6,0.,1.)); a*=1.5; }
        else if(k==8){ float r=length(vec2(x,q.y)); float rr=abs(r-.8); a=smoothstep(.14,.0,rr)*1.4+.25*step(r,.8)*(.5+.5*sin(uT*18.)); al=a*.5; }
        else if(k==10){ float d=x*x+q.y*q.y; a=max(0.,exp(-d*3.2)-.041); al=0.; }
        else if(k==11){ float n=vn(vec2(x*3.+vC.a,y*7.-uT*26.)); float w=mix(.95,.10,u); float s=smoothstep(w,w*.15,abs(x)); a=s*(1.-u*.8)*(1.1+.9*n)*1.5; al=a*.12; c=mix(c,vec3(1.,.95,.85),s*s*(1.-u)); }
        else { a=smoothstep(1.,.2,abs(x)); al=a*.92; } gl_FragColor=vec4(c*a*vB.z,al*vB.z); }`}));return n.frustumCulled=!1,n.renderOrder=15,this.stage.scene.add(n),n}halo(e,t,n,r,i,a,o=-.1){this.col(e,t-n,e,t+n,n*2,10,1,r,i,a,0,o)}col(e,t,n,r,i,a,o,s,c,l,u=0,d=.3){if(this.cn>=220)return;let f=this.cn++*4,[p,m,h]=this.ca.map(e=>e.array);p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=r,m[f]=i,m[f+1]=a,m[f+2]=o,m[f+3]=d,h[f]=s,h[f+1]=c,h[f+2]=l,h[f+3]=u}async sky(e,t){return this.skies[e+t]||=(async()=>{let n=this.stage.q.plate===`4k`?`4k`:`2k`,[r,i]=await Promise.all([oy(`sky/${e}_${t}${n}.webp`,{an:2}),ly(this.stage.r,`sky/${e}_${t}e.webp`)]);return r.generateMipmaps=!1,r.minFilter=vt,{t:r,e:i,z:e}})()}dropSkies(e){for(let t in this.skies)e.some(e=>t.startsWith(e))||(this.skies[t].then(e=>{e.t.dispose(),e.e.dispose()}),delete this.skies[t])}async setScene(e,t,n={}){let r=t!==`orbit`,i=await this.sky(e,r?`g`:`o`),a=this.look=b4[e][r?`g`:`o`],o=this.bu;this.zone=e,this.scn=t,this.loop=n.loop||0;let s=this.loop?.75:1;o.tS.value=i.t,o.uMode.value=+!!r,this.stage.scene.environment=i.e,this.stage.scene.environmentIntensity=a.env*s,o.uSky.value=a.sky,o.uCon.value=a.con,o.uLoop.value=+!!this.loop;let c=this.loop?[a.sc[0]*.62,a.sc[1]*.6,a.sc[2]*.95]:a.sc;this.sun.color.setRGB(...c),this.sun.intensity=1.15,this.sunD=new W(...a.sun).normalize(),this.key.color.setRGB(...c).multiplyScalar(.3);let l=this.stage.scene.fog;r?(l.color.setRGB(...a.fog),l.near=a.ff[0],l.far=a.ff[1]):(l.near=1e5,l.far=1e6);let u=a.air||[0,0,0,[1,1,1]];this.snow.mesh.visible=r,this.snow.u.uAmt.value=u[0],this.snow.u.uWind.value=u[1],this.snow.u.uRain.value=u[2],this.snow.u.uCol.value.set(...u[3]).multiplyScalar(.6),this.placeG.visible=r,r&&(n.res||t===`ending`)&&this.land.build(e,n.res),r||this.land.clear(),this.bossG.clear(),this.bossId=null,this.ark.visible=!r,this.debris.d.forEach(e=>e.l=0),this.sparks.d.forEach(e=>e.l=0),this.zaps=[];let d=[`moss`,`glass`,`isles`,`ice`,`ember`,`moss`];this.dropSkies([e,d[d.indexOf(e)+1]||`new`]),this.next=e,r&&(this.camS=null)}prewarm(){this.next&&this.sky(this.next,this.scn===`orbit`?`g`:`o`).then(e=>this.stage.r.initTexture(e.t)).catch(()=>{})}layout(e,t,n){let r=e/t,i=14.4,a,o=1;if(r<1.3){let e=d4((r-.46)/.84,0,1),t=f4(10.6,18.7,e);i=t/r,a=t-.5,o=f4(.8,1,e)}else a=t4(20,14.4*r-1.2);return this.F={W:a,H:t4(i,21),scale:o},this.vh=i,this.stage.resize(e,t,n),this.a=r,this.stage.project(i,0,0),this.F}get y0(){return this.vh>21?(this.vh-21)*.55:0}spark(e,t,n,r,i,a,o,s=.07,c=.5,l=5){for(let u=0;u<n;u++){let n=o4()*u4,u=r*$(.2,1);this.sparks.add(0,e,t,.3,E2(n)*u,Q(n)*u,s*$(.6,1.4),c*$(.5,1.2),i,a,o,1,{grav:this.scn===`orbit`?0:l,drag:1.6,stretch:.12})}}glow(e,t,n,r,i,a,o,s=1){this.sparks.add(0,e,t,.2,0,0,n,r,i,a,o,s,{drag:0})}ring(e,t,n,r,i,a,o,s,c=.18){this.sparks.add(2,e,t,.2,0,0,n,i,a,o,s,1,{grow:r,drag:0,width:c})}smoke(e,t,n,r,i,a,o,s=.5,c=1.2,l=1.6,u=-.6){for(let d=0;d<n;d++)this.sparks.add(1,e+$(-.3,.3),t+$(-.2,.2),u,$(-c,c),$(.2,c),r*$(.7,1.3),l*$(.7,1.3),i,a,o,s,{drag:1.2,grow:r*.8})}lamp(e,t,n,r,i,a=.3){this.boomL.position.set(e,t,2),this.boomL.color.setRGB(n,r,i),this.boomI=9,this.boomT=this.boomD=a}quake(e){this.shake=n4(this.shake,e*this.opt.shake)}bits(e,t,n,r,i=.5){for(let a=0;a<n;a++){let n=$(0,u4),a=r*$(.4,1);this.debris.add(e+$(-.3,.3),t+$(-.3,.3),$(-.3,.3),E2(n)*a,Q(n)*a,$(-3,4),i*$(.4,1.2))}}hearts(e,t,n=5){for(let r=0;r<n;r++)this.poses.push({k:0,x:e+$(-.6,.6),y:t+$(-.2,.5),vx:$(-.5,.5),vy:$(1,2.2),t:$(.8,1.4),s:$(.16,.3),c:[1,.42,.5]})}get dustC(){return{moss:[.2,.24,.1],glass:[.62,.45,.27],isles:[.4,.38,.26],ice:[.62,.68,.78],ember:[.16,.1,.08],new:[.4,.4,.2]}[this.zone]||[.4,.4,.4]}boom(e,t,n,r=1){this.bits(e,t,9,7,.5*n),this.glow(e,t,1.3*n,.18,2.6,1.6*r,.7*r),this.glow(e,t,.9*n,.3,2.4,.8,.2),this.spark(e,t,14,8,3.4,2,.7,.06,.7),this.smoke(e,t,3,.5*n,.12,.11,.11,.5,1.3),this.ring(e,t,.3,6,.25,2,1.6,1,.14),this.lamp(e,t,5,3,1.4,.3)}event(e,t,n){let r=this.F.scale,i=this.dustC;switch(e){case`fire`:{let e=v4[t.arm];this.glow(t.x,t.y,.42*r,.08,e[0]*2,e[1]*2,e[2]*2),this.gunL.position.set(t.x,t.y,1.5),this.gunC=e,this.gun=1;break}case`hit`:case`bossHit`:this.spark(t.x,t.y,5,6,2.6,2,1.1,.05,.3),this.glow(t.x,t.y,.5,.1,2.4,1.9,1),o4()<.3&&this.bits(t.x,t.y,1,6,.3);break;case`clank`:case`ping`:this.spark(t.x,t.y,5,6,1.6,2.2,2.2,.05,.22),this.ring(t.x,t.y,.15,2.5,.2,1.4,1.8,2);break;case`chip`:this.spark(t.x,t.y,6,5,2,2.2,2.4,.05,.4),this.bits(t.x,t.y,2,5,.25);break;case`dirt`:this.smoke(t.x,t.y+.1,1,.22,...i,.4,.6,.6,0);break;case`fizz`:this.spark(t.x,t.y,3,3,1.4,1,.5,.04,.2);break;case`dig`:this.smoke(t.x,t.y+.1,4,.35,...i,.5,1.2,.8,.2);break;case`bump`:this.smoke(t.x,t.y+.2,3,.35,...i,.5,1.2,.8,.2),this.quake(.08);break;case`splash`:this.spark(t.x,t.y,10,5,.8,1.2,1.6,.06,.6,12),this.ring(t.x,t.y,.3,2.5,.5,.7,1,1.3,.12);break;case`kill`:if(t.why===`ark`){this.boom(t.x,t.y,1.1);break}this.boom(t.x,t.y,t.r/.62),t.why===`pluck`&&this.ring(t.x,t.y,.3,7,.4,.8,2.4,.8);break;case`arkhit`:this.quake(.55),this.hullHit=1,this.spark(t.x,t.y,16,7,3.4,1.8,.4,.07,.8);for(let e=0;e<5;e++)this.sparks.add(0,t.x+$(-.4,.4),t.y-.3,.6,$(-1,1),$(-3,-1),.1,1.1,2.4,1.3,.25,1,{grav:4,drag:.2});break;case`suck`:this.sparks.add(0,t.x,t.y-.2,.7,$(-1,1),$(1,2.4),.09,.7,2.4,1.3,.25,1,{drag:.5});break;case`latch`:this.quake(.15),this.spark(t.x,t.y,8,4,2.4,1,.5);break;case`pluck`:this.hearts(t.x,t.y,2);break;case`crack`:this.bits(t.x,t.y,12,6,.4),this.spark(t.x,t.y,18,6,1.6,2.2,2.6,.06,.7),this.smoke(t.x,t.y,4,.6,...i,.5),this.hearts(t.x,t.y+.8,3);break;case`crumble`:case`minepop`:this.boom(t.x,t.y,.7);break;case`burst`:this.smoke(t.x,t.y+.2,8,.7,...i,.6,3,1.4,0),this.bits(t.x,t.y+.2,8,7,.4),this.quake(.25),this.lamp(t.x,t.y+.5,5,2.4,.8);break;case`puff`:this.glow(t.x,t.y,.3,.25,1.4,1,.6,.7);break;case`petal`:this.poses.push({k:5,x:t.x,y:t.y}),this.sparks.add(0,t.x,t.y,.3,$(-1,1),$(-1,1),.12,$(.6,1.3),1.6,.6,1,1,{drag:.5,stretch:.3});break;case`graze`:this.spark(t.x,t.y,2,4,2,2,1.4,.04,.2);break;case`hurt`:this.hurt=1,this.quake(.8),this.bits(t.x,t.y,8,7,.4),this.spark(t.x,t.y,24,9,3.4,1.6,.5,.07,.8),this.smoke(t.x,t.y,6,.6,.2,.18,.18,.5),this.ring(t.x,t.y,.3,9,.4,3,1,.5);break;case`pod`:this.ring(t.x,t.y,.3,6,.4,...v4[t.arm].map(e=>e*2)),this.spark(t.x,t.y,18,6,...v4[t.arm].map(e=>e*2.6),.06,.7);break;case`oil`:t.x!==void 0&&(this.ring(t.x,t.y,.2,4,.35,2.4,1.5,.4),this.spark(t.x,t.y,10,4,3,1.8,.4,.06,.6));break;case`catch`:this.hearts(t.x,t.y+.7,3),this.ring(t.x,t.y+.4,.3,4,.35,.9,2.4,.9);break;case`pair`:this.hearts(t.x,t.y,14),this.ring(t.x,t.y,.4,9,.6,1,2.6,1),this.ring(t.x,t.y,.2,6,.8,2.4,2,.8),this.spark(t.x,t.y,34,7,1.4,2.8,1.1,.07,1);break;case`seat`:this.hearts(t.x,t.y,2);break;case`bumped`:case`shaken`:this.poses.push({k:4,x:t.x,y:t.y+.5,vx:0,vy:.8,t:1.3,s:.34,c:[.9,.5,.4]});break;case`startle`:this.poses.push({k:2,x:t.x,y:t.y+1.7,vx:0,vy:.5,t:.7,s:.26,c:[1,.85,.4]});break;case`taken`:this.smoke(t.x,t.y+.5,5,.5,.5,.3,.2,.5,1.5);break;case`cut`:this.spark(t.x,t.y,20,7,2.6,2.2,1.4,.06,.6);break;case`geyser`:this.quake(.2),this.smoke(t.x,t.y+.4,6,.7,...i,.6,2.6),this.zone===`ember`&&this.spark(t.x,t.y+.5,26,11,4,1.4,.3,.08,1,14);break;case`flare`:case`ray`:this.quake(.25),this.flash=.25*this.opt.flash;break;case`claw`:this.quake(.2);break;case`bloom`:this.flash=.5*this.opt.flash,this.white=.05*this.opt.flash,this.quake(.6),this.ring(t.x,t.y,1,40,.6,1.4,3,1.4,.1),this.ring(t.x,t.y,.5,28,.8,3,1.4,2.2,.06);for(let e=0;e<90;e++){let n=o4()*u4,r=$(3,17);this.sparks.add(0,t.x,t.y,.3,E2(n)*r,Q(n)*r,.13,$(.8,1.8),e%3?2.2:1,e%3?.9:2.4,e%3?1.5:1,1,{drag:1.4,stretch:.1})}break;case`phase`:case`bossDie`:case`yield`:{let n=e===`bossDie`;if(this.quake(n?1.2:.7),this.flash=.26*this.opt.flash,e===`yield`){this.hearts(t.x,t.y,8);break}for(let e=0;e<(n?9:4);e++){let e=t.x+$(-2,2),n=t.y+$(-1.6,1.8);this.glow(e,n,$(1.6,3),$(.25,.6),4,2.2,.9),this.smoke(e,n,4,1,.13,.12,.12,.6,2.4,2.4),this.spark(e,n,16,11,3.6,2,.7,.08,1)}this.bits(t.x,t.y,n?46:20,11,.9),this.ring(t.x,t.y,.5,22,.6,3,2,1,.1),this.lamp(t.x,t.y,8,4,1.6,.7),n&&(this.white=.05*this.opt.flash);break}case`partbreak`:case`snip`:case`ramoff`:this.boom(t.x,t.y,1.6),this.quake(.35);break;case`ramhit`:this.boom(t.x,t.y,2.4),this.quake(1.1),this.hullHit=1.5;break;case`tear`:this.tear={t:2.2,n:t.n};for(let e=0;e<20;e++)this.debris.add($(-10,10),$(6,13),$(-9,-3),$(-4,4),$(-5,1),$(1,7),$(1,2.6),3);this.quake(.9);break;case`boss`:this.setBoss(t.id);break;case`gustwarn`:for(let e=0;e<12;e++)this.sparks.add(1,-t.d*this.F.W*.55,$(3,12),.1,t.d*$(8,14),0,$(.5,.9),1.6,.6,.6,.58,.28,{drag:.2,grow:.5});break;case`dash`:this.ring(t.x,9,.4,8,.3,2,1.4,2.6)}}setBoss(e){this.bossG.clear(),this.bossId=e;let t=vy(e),n=this.bossG,r=(e,r)=>{let i=this.mesh(t[e],r?this.matG:this.mat2);return n.add(i),i},i=(e,t)=>Array.from({length:t},()=>r(e)),a=this.bp={};e===`overgrowth`&&(a.a=r(`a`),a.core=r(`core`),a.pet=r(`petals`),a.v=[0,1,2,3].map(()=>i(`vine`,9)),a.tip=i(`tip`,4)),e===`lenses`&&(a.l=[0,1].map(()=>({r:r(`ring`),g:r(`glass`),h:r(`hot`)})),a.sh=r(`shutter`),a.b=r(`beam`)),e===`mill`&&(a.t=r(`tower`),a.h=r(`hub`),a.lid=r(`lid`),a.s=i(`sail`,4),a.tip=i(`tip`,4)),e===`hull`&&(a.h=r(`head`),a.j=r(`jaw`),a.s=i(`seg`,9),a.w=i(`weak`,9)),e===`crown`&&(a.c=r(`core`),a.lid=i(`lid`,2),a.p=i(`plate`,10)),/latch/.test(e)&&(a.s=i(`ship`,3),a.claw=r(`claw`),a.p=i(`plate`,6),a.m=i(`mirror`,2)),n.children.forEach(e=>e.visible=!1)}between(e,t,n,r,i,a,o,s=1){let c=r-t,l=i-n,u=a4(c,l);e.visible=!0,e.position.set(t,n,a),e.rotation.set(0,0,s4(-c,l)),e.scale.set(o,u/s,o)}drawBoss(e,t,n){let r=this.bp,i=e.k,a=this.t,o=this.bossG,s=(e,t,n,r=0,a=0,o=0,s=0,c=i)=>{e.position.set(t,n,r),e.rotation.set(a,o,s),typeof c==`number`?e.scale.setScalar(c):e.scale.set(...c),e.visible=!0},c=e.flash*.04*Q(a*90);switch(e.dead?(this.sink=(this.sink||0)+n,o4()<n*14&&e.id!==`latch5`&&this.boom(e.x+$(-2.4,2.4),(e.cy||9)+$(-1.6,1.6),$(.8,1.7))):this.sink=0,o.position.set(0,e.id===`latch5`?0:-this.sink*this.sink*.8,-this.sink*1.5),o.rotation.z=Q(a*30)*.004*t4(1,this.sink)+this.sink*.02,e.id){case`overgrowth`:{s(r.a,e.x+c,e.cy,-.6,.3,a*.12),s(r.core,e.x+c,e.cy,1,0,0,0,i*(1+.08*Q(a*6)));let n=e.open;s(r.pet,e.x,e.cy,1+.3*(1-n),0,0,a*.3,[i*(.75+.75*n),i*(.75+.75*n),i]),e.vines.forEach((n,o)=>{let c=n.tip,l=c.on;r.tip[o].visible=!1;let u=r.v[o];if(!l){u.forEach(e=>e.visible=!1);return}let d=u.length,f=e.x,p=e.cy-.3,m=(e.x+c.x)/2+(o<2?-1:1)*1.5*n.len,h=n4(e.cy,c.y)+.7;for(let t=0;t<d;t++){let n=(t+1)/d,r=(1-n)**2*e.x+2*n*(1-n)*m+n*n*c.x+.16*Q(a*2.4+t+o),s=(1-n)**2*(e.cy-.3)+2*n*(1-n)*h+n*n*c.y+.12*E2(a*2+t*1.3);this.between(u[t],f,p,r,s,.2+.3*n,i*(1.25-.55*n)),f=r,p=s}s(r.tip[o],c.x+c.flash*.06*Q(a*80),c.y,.6,0,0,d4((c.x-f)*-.6,-.7,.7),i*(1+.1*c.flash)),n.grab>0&&n.grab<1.2&&this.col(n.gx,t.arkTop,n.gx,c.y,.7,1,1,1.6,.5,.3)});break}case`lenses`:{e.L.forEach((n,o)=>{let c=r.l[o],l=o===e.hot;if(!n.on){c.r.visible=c.g.visible=c.h.visible=!1;return}let u=n.x+n.flash*.05*Q(a*80),d=d4((t.near(n.x).x-n.x)*.03,-.3,.3);s(c.r,u,n.y,0,.22,d,0),s(c.g,u,n.y,.1,.22,d,a*.4),s(c.h,u,n.y,.02,.22,d,0,i*(l?.95+.05*Q(a*20):.55)),c.h.material=this.mat2});let n=e.L[0],o=e.L[1];if(n.on&&o.on){let t=f4(n.x,o.x,e.cov),a=f4(n.y,o.y,e.cov);s(r.sh,t,a,1+.8*Q(e.cov*e4),.12,0,0),this.between(r.b,n.x,n.y+1.5*i,o.x,o.y+1.5*i,-.3,i),r.b.rotation.z+=e4/2,r.b.scale.set(a4(o.x-n.x,o.y-n.y),i,i)}else r.sh.visible=r.b.visible=!1;break}case`mill`:s(r.t,e.x,e.cy,-.7,0,Q(a*.2)*.05),s(r.h,e.x+c,e.cy,.5,0,0,e.a),s(r.lid,e.x,e.cy,.6-e.open*.5,0,0,e.a,i*(1-.55*e.open)),e.sails.forEach((t,n)=>{let a=e.a+t.sail*e4/2;if(!t.on){r.s[n].visible=r.tip[n].visible=!1;return}let o=a4(t.x-e.x,t.y-e.cy);s(r.s[n],e.x,e.cy,.35,0,0,a-e4/2,[i,o/5.4,i]),s(r.tip[n],t.x,t.y,.4,0,0,a,i*(1+.12*t.flash))});break;case`hull`:{let n=e.head,o=e.seg[0],l=s4(n.x-o.x,n.y-o.y);s(r.h,n.x+c,n.y,.1,.35,0,-l,i*1.05),s(r.j,n.x,n.y,.5,.35+e.mouth*.6,0,-l,i*.95),e.seg.forEach((t,o)=>{let c=o?e.seg[o-1]:n,l=s4(c.x-t.x,c.y-t.y);t.on?(s(r.s[o],t.x+t.flash*.05*Q(a*80),t.y,0,0,Q(a*2+o*.6)*.25,-l,i*(1-o*.045)),t.shield?r.w[o].visible=!1:s(r.w[o],t.x,t.y,.35,0,0,0,i*(.85+.1*Q(a*7+o)))):(r.s[o].visible=!1,r.w[o].visible=!1)}),e.ram>1.6&&this.col(n.x,n.y,d4(n.x,-t.arkW,t.arkW),t.arkTop,1.6,1,1,1.8,.5,.3);break}case`crown`:{let n=e.core.r*1.12;if(s(r.c,e.x+c,e.cy,-.5,0,a*.25,0,n),r.lid.forEach((t,r)=>s(t,e.x,e.cy+(r?-1:1)*e.open*.55*n,-.45,0,a*.05,0,n)),r.lid[1].rotation.set(0,a*.05,0),e.pl.forEach((t,n)=>{t.on?s(r.p[n],t.x,t.y,.1,0,Q(a+n)*.2,s4(-(t.x-e.x),t.y-e.cy),i*(1+.1*t.flash)):r.p[n].visible=!1}),this.halo(e.x,e.cy,n*2.2,.7,.16,.03,-.6),o4()<.5){let t=o4()*u4;this.sparks.add(1,e.x+E2(t)*n,e.cy+Q(t)*n,-.7,E2(t)*1.6,Q(t)*1.6+.6,.8,1.2,.9,.22,.05,.5,{grow:.8})}e.ally&&this.ships[2]&&(this.ally={x:-t.hw*.62+Q(a*.8)*1.2,y:e.cy-2.6+Q(a*1.3)*.5,tx:e.x,ty:e.cy});break}default:{let n=e.v,o=(n,r,o)=>{s(n,r.x+(r.flash||0)*.05*Q(a*80),r.y,0,.08,Q(a*.7)*.15,d4(-e.vx*.02,-.3,.3),i*.92),this.herd(`latch`).put(r.x,r.y+.18,-.05,.95*i,{yaw:e4*.5-1.57+d4((t.near(r.x).x-r.x)*.06,-.6,.6),ph:a*2,look:0,flash:r.flash*.4})};o(r.s[0],e.ship),e.dec.forEach((e,t)=>{e.on?(o(r.s[t+1],e),s(r.m[t],e.x,e.y+.2,.9,0,Q(a*1.4+t)*.5,0,i*1.1)):r.s[t+1].visible=r.m[t].visible=!1}),(n===3||n===5)&&s(r.claw,e.x,e.cy-.95*i,.1,0,a,0,i),e.pl.forEach((e,t)=>{e.on?s(r.p[t],e.x,e.y,.3,0,Q(a*2+t)*.4,0,i*.95):r.p[t].visible=!1})}}}draw(e,t,n=0,r={}){this.t+=t;let i=this.t;this.F.scale,this.stage.scene;let a=this.bu,o=this.scn!==`orbit`;this.fu.uT.value=i,this.cn=0;for(let e in this.herds)this.herds[e].begin();for(let e in this.foes)this.foes[e].a.begin(),this.foes[e].b?.begin();for(let e in this.small)e!==`chunk`&&this.small[e].begin();this.gl.begin();let s=this.shots.p;s.begin(),this.shots.u.uT.value=i,this.shots.u.uSafe.value=+!!this.opt.safe,this.ally=null;let c=r.cam??(e&&o?e.cam:0);this.shake=n4(0,this.shake-t*2.2);let l=this.shake*this.shake*.35,u=l*Q(i*71),d=l*E2(i*83),f=0;e&&!o&&(f=e.players[0].x*.05),this.pan=f4(this.pan??f,f,t4(1,t*5));let p=r.end===void 0?this.vh:t4(this.vh,n4(8.6,13/this.a));this.stage.project(p,this.pan+u,c);let m=this.stage.cam;(this.y0||d)&&(m.position.y-=this.y0+d,m.updateMatrixWorld());let h=this.a,g=p*h,_=p*.38;a.uAsp.value=h,a.uT.value=i,this.key.position.set(c-4,9,16),this.key.target.position.set(c,4,0),this.key.target.updateMatrixWorld(),o?(a.uEye.value.set(-g/40,-_/20,g/40,(p-_)/20),a.uPan.value.set((c-100)*.0075,.1)):a.uPan.value.set(this.pan*-.012+Q(i*.02)*.006,.012*Q(i*.031)+(r.lift||0)),a.uDrop.value=r.drop||0,this.flash=n4(0,this.flash-t*2.4),this.hurt=n4(0,this.hurt-t*1.7),this.white=n4(0,this.white-t*1.4),this.hullHit=n4(0,(this.hullHit||0)-t*2),a.uFlash.value=this.flash;let v=0;if(e)for(let t of e.shots)t.on&&v++;let y=this.opt.dim*d4((v-14)/60,0,1)*.75;this.dark+=(y-this.dark)*t4(1,t*2),a.uDark.value=this.dark;let b=e?.res,x=b?d4((b.front-(c-34))/34,0,1):r.warm||0;this.warm+=(x-this.warm)*t4(1,t*2),a.uWarm.value=this.warm*.75,this.sunD&&(this.sun.target.position.set(c,4,-3),this.sun.position.copy(this.sunD).multiplyScalar(42).add(this.sun.target.position),this.sun.target.updateMatrixWorld(),this.sun.intensity=1.15*(1-.35*this.dark)),this.snow.u.uT.value=i,this.snow.u.uW.value.set(n4(30,g*1.15),n4(16,this.vh*1.1),c,0),this.gun=n4(0,(this.gun||0)-t*9),this.gunL.intensity=this.gun*16,this.gunC&&this.gunL.color.setRGB(...this.gunC),this.boomT=n4(0,(this.boomT||0)-t),this.boomL.intensity=this.boomI?this.boomT/(this.boomD||1)*60:0,this.drawArk(e,t,r),this.drawShips(e,t,n,r),e&&(this.drawFoes(e,t),this.drawShots(e,s,n),this.drawHaz(e),this.drawPicks(e),e.boss?this.drawBoss(e.boss,e,t):this.bossId&&=(this.bossG.clear(),null)),o&&this.land.draw(e,t,c,r),this.ally&&this.drawAlly(t);for(let e=this.poses.length;e--;){let n=this.poses[e];n.t===void 0?this.poses.splice(e,1):(n.t-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.t<=0?this.poses.splice(e,1):this.gl.put(n.x,n.y,n.s,n.k,...n.c,t4(1,n.t*3),Q(n.t*5+n.x)*.2))}this.cu.uT.value=i;for(let e of this.ca)e.clearUpdateRanges(),e.addUpdateRange(0,this.cn*4),e.needsUpdate=!0;this.cols.geometry.instanceCount=this.cn,this.cols.visible=this.cn>0;for(let e in this.herds)this.herds[e].end();for(let e in this.foes)this.foes[e].a.end(),this.foes[e].b?.end();for(let e in this.small)e!==`chunk`&&this.small[e].end();this.gl.end(),s.end(),this.debris.step(t,o?-50:-99),this.sparks.step(t);let S=this.stage.fin.uniforms;S.uHurt.value=n4(this.hurt*.8,b?.hot?.55+.2*Q(i*9):0),S.uFade.value=r.fade||0,S.uWhite.value=this.white,this.stage.render(i)}drawArk(e,t,n){if(!this.ark.visible)return;let r=this.F.scale*(this.F.W<14?.92:1),i=n.arkY??2.15*this.F.scale,a=this.t,s=n.arkX||0,c=i+Q(a*.6)*.05+this.hullHit*.05*Q(a*60),l=Q(a*.43)*.006;this.ark.position.set(s,c,-.4),this.ark.scale.setScalar(r*.985*(n.arkS||1)),this.ark.rotation.set(.06,n.arkR||0,l),this.ark.updateMatrixWorld();let u=r*.985*(n.arkS||1);for(let e of this.dr){let r=o[e.userData.i],i=this.home[r]||0,s=this.open[r]>0?1:i?.62:0;this.open[r]>0&&(this.open[r]-=t),e.userData.z+=(s-e.userData.z)*t4(1,t*3.2);let c=e.userData.z;if(e.position.z=.66+c*.62,e.userData.t.visible=c>.05,c>.15){p4.set(e.position.x,e.position.y-.2,e.position.z-.36).applyMatrix4(this.ark.matrixWorld);let t=this.herd(r),i=this.open[r]>0?r4(Q(a*7+e.userData.i))*.1:0,o=.4/n4(.8,t.top)*u*1.5;for(let r of[-1,1])t.put(p4.x+r*.19*u,p4.y+i*u+(c-.62)*.1,p4.z,o,{yaw:r*-.35+Q(a*.7+e.userData.i+r)*.25+(n.arkR||0),ph:a*2+r,look:Q(a*.5+e.userData.i*2+r)*.3,flap:i,ears:i})}}}pilot(e,t,n,r,i,a,o,s,c){this.herd(e).put(t,n,r,i,{yaw:d4(a*.1,-.95,.95)+.12,ph:this.t*3,look:d4(a*.04,-.4,.4),nod:d4(-o*.02,-.2,.2),ears:d4(r4(a)*.05+n4(0,-o)*.04,0,.5),tilt:s,...c})}drawShips(e,t,n,r){let i=this.F.scale,a=this.t,o=e?e.players:r.ships||[];this.ships.forEach((t,s)=>{let c=s<2?o[s]:null;if(!c||e&&e.over&&e.oil<=0&&e.phase===`over`){s<2&&(t.g.visible=!1,t.bask.visible=!1);return}let l=c.x+(c.vx||0)*n,u=c.y+(c.vy||0)*n+Q(a*2.1+s)*.04,d=i*.85*(c.s||1),f=c.inv>0&&c.inv<9&&i4(a*14)%2==0&&!r.still&&e;t.g.visible=!f,t.g.position.set(l,u,c.z||0),t.g.scale.setScalar(d),t.tilt.rotation.set(.16,d4((c.vx||0)*.035,-.4,.4)+(c.yaw||0),c.roll||0),t.tilt.position.y=-(c.recoil||0)*.05,f||this.pilot(t.who,l+Q(c.roll||0)*-.1,u-.16*d,.02+(c.z||0),d*1.12,(c.vx||0)+(c.yaw||0)*9,c.vy||0,c.roll||0);let p=d4(a4(c.vx||0,c.vy||0)/9,0,1);for(let e of[-1,1]){let t=l+e*1.24*d*E2(c.roll||0),n=u-.52*d+e*1.24*d*Q(c.roll||0);this.col(t,n,t-(c.vx||0)*.03,n-(.55+.55*p+.08*Q(a*40+e))*d,.3*d,11,.9+.5*p,1,.55,.18,e,.1)}let m=c.L||0,h=l-d4((c.vx||0)*.035,-.35,.35)*t4(1,m*.4),g=u-.86*d-m;if(t.bask.visible=!f,t.bask.position.set(h,g-.12*d,.1),t.bask.scale.setScalar(d*(this.wide?1.2:1)*(S4(this)?1.18:1)),t.bask.rotation.set(.18,0,d4((c.vx||0)*.02,-.2,.2)),this.col(l,u-.4*d,h,g+.5*d,.045,9,1,.1,.08,.06,0,.1),e&&this.opt.core&&!f){let t=e.shots.some(e=>e.on&&a4(e.x-l,e.y-u)<5)?1:.35;this.halo(l,u,.3*i,1.8*t,1.8*t,1.5*t,.9),this.col(l-.19*i,u,l+.19*i,u,.19*i,8,t*.9,1,1,.9,0,.9)}if(e&&e.scene===`ground`&&!m){let t=e.res.floorAt(l);this.col(l,u-1.2*d,l,n4(t+.1,.2),.07,5,.35,.8,1.2,.8,0,.05)}}),this.ships[2]&&!this.ally&&!this.latchOn&&(this.ships[2].g.visible=this.ships[2].bask.visible=!1),this.latchOn=!1}drawAlly(){let e=this.ships[2],t=this.ally,n=this.F.scale;this.latchOn=!0,e.g.visible=!0,e.bask.visible=!1,e.g.position.set(t.x,t.y,-.2),e.g.scale.setScalar(n*.8),e.tilt.rotation.set(.1,.3,-.15),this.herd(`latchface`).put(t.x,t.y-.12,-.18,n*.9,{yaw:.9,ph:this.t*3}),i4(this.t*7)%2&&this.col(t.x+.3,t.y+.6,t.tx-1,t.ty-.8,.22,0,.9,.5,.9,1)}drawFoes(e,t){let n=this.t;for(let r of e.foes)if(r.on){let i=this.foes,a=r.x,o=r.y,s=this.F.scale*1.22,c=r.flash,l=e.scene===`ground`?.1:0;switch(r.type){case`cinder`:i.cinder.a.put(y4(a,o,l,r.ang,r.ang*.7,r.ang*.4,r.r/.56),c),o4()<t*40&&this.sparks.add(1,a,o,-.3,-r.vx*.1,-r.vy*.1+.4,.34,.7,.2,.13,.1,.5,{grow:.5}),this.halo(a,o,r.r*1.9,.55,.16,.03),o4()<t*20&&this.sparks.add(0,a,o,.1,$(-1,1),$(0,2),.06,.6,3,1.2,.3);break;case`burr`:i.burr.a.put(y4(a,o,l,0,r.ang,r.ang*.8,r.r/.44),c);break;case`thorn`:i.thorn.a.put(y4(a,o,l,0,n*6,s4(-r.vx,r.vy),1.1*s),c);break;case`jelly`:{let e=1+.09*Q(n*4+r.ph);i.jelly.a.put(y4(a,o,l,.15,n*.3,Q(n*1.3+r.ph)*.12,1.05*s*e,1.05*s/e,1.05*s*e),c);break}case`dart`:i.dart.a.put(y4(a,o,l,0,Q(n*9+r.i)*.5,s4(r.vx,-r.vy),1.05*s),c),o4()<t*16&&this.sparks.add(0,a,o,-.1,-r.vx*.2,-r.vy*.2,.07,.4,.6,1.4,2,1);break;case`prism`:{let e=r.path===`wheel`?0:Q(n*1.2+r.i)*.12;i.prism.a.put(y4(a,o,.5,.1,e,n*.2,s),c),i.prism.b.put(y4(a,o,.5,.1,e,n*.2,s),c*.6);break}case`lancer`:i.lancer.a.put(y4(a,o,-.3,.1,Q(n*2+r.i)*.3,d4(-r.vx*.06,-.4,.4),1.05*s),c);break;case`ribbon`:(r.head?i.ribbonh:i.ribbon).a.put(y4(a,o,l,0,0,s4(r.vx,-r.vy),(1.1-r.i/r.n*.45)*s*(r.head?1.15:1)),c);break;case`skate`:i.skate.a.put(y4(a,o,l,.75+.1*Q(n*5+r.i),d4(r.vx*.03,-.3,.3),d4(-r.vx*.07,-.6,.6),1.12*s,1.12*s*(1+.3*Q(n*5+r.i)),1.12*s),c);break;case`limpet`:{let e=r.st===`on`,t=e?1+.16*Q(n*9):1;i.limpet.a.put(y4(a,o-(e?.12:0),.55,.2,n*(e?0:4),e?0:Q(n*6)*.3,1.15*s*t,1.15*s/t,1.15*s*t),c);break}case`bloom`:i.bloom.a.put(y4(a,o,0,0,0,n*.3,s*1.05),c,r.open);for(let e=0;e<6;e++){let t=e/6*u4+n*.3,l=(.3+.3*r.open)*s;i.bloomp.a.put(y4(a+E2(t)*l,o+Q(t)*l,.25*(1-r.open),(1-r.open)*.9*Q(t),-(1-r.open)*.9*E2(t),t-e4/2,s*(1+.15*r.open)),c)}break;case`sconce`:i.sconce.a.put(y4(a,o,0,.12,n*.5,Q(n*1.4+r.i)*.08,1.15*s),c)}r.path===`fall`&&r.type===`cinder`&&e.scene===`orbit`&&o<6&&this.col(a,o,r.tx,e.arkTop,.06,5,.4,1.6,.5,.2,0,.05)}}drawShots(e,t,n){for(let r of e.shots)if(r.on){let e=r.kind,i=r.r;t.put(r.x+r.vx*n,r.y+r.vy*n,e===1||e===0?r.a:e===3?r.a+e4*.5*0:this.t*(e===4?2:4),i*1.55,e,e===1?1.7:e===3?1.35:1,0,t4(1,r.t*10))}for(let r of e.bolts)if(r.on){let e={pip:0,scatter:1,acorn:2,tendril:3}[r.kind];t.put(r.x+r.vx*n,r.y+r.vy*n,r.a,r.r*(r.kind===`acorn`?1.3:1.15),9,r.kind===`acorn`?1.7:3,e,t4(1,.35+r.t*9))}}drawHaz(e){let t=this.t,n=this.small,r=this.F.scale;for(let i of e.haz)if(i.on){let a=i.t>i.warn;if(i.kind===`mine`){let e=d4(i.t/i.warn,0,1);n.mine.put(y4(i.x,i.y,.1,0,t*2,t,r*(1+.12*Q(t*(6+30*e)))),e*e*r4(Q(t*20))*.8,2*e)}else if(i.kind===`rock`)n.rockf.put(y4(i.x,i.y,0,i.a,i.a*.6,0,i.r/.5)),this.halo(i.x,i.y,i.r*2,.6,.18,.04),o4()<.5&&this.sparks.add(1,i.x,i.y+.3,-.3,0,1,.4,.7,.2,.13,.1,.5,{grow:.5});else if(i.kind===`crate`)n.crate.put(y4(i.x,i.y,0,i.a*.5,i.a,i.a*.3,i.r*1.15));else if(i.kind===`pillar`){let n=i.h===void 0?16:i.y+i.h,r=i.h===void 0?-1:i.y-.2,o={flare:[1.6,.55,.12],ray:[1.5,1.3,.8],claw:[1.2,1,1.4],moss:[.8,1.3,.4],ice:[.7,1.1,1.5],ember:[1.8,.6,.12]}[i.look]||[1.4,.8,.4];if(!a){let e=i.t/i.warn,a=i.look===`ray`?i.dir*i.span*2:0;if(this.col(i.x,r,i.x,n,i.w,1,.5+.5*e,...o),a)for(let e=1;e<4;e++)this.gl.put(i.x+a*e/4,6,.3,3,...o,.5+.4*Q(t*8-e),i.dir>0?e4/2:-e4/2);this.gl.put(i.x,i.h===void 0?13:i.y+1.2,.32,2,1,.8,.3,.6+.4*Q(t*18))}else if(i.look===`claw`){let e=d4(16-(i.t-i.warn)*40,2.6,16)+n4(0,i.t-i.warn-.45)*40;this.col(i.x,e,i.x,16,.09,9,1,.2,.18,.16),this.herdClaw(i.x,e),this.col(i.x,r,i.x,n,i.w,1,.3,...o)}else if(i.look===`ray`)this.col(i.x,r,i.x,n,i.w*1.25,0,1,...o),this.halo(i.x,e.res?e.res.floorAt(i.x):1,1.6,1.2,1,.5);else{let e=t4(1,(i.t-i.warn)*5)*t4(1,(i.warn+i.dur-i.t)*5);this.col(i.x,r,i.x,r+(n-r)*(.4+.6*e),i.w*1.9*(.6+.4*e),6,1.5,...o,i.ph)}}else if(i.kind===`beam`){let e=i.a+e4;a?(this.col(i.x,i.y,i.x+Q(e)*24,i.y+E2(e)*24,i.w*1.3,0,1.15,1.5,.62,.25),this.halo(i.x,i.y,1.6,2,.9,.3)):this.col(i.x,i.y,i.x+Q(e)*24,i.y+E2(e)*24,i.w,1,.5+.5*i.t/i.warn,1.6,.5,.3)}}}herdClaw(e,t){this.clawM||=new gy(vy(`latch1`).claw,this.mat,4,this.stage.scene,!1),this.clawM.begin(),this.clawM.put(y4(e,t,.2,0,this.t*2,0,1.25)),this.clawM.end(),this.clawT=this.t}drawPicks(e){let t=this.t,n=this.F.scale;this.clawM&&this.clawT!==t&&(this.clawM.begin(),this.clawM.end());for(let r of e.picks)if(r.on){let e=Q(t*2.4+r.x)*.06;if(r.jar)this.small.jar.put(y4(r.x,r.y+e,0,0,t*.5,0,1.2)),this.halo(r.x,r.y+.1,.9,.5,.28,.06);else if(r.kind===`oil`)this.small.drop.put(y4(r.x,r.y,.2,0,t*2,0,1.35*n),0,.5),this.halo(r.x,r.y,.8,.6,.34,.07);else{let i=v4[r.arm];this.small.pod.put(y4(r.x,r.y+e,.2,.1,t*1.6,Q(t*2)*.2,1.35*n)),this.col(r.x-.55*n,r.y,r.x+.55*n,r.y,1.1*n,8,.9,...i.map(e=>e*1.3)),this.halo(r.x,r.y,1.2,...i.map(e=>e*.4))}}}},S4=e=>e.scn!==`orbit`,C4={menu:{bpm:66,bars:8,len:29.09090702947846},victory:{bpm:92,bars:8,len:20.86956916099773},over:{bpm:60},moss:{bpm:96,bars:16,len:40},glass:{bpm:104,bars:16,len:36.92308390022676},isles:{bpm:112,bars:16,len:34.285714285714285},ice:{bpm:118,bars:16,len:32.54238095238095},ember:{bpm:130,bars:16,len:29.53845804988662}},w4={v_intro_0:1.85,v_intro_1:1.48,v_intro_2:2.41,v_intro_3:1.81,v_intro_4:1.78,v_moss_0:1.85,v_moss_1:1.73,v_glass_0:2.08,v_glass_1:2.55,v_isles_0:1.64,v_isles_1:1.71,v_ice_0:1.84,v_ice_1:1.71,v_ember_0:1.68,v_ember_1:1.36,v_sagain_0:1.34,v_sagain_1:1.42,v_ending_0:1.51,v_ending_1:2.62,v_ending_2:.7,v_ending_3:1.45,v_ending_4:.68,v_ending_5:1.66,v_aim_0:1.78,v_oil_0:2.48,v_limpet_0:1.7,v_limpet2_0:1.26,v_cover_0:2,v_rocks_0:1.95,v_bloom_0:1.85,v_last_0:1.8,v_pod_0:1.98,v_ark_0:1.49,v_hurt_0:1.24,v_low_0:.98,v_again_0:1.51,v_catch1_0:2.15,v_seat_0:1.84,v_pair1_0:1.61,v_mix_0:1.94,v_rare_0:1.34,v_all_0:1.92,v_more_0:.99,v_sun_0:1.86,v_taken_0:1.46,v_taken2_0:1.42,v_latchin_0:1.89,v_cut_0:1.48,v_moss_mini_0:2.03,v_moss_boss_0:1.8,v_moss_done_0:2.08,v_glass_mini_0:1.64,v_glass_boss_0:2.26,v_glass_done_0:2.34,v_isles_mini_0:2.02,v_isles_boss_0:.91,v_isles_done_0:1.58,v_ice_mini_0:1.37,v_ice_boss_0:1.1,v_ram_0:1.81,v_ramoff_0:1.07,v_ice_done_0:2.29,v_ember_mini_0:2.23,v_ember_boss_0:1.87,v_ally_0:2.06,v_ember_done_0:.92},T4=.25,E4=(e,t,n)=>Math.max(t,Math.min(n,e)),e3=[`squeak`,`pip`,`scatter`,`acorn`,`tendril`,`hit`,`bossHit`,`ping`,`clank`,`chip`,`kill`,`eshot`,`needle`,`entry`,`hop`,`dirt`,`fizz`,`burst`],t3=[...o.map(e=>`call_`+e),...Array.from({length:8},(e,t)=>`chain`+t),...Array.from({length:6},(e,t)=>`roar`+t),`chainBreak`,`latch`,`suck`,`pluck`,`spill`,`oil`,`jar`,`supply`,`pod`,`lower`,`dock`,`catch`,`seat`,`pair`,`rarepair`,`bumped`,`startle`,`taken`,`crack`,`splash`,`dig`,`bump`,`mark`,`rockfall`,`ventwarn`,`geyser`,`beamwarn`,`beam`,`ray`,`mine`,`minepop`,`net`,`crate`,`shutter`,`gust`,`vine`,`snip`,`ram`,`ramhit`,`hook`,`hooked`,`cut`,`arkhit`,`hurt`,`low`,`warn`,`bloomReady`,`bloom`,`bossPhase`,`bossDie`,`crash`,`yield`,`ally`,`groan`,`dash`,`land`,`lift`,`goal`,`scorch`,`graze`,`lost`,`sun`,`uiMove`,`uiOk`,`uiBack`,`uiNo`,`uiSlide`,`tubeOn`,`start`],n3={pip:.05,scatter:.05,acorn:.05,tendril:.05,hit:.035,bossHit:.05,eshot:.05,needle:.07,entry:.3,kill:.03,dirt:.07,fizz:.08,ping:.06,clank:.06,graze:.1,suck:.25,scorch:.3,hop:.06},r3=class{constructor(e=`./audio/`){this.base=e,this.buf={},this.last={},this.vol={music:.8,effects:.85,voices:1,menus:.7},this.layers=null,this.theme=null,this.amb=null,this.level=0,this.on=!1}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=5,n.attack.value=.003,n.release.value=.18,this.out=t.createGain(),this.out.connect(n),n.connect(t.destination),this.bus={};for(let e of[`music`,`effects`,`voices`,`menus`])(this.bus[e]=t.createGain()).connect(this.out);this.duck=t.createGain(),this.duck.connect(this.bus.music),this.ambG=t.createGain(),this.ambG.connect(this.bus.effects),this.setVol(this.vol)}async unlock(){if(this.init(),this.ctx&&this.ctx.state!==`running`)try{await this.ctx.resume()}catch{}this.on=!0}setVol(e){if(this.vol={...this.vol,...e},!this.ctx)return;let t=this.ctx.currentTime;for(let e in this.bus)this.bus[e].gain.setTargetAtTime((this.vol[e]??1)**1.6*{music:.95,effects:.8,voices:1.25,menus:.55}[e],t,.03)}async get(e){return this.buf[e]?this.buf[e]:this.buf[e]=(async()=>{let t=await(await fetch(this.base+e+`.mp3`)).arrayBuffer();return new Promise((e,n)=>this.ctx.decodeAudioData(t,e,n))})().then(t=>this.buf[e]=t).catch(t=>(console.warn(`sound`,e,t),delete this.buf[e],null))}async preload(){if(this.init(),!this.ctx)return;let e=[...e3.flatMap(e=>[0,1,2,3].map(t=>`s_${e}_${t}`)),...t3.map(e=>`s_`+e)],t=0;await Promise.all(Array.from({length:6},async()=>{for(;t<e.length;)await this.get(e[t++])}))}play(e,t={}){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime;if(n-(this.last[e]||-9)<(t.gap??n3[e]??.02))return;this.last[e]=n;let r=e3.includes(e),i=this.buf[r?`s_${e}_${this.rr=((this.rr||0)+1+(Math.random()*2|0))%4}`:`s_`+e];if(!i||!i.duration)return;let a=this.ctx.createBufferSource();a.buffer=i,a.playbackRate.value=(t.rate||1)*(r?1+(Math.random()-.5)*.12:1);let o=this.ctx.createGain();o.gain.value=t.vol??1,a.connect(o);let s=o;if(t.x!==void 0&&this.ctx.createStereoPanner){let e=this.ctx.createStereoPanner();e.pan.value=E4((t.x-(this.earX||0))/13,-.85,.85),o.connect(e),s=e}return s.connect(this.bus[t.bus||`effects`]),a.start(),a}async music(e,t=1){if(!this.ctx||this.theme===e&&this.rate===t)return;this.theme=e,this.rate=t;let n=C4[e]||{bpm:60},r=n.bars&&e!==`menu`&&e!==`victory`?[`calm`,`tense`,`danger`].map(t=>`m_${e}_${t}`):[`m_`+e],i=await Promise.all(r.map(e=>this.get(e)));if(this.theme!==e||i.some(e=>!e))return;this.stopMusic(1.2);let a=this.ctx,o=a.currentTime+.08,s=i.map((e,r)=>{let i=a.createBufferSource();i.buffer=e,i.playbackRate.value=t,n.bars&&(i.loop=!0,i.loopStart=T4,i.loopEnd=T4+n.len);let s=a.createGain();return s.gain.value=0,i.connect(s),s.connect(this.duck),i.start(o,n.bars?T4:0),{s:i,g:s}});this.layers={L:s,t0:o,bpm:n.bpm*t,name:e},s[0].g.gain.setTargetAtTime(1,o,.4),this.setLevel(this.level,!0);for(let e in this.buf)e.startsWith(`m_`)&&!r.includes(e)&&delete this.buf[e]}stopMusic(e=.8){if(!this.layers)return;let t=this.ctx.currentTime;for(let n of this.layers.L)n.g.gain.cancelScheduledValues(t),n.g.gain.setTargetAtTime(0,t,e/3),n.s.stop(t+e*2);this.layers=null}silence(e=.6){this.theme=null,this.stopMusic(e)}setLevel(e,t){this.level=e;let n=this.layers;if(!n||n.L.length<3)return;let r=this.ctx,i=240/n.bpm,a=r.currentTime-n.t0,o=t?r.currentTime:n.t0+Math.ceil(a/i*2)*i/2;[1,E4(e,0,1),E4(e-1,0,1)].forEach((e,t)=>{t&&n.L[t].g.gain.setTargetAtTime(e,Math.max(o,r.currentTime),.25)})}beat(){let e=this.layers;if(!e||!this.ctx||this.ctx.state!==`running`)return null;let t=this.ctx.outputLatency||this.ctx.baseLatency||0;return(this.ctx.currentTime-e.t0-t)*e.bpm/60}async ambience(e,t=.5){if(!this.ctx||this.ambN===e)return;this.ambN=e;let n=e&&await this.get(`a_`+e);if(this.ambN!==e)return;let r=this.ctx.currentTime;if(this.amb&&=(this.amb.g.gain.setTargetAtTime(0,r,.5),this.amb.s.stop(r+3),null),!n)return;let i=this.ctx.createBufferSource();i.buffer=n,i.loop=!0,i.loopStart=T4,i.loopEnd=n.duration-T4;let a=this.ctx.createGain();a.gain.value=0,a.gain.setTargetAtTime(t,r,1),i.connect(a),a.connect(this.ambG),i.start(0,T4),this.amb={s:i,g:a}}async roll(e){if(!this.ctx)return;if(!this.rollS){if(this.rollL)return;this.rollL=1;let e=await this.get(`a_roll`);if(!e)return;let t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0,t.loopStart=T4,t.loopEnd=2.25;let n=this.ctx.createGain();n.gain.value=0,t.connect(n),n.connect(this.bus.effects),t.start(0,T4),this.rollS={s:t,g:n}}let t=this.ctx.currentTime;this.rollS.g.gain.setTargetAtTime(e*.5,t,.04),this.rollS.s.playbackRate.setTargetAtTime(.7+e*.6,t,.06)}async say(e){if(!this.ctx)return 0;let t=await this.get(`v_`+e);if(!t)return 0;let n=this.ctx,r=n.currentTime;if(this.voice)try{this.voice.stop()}catch{}let i=n.createBufferSource();i.buffer=t,i.connect(this.bus.voices),i.start(),this.voice=i;let a=this.duck.gain;return a.cancelScheduledValues(r),a.setTargetAtTime(.63,r,.06),a.setTargetAtTime(1,r+t.duration,.25),t.duration}hush(){if(this.voice)try{this.voice.stop()}catch{}}len(e){return w4[`v_`+e]||2}duckAll(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.bus.effects.gain.setTargetAtTime(e?0:this.vol.effects**1.6*.8,t,.05),this.bus.voices.gain.setTargetAtTime(e?0:this.vol.voices**1.6*1.25,t,.05),this.bus.music.gain.setTargetAtTime(this.vol.music**1.6*(e?.3:.95),t,.1)}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}},i3={left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],up:[`ArrowUp`,`KeyW`],down:[`ArrowDown`,`KeyS`],fire:[`Space`,`KeyZ`],slow:[`ShiftLeft`,`KeyX`],lower:[`KeyK`,`KeyC`],bloom:[`KeyE`,`KeyL`],pause:[`Escape`,`KeyP`],left1:[`KeyA`],right1:[`KeyD`],up1:[`KeyW`],down1:[`KeyS`],fire1:[`Space`],slow1:[`ShiftLeft`],lower1:[`KeyF`],bloom1:[`KeyE`],left2:[`ArrowLeft`],right2:[`ArrowRight`],up2:[`ArrowUp`],down2:[`ArrowDown`],fire2:[`Enter`,`Numpad0`],slow2:[`ShiftRight`],lower2:[`Slash`,`Numpad1`],bloom2:[`Period`,`Numpad2`]},a3={fire:[0,7],slow:[6,4],lower:[2,5],bloom:[3,1],pause:[9]},o3=e=>({Space:`Space`,ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,ShiftLeft:`Left Shift`,ShiftRight:`Right Shift`,Escape:`Esc`,Enter:`Enter`,ControlLeft:`Left Ctrl`,ControlRight:`Right Ctrl`,Slash:`/`,Period:`.`,Comma:`,`})[e]||e.replace(/^Key|^Digit/,``),s3=(e,t=``)=>(/054c|sony|dualshock|dualsense/i.test(t)?[`✕`,`○`,`□`,`△`,`L1`,`R1`,`L2`,`R2`,`Create`,`Options`]:[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`])[e]||`Button `+e,c3=class{constructor(e){this.el=e,this.down=new Set,this.dev=`keys`,this.keys=structuredClone(i3),this.pad=structuredClone(a3),this.mouse={x:null,y:null,fire:!1,live:!1,lower:!1},this.touch=null,this.lowerT=!1,this.menu=[],this.onDevice=()=>{},this.capture=null,this.padPrev={},this.auto=!0,this.sens=1.25,this.rep=0,this.playing=!1,this.buf=0,this.hold=!1,this.holdOn=!1,this.oneHand=!1,addEventListener(`keydown`,e=>{if(this.capture){e.preventDefault();let t=this.capture;this.capture=null,t(e.code===`Escape`?null:e.code,`key`)}else e.target.tagName!==`INPUT`&&(/^(Arrow|Space|Tab|Backspace|Enter)/.test(e.code)&&e.preventDefault(),(!e.repeat||/^Arrow/.test(e.code))&&this.nav(e.code,e.repeat),e.repeat||(this.down.add(e.code),this.setDev(`keys`),this.mouse.live=!1,this.keys.fire.includes(e.code)&&(this.buf=.12,this.holdOn=!this.holdOn)))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>{this.down.clear(),this.mouse.fire=this.mouse.lower=!1,this.touch=null,this.lowerT=!1}),addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(Math.abs(e.movementX)+Math.abs(e.movementY)<1||(this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.live=!0,this.dev!==`mouse`&&this.setDev(`mouse`)))}),e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`touch`){if(this.setDev(`touch`),this.touch)this.lowerId=t.pointerId,this.lowerT=!0;else{this.touch={id:t.pointerId,x:t.clientX,y:t.clientY,dx:0,dy:0};try{e.setPointerCapture(t.pointerId)}catch{}}}else{if(this.setDev(`mouse`),this.mouse.x=t.clientX,this.mouse.y=t.clientY,t.button===2){this.mouse.lower=!0,t.preventDefault();return}if(t.button===1){this.tapBloom=!0,t.preventDefault();return}this.mouse.live=!0,this.mouse.fire=!0}t.preventDefault()}),e.addEventListener(`pointermove`,e=>{this.touch&&e.pointerId===this.touch.id&&(this.touch.dx+=e.clientX-this.touch.x,this.touch.x=e.clientX,this.touch.dy+=e.clientY-this.touch.y,this.touch.y=e.clientY)});let t=e=>{e.pointerType===`touch`?(this.touch&&e.pointerId===this.touch.id&&(this.touch=null),e.pointerId===this.lowerId&&(this.lowerT=!1,this.lowerId=null)):e.button===2?this.mouse.lower=!1:this.mouse.fire=!1};addEventListener(`pointerup`,t),addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault())}setDev(e){this.dev!==e&&(this.dev=e,this.onDevice(e))}nav(e,t){let n={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,KeyW:`up`,KeyS:`down`,KeyA:`left`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`,KeyR:`retry`,KeyQ:`prev`,KeyE:`next`}[e];this.keys.pause.includes(e)?t||this.menu.push(this.playing||!n?`pause`:n):n&&(!t||n!==`ok`&&n!==`back`)&&this.menu.push(n)}pads(){return navigator.getGamepads?[...navigator.getGamepads()].filter(e=>e&&e.connected):[]}poll(e){this.buf=Math.max(0,this.buf-e);for(let t of this.pads()){let n=this.padPrev[t.index]||={b:[],t:0,d:null},r=t.buttons.map(e=>e.pressed);r.forEach((e,t)=>{if(e&&!n.b[t]){if(this.setDev(`pad`),this.capture){let e=this.capture;this.capture=null,e(t,`pad`);return}t===0&&this.menu.push(`ok`),t===1&&!this.playing&&this.menu.push(`back`),this.pad.pause.includes(t)&&this.menu.push(`pause`),t===3&&this.menu.push(`retry`),t===4&&this.menu.push(`prev`),t===5&&this.menu.push(`next`),this.pad.fire.includes(t)&&(this.buf=.12,this.holdOn=!this.holdOn)}}),n.b=r;let i=t.axes[0]||0,a=t.axes[1]||0,o=r[12]||a<-.6?`up`:r[13]||a>.6?`down`:r[14]||i<-.6?`left`:r[15]||i>.6?`right`:null;o&&(o===n.d?(n.t-=e,n.t<=0&&(this.menu.push(o),n.t=.11)):(this.menu.push(o),n.t=.38,this.setDev(`pad`))),n.d=o}}padMove(e){let t=e=>Math.abs(e)<.16?0:Math.sign(e)*Math.min(1,(Math.abs(e)-.16)/.72),n=t(e.axes[0]||0),r=-t(e.axes[1]||0),i=e.buttons;return i[14]?.pressed&&(n=-1),i[15]?.pressed&&(n=1),i[12]?.pressed&&(r=1),i[13]?.pressed&&(r=-1),[n,r]}any(e){return!!e&&e.some(e=>this.down.has(e))}read(e,t,n,r,i){let a={x:0,y:0,slow:!1,fire:!1,lower:!1,bloom:!1,tx:null,ty:null},o=t>1,s=this.keys,c=o?e?`2`:`1`:``;a.x=+!!this.any(s[`right`+c])-!!this.any(s[`left`+c]),a.y=+!!this.any(s[`up`+c])-!!this.any(s[`down`+c]),a.slow=this.any(s[`slow`+c]),a.fire=this.any(s[`fire`+c]),a.lower=this.any(s[`lower`+c]),a.bloom=this.any(s[`bloom`+c]);let l=this.pads(),u=o?l.length>1?l[e]:e===1?l[0]:null:l[0];if(u){let[e,t]=this.padMove(u);(e||t)&&(a.x=e,a.y=t,this.setDev(`pad`));let n=e=>this.pad[e].some(e=>u.buttons[e]?.pressed);n(`fire`)&&(a.fire=!0),n(`slow`)&&(a.slow=!0),n(`lower`)&&(a.lower=!0),n(`bloom`)&&(a.bloom=!0)}if(e===0){if((a.x||a.y)&&(this.mouse.live=!1),!o&&this.mouse.live&&this.mouse.x!==null&&this.dev===`mouse`&&([a.tx,a.ty]=r(this.mouse.x,this.mouse.y)),this.mouse.fire&&(a.fire=!0),(this.mouse.lower||this.lowerT)&&(a.lower=!0),this.touch){let e=this.touch,t=r(e.dx*this.sens,e.dy*this.sens,!0);e.tx=Math.max(i[0],Math.min(i[3],(e.tx??n.x)+t[0])),e.ty=Math.max(i[1],Math.min(i[2],(e.ty??n.y)+t[1])),e.dx=e.dy=0,a.tx=e.tx,a.ty=e.ty,this.auto&&(a.fire=!0)}this.dev===`touch`&&!this.touch&&(a.fire=!1),this.tapBloom&&=(a.bloom=!0,!1),this.buf>0&&(a.fire=!0)}return this.tapLower&&e===0&&(a.lower&&!this.lowWas&&(this.lowOn=!this.lowOn),this.lowWas=a.lower,a.lower=this.lowOn),this.hold&&this.dev!==`touch`&&(a.fire=this.holdOn||a.fire),this.oneHand&&(a.fire=!0),a}rumble(e,t){for(let n of this.pads())n.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.7}).catch?.(()=>{});if(this.dev===`touch`&&navigator.vibrate)try{navigator.vibrate(Math.min(60,t*.3))}catch{}}},l3=1,u3=globalThis.seedship,d3={},f3=async e=>{try{if(u3)return await u3.load(e);let t=localStorage.getItem(`seedshipmeridian.`+e)??null;if(t)return JSON.parse(t);let n=localStorage.getItem(`seedshipmeridian.`+e+`.bak`);return n?JSON.parse(n):null}catch{try{return JSON.parse(localStorage.getItem(`seedshipmeridian.`+e+`.bak`))}catch{return d3[e]||null}}},p3=async(e,t)=>{d3[e]=t;try{if(u3)return await u3.save(e,t);let n=`seedshipmeridian.`+e,r=localStorage.getItem(n);return r&&localStorage.setItem(n+`.bak`,r),localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},m3=()=>({kills:0,bestMult:1,pods:0,blooms:0,oil:0,pluck:0,graze:0,hits:0,arkHits:0,pairs:0,twofer:0,pairRow:0,clean:0,cut:0,seen:{},count:{},boss:{},neat:0,dryZones:0,oneCredit:0,finish:{},rush:0,attack:0,pasture:0,loop:0,best:0,time:0,runs:0}),h3=()=>({v:l3,made:Date.now(),at:Date.now(),stats:m3(),goals:[],zones:[`moss`],check:null,load:{mode:`story`,diff:`normal`,arm:`pip`,charm:`none`,players:1,zone:`moss`},seenIntro:!1,done:!1}),g3={v:l3,quality:`auto`,music:.8,effects:.85,voices:1,menus:.7,shake:1,flash:1,safe:0,core:1,subs:1,subSize:1,auto:1,hints:1,marks:1,speed:1,bright:1,dim:1,sens:1.25,hold:0,tapLower:0,oneHand:0,display:`full`,uncap:0,keys:null,pad:null,slot:0,fps:0,scores:{story:[],endless:[],rush:[],attack:[],pasture:[]},name:`OMA`};function _3(e,t){if(!e)return t();let n=t();for(let t in n)e[t]===void 0&&(e[t]=n[t]);if(e.stats){let t=m3();for(let n in t)e.stats[n]===void 0&&(e.stats[n]=t[n])}return e.v=l3,e}var v3=class{async load(){return this.set=_3(await f3(`settings`),()=>structuredClone(g3)),this.slots=await Promise.all([0,1,2].map(e=>f3(`slot`+(e+1)))),this.slots=this.slots.map(e=>e&&_3(e,h3)),this.slots[this.set.slot]||(this.slots[this.set.slot]=null),this}get slot(){return this.slots[this.set.slot]||=h3()}async put(){this.slot.at=Date.now(),await p3(`slot`+(this.set.slot+1),this.slot),await p3(`autosave`,this.slot)}async putSet(){await p3(`settings`,this.set)}async wipe(e){this.slots[e]=null,await p3(`slot`+(e+1),null)}merge(e,t={}){let n=this.slot.stats,r=e._was||={};for(let t of[`kills`,`pods`,`blooms`,`oil`,`pluck`,`graze`,`hits`,`arkHits`,`pairs`,`twofer`,`clean`,`cut`,`neat`,`dryZones`])n[t]+=(e[t]||0)-(r[t]||0),r[t]=e[t]||0;for(let t of[`count`,`boss`]){let i=r[t]||={};for(let r in e[t])n[t][r]=(n[t][r]||0)+e[t][r]-(i[r]||0),i[r]=e[t][r]}n.bestMult=Math.max(n.bestMult,e.bestMult||1),n.pairRow=Math.max(n.pairRow,e.pairRow||0),Object.assign(n.seen,e.seen);for(let e in t)n[e]=t[e](n[e]);let i=[];for(let e of h)!this.slot.goals.includes(e[0])&&e[3](n)&&(this.slot.goals.push(e[0]),i.push(e));return i}unlock(e){e&&!this.slot.zones.includes(e)&&this.slot.zones.push(e)}has(e){return!e||this.slot.stats.boss[l[e]]>0}rank(e,t){let n=this.set.scores[e]||=[];return t>0?n.filter(n=>e===`rush`?n.t<t:n.s>=t).length:99}score(e,t){let n=this.set.scores[e]||=[];n.push(t),n.sort((t,n)=>e===`rush`?t.t-n.t:n.s-t.s),n.length=Math.min(n.length,10),this.putSet()}},y3=(e,t=document)=>t.querySelector(e),b3=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),x3=e=>Math.round(e).toLocaleString(`en-US`),S3=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,C3=e=>`./ui/${e}.jpg`,w3=e=>`./ui/i_${e}.webp`,T3=e=>`./ui/p_${e}.webp`,E3=`viewBox="0 0 64 64" aria-hidden="true"`,e6={none:`<svg ${E3}><path d="M32 6v10M32 16c12 0 14 16 2 18-8 1-6 9 0 9" fill="none" stroke="#c79a4a" stroke-width="5"/></svg>`,flask:`<svg ${E3}><path d="M25 6h14v14l13 30v8H12v-8l13-30z" fill="#dff1ee55" stroke="#fff4dc" stroke-width="3"/><path d="M19 38h26l6 13v5H13v-5z" fill="#f2a92c"/><path d="M23 6h18v6H23z" fill="#a8693a"/></svg>`,whistle:`<svg ${E3}><path d="M6 24h34v8h18v-10H40v-4H6z" fill="#e8c67c"/><circle cx="20" cy="38" r="15" fill="#c79a4a"/><circle cx="20" cy="38" r="6" fill="#2a1c10"/><path d="M44 8l5-5M52 12l7-3" stroke="#fff4dc" stroke-width="3"/></svg>`,basket:`<svg ${E3}><path d="M4 26h56l-8 30H12z" fill="#c9945a"/><path d="M4 26h56v6H4zM9 38h46v5H9zM12 49h40v5H12z" fill="#7a4e2c"/><path d="M8 26L32 4l24 22" fill="none" stroke="#e8c890" stroke-width="3"/></svg>`,magnet:`<svg ${E3}><path d="M10 10v22a22 22 0 0 0 44 0V10H40v22a8 8 0 0 1-16 0V10z" fill="#F0643C"/><path d="M10 10h14v10H10zM40 10h14v10H40z" fill="#fff4dc"/></svg>`,petal:`<svg ${E3}>${[0,72,144,216,288].map(e=>`<path d="M32 32C20 22 22 6 32 4c10 2 12 18 0 28z" fill="#ff9cbc" transform="rotate(${e} 32 32)"/>`).join(``)}<circle cx="32" cy="32" r="7" fill="#f2a92c"/></svg>`},t6=`<svg viewBox="0 0 64 64">${Array.from({length:6},(e,t)=>`<path class="pt" d="M32 32C22 23 23 8 32 5c9 3 10 18 0 27z" transform="rotate(${t*60} 32 32)"/>`).join(``)}<circle cx="32" cy="32" r="6" fill="#f2a92c"/></svg>`,n6=`<svg ${E3}><path d="M32 2v14M32 16L10 34M32 16l22 18" stroke="#fff4dc" stroke-width="3" fill="none"/><path d="M6 34h52l-7 24H13z" fill="#c9945a"/><path d="M6 34h52v6H6zM11 46h42v5H11z" fill="#7a4e2c"/></svg>`,r6=(e,t,n,r,i,a)=>`<button class="dw ${a?`big`:``}" data-f data-id="${e}" data-a="${t}"><span class="in"><img class="${/i_/.test(i)?`a`:``}" src="${i}" alt=""></span><span class="fr"><span class="lb">${n}${r?`<small>${b3(r)}</small>`:``}</span><i class="pull"></i></span></button>`,i6=`<div class="logo">Seedship<br><i>Meridian</i></div>`,a6={story:[`Story`,`Five worlds and an ending`,`z_moss`],endless:[`Endless`,`Round again, and the sun gets quicker`,`z_ember`],rush:[`Boss rush`,`All ten, against the clock`,`m_rush`],attack:[`Score attack`,`Three minutes in orbit`,`m_attack`],pasture:[`Long pasture`,`Only landings, only animals`,`m_pasture`],practice:[`Practice`,`Any place you have reached`,`z_isles`]},o6=class{constructor(e){this.app=e,this.el=y3(`#ui`),this.hud=y3(`#hud`),this.f=null,this.mem={},this.name=null,this.radQ=[],this.t=0,this.el.addEventListener(`click`,e=>{let t=e.target.closest(`[data-f]`);if(!t)return;let n=e.target.closest(`[data-d]`);this.focus(t,!0),this.act(t,n?+n.dataset.d:+!!t.dataset.s)}),this.el.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=e.target.closest(`[data-f]`);t&&t!==this.f&&this.focus(t)}),this.hud.innerHTML=`<div class="top"><div class="bn"></div><div class="bar"><i></i></div></div><div class="ban"></div><div class="slip"></div><div class="rad"><img alt=""><p></p></div><div class="rt"></div><div class="dock"><div class="slots"></div><div class="tube"><div class="oil"></div><div class="g"></div><div class="sh"></div></div><div class="num"><div class="sc">0</div><div class="mx"></div></div></div><div class="blm" role="button" aria-label="Full Bloom">${t6}<span></span></div><div class="tb" role="button" aria-label="Lower the landing craft">${n6}</div><div class="btn" role="button" aria-label="Pause"><i></i><i></i></div><div class="fps"></div>${`<div class="pop"></div>`.repeat(14)}`;let t=e=>y3(e,this.hud);this.h={sc:t(`.sc`),mx:t(`.mx`),bn:t(`.bn`),bar:t(`.bar`),bf:t(`.bar i`),ban:t(`.ban`),slip:t(`.slip`),rad:t(`.rad`),radI:t(`.rad img`),radP:t(`.rad p`),rt:t(`.rt`),slots:t(`.slots`),tube:t(`.tube`),oil:t(`.oil`),blm:t(`.blm`),bt:t(`.blm span`),pt:[...this.hud.querySelectorAll(`.pt`)],tb:t(`.tb`),fps:t(`.fps`)},this.popEl=[...this.hud.querySelectorAll(`.pop`)].map(e=>({e,t:0})),t(`.btn`).addEventListener(`click`,()=>e.pause(!0));let n=()=>e.input;this.h.blm.addEventListener(`pointerdown`,e=>{n().tapBloom=!0,e.stopPropagation()});let r=this.h.tb;r.addEventListener(`pointerdown`,e=>{n().lowerT=!0,r.classList.add(`on`),r.setPointerCapture?.(e.pointerId),e.preventDefault(),e.stopPropagation()});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(e,()=>{n().lowerT=!1,r.classList.remove(`on`)});this.hud.style.display=`none`}show(e,t,n=``,r={}){this.name=e,this.back=r.back,this.el.innerHTML=`<div class="scr ${n}" data-n="${e}">${t}</div>${r.hint===!1?``:this.hint(r.hint)}`,this.up=r.up,this.hl=r.hint;let i=this.items(),a=this.mem[e];this.f=null;let o=r.focus&&y3(r.focus,this.el)||i.find(e=>e.dataset.id&&e.dataset.id===a)||i[0];o&&this.focus(o,!0,!0)}hint(e){let t=this.app.input.pads()[0]?.id||``,n=this.app.input.dev===`pad`?[s3(0,t),s3(1,t)]:[`Enter`,`Esc`];return`<div class="hint"><span><kbd>${n[0]}</kbd>${e||`Open`}</span>${this.back===null||!this.back&&this.name===`title`?``:`<span><kbd>${n[1]}</kbd>Back</span>`}</div>`}hide(){this.el.innerHTML=``,this.name=null,this.f=null}items(){return[...this.el.querySelectorAll(`[data-f]`)].filter(e=>e.offsetParent!==null)}focus(e,t,n){this.f!==e&&(this.f?.classList.remove(`on`),this.f=e,e.classList.add(`on`),e.dataset.id&&(this.mem[this.name]=e.dataset.id),t||this.app.sound.play(`uiMove`,{bus:`menus`}),n||e.scrollIntoView?.({block:`nearest`,inline:`nearest`}),this.up?.(e))}act(e,t){e.classList.contains(`off`)?this.app.sound.play(`uiNo`,{bus:`menus`}):(this.app.sound.play(e.dataset.s?`uiSlide`:`uiOk`,{bus:`menus`}),this.app.do(e.dataset.a,e,t))}nav(e){if(!this.name)return!1;if(e===`back`)return this.back?(this.app.sound.play(`uiBack`,{bus:`menus`}),this.back(),!0):!1;let t=this.f,n=this.items();if(e===`prev`||e===`next`){let t=[...this.el.querySelectorAll(`.tabs [data-f]`)];if(t.length){let n=t.findIndex(e=>e.classList.contains(`sel`));this.act(t[(n+(e===`next`?1:t.length-1))%t.length],0)}return!0}if(!t)return n[0]&&this.focus(n[0]),!0;if(e===`ok`)return this.act(t,+!!t.dataset.s),!0;if(t.dataset.s&&(e===`left`||e===`right`))return this.act(t,e===`left`?-1:1),!0;if(![`up`,`down`,`left`,`right`].includes(e))return!1;let r=t.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=null,s=1e9;for(let c of n)if(c!==t){let t=c.getBoundingClientRect(),n=t.left+t.width/2-i,l=t.top+t.height/2-a,[u,d]=e===`up`?[-l,n]:e===`down`?[l,n]:e===`left`?[-n,l]:[n,l];if(u<4)continue;let f=e===`up`||e===`down`?Math.max(0,Math.max(t.left-r.right,r.left-t.right)):Math.max(0,Math.max(t.top-r.bottom,r.top-t.bottom)),p=u+f*3+Math.abs(d)*.25;if((e===`left`||e===`right`)&&f>4)continue;p<s&&(s=p,o=c)}return o&&this.focus(o),!0}tick(e){this.t+=e;for(let t of this.popEl)t.t>0&&(t.t-=e,t.e.style.transform=`translate(-50%,${-50-(1-t.t/.8)*130}%)`,t.e.style.opacity=Math.max(0,Math.min(1,t.t*3)))}loading(){this.el.innerHTML=`<div class="scr load">${i6}<div class="fills">${`<i></i>`.repeat(20)}</div><p>Opening the cabinet</p></div>`}progress(e){this.el.querySelectorAll(`.fills i`).forEach((t,n)=>t.classList.toggle(`l`,n<e*20))}title(e){let t=this.app.save.slot,n=t.check,r=t.stats.seen,i=o.filter(e=>r[e]).length,a=o.find(e=>r[e])||`tuffet`,s=[[`watch`,`watch`,`New trip`,`Mode, seeds, a friend`,T3(`pip`)],[`cabinet`,`cabinet`,`Cabinet`,`${i} of 20 kinds home`,w3(a)],[`goals`,`goals`,`Labels`,`${t.goals.length} of ${h.length} earned`,C3(`m_labels`)],[`scores`,`scores`,`High scores`,`Kept on this device`,C3(`m_attack`)],[`settings`,`settings`,`Settings`,`Picture, sound, keys`,C3(`z_glass`)],[`slots`,`slots`,`Save slots`,`Using slot ${this.app.save.set.slot+1}`,C3(`z_ice`)],[`help`,`help`,`How to play`,`And who made it`,T3(`oma`)],...globalThis.seedship?.quit?[[`quit`,`quit`,`Leave`,`Close the game`,T3(`latch`)]]:[]];this.show(`title`,`${i6}<div class="case" style="margin-top:1em;width:min(35em,100%)"><div class="menu">${r6(`play`,`play`,e?`Begin`:n?`Carry on`:`Play`,e?`One button, straight in`:n?`${p[n.zone].name}${n.loop?`, trip ${n.loop+1}`:``}`:`The story, five worlds`,C3(`z_`+(n?n.zone:`moss`)),1)}${s.map(e=>r6(...e)).join(``)}</div></div>`,`shade`,{back:null})}watch(){let e=this.app.save.slot.load,t=this.app.save,n=this.app.unlockAll,r=t.slot.goals.length,a=(e,t)=>e===t?`sel`:``,o=(e,t,n,r,i,a,o,s)=>`<button class="card ${s?`sq`:``} ${n} ${o?`off`:``}" data-f data-id="${e}" data-a="${t}">${r}<b>${i}</b><small>${a}</small></button>`,s=e=>`<img src="${e}" alt="">`;this.show(`watch`,`<div class="row" style="align-items:center"><h1>New trip</h1><span class="sp"></span><button class="b go" data-f data-id="go" data-a="go">Set off</button></div><h3>What kind of trip</h3><div class="cards">${Object.entries(a6).map(([t,[n,r,i]])=>o(`m`+t,`mode:`+t,a(e.mode,t),s(C3(i)),n,r)).join(``)}</div>${e.mode===`practice`||e.mode===`attack`?`<h3>Where</h3><div class="cards">${Te.map(r=>{let i=t.slot.zones.includes(r)||n;return o(`z`+r,`zone:`+r,a(e.zone,r),s(C3(`z_`+r)),p[r].name,i?p[r].sub:`Not reached yet`,!i)}).join(``)}</div>`:``}<h3>How hard</h3><div class="cards">${Object.entries(Ta).map(([t,n])=>o(`d`+t,`diff:`+t,a(e.diff,t),s(C3(`d_`+t)),n.name,n.note)).join(``)}</div><h3>What you shoot</h3><div class="cards">${Object.entries(xl).map(([r,i])=>{let c=n||t.has(i.unlock);return o(`l`+r,`arm:`+r,a(e.arm,r),s(C3(`a_`+r)),i.name,c?i.note:`Finish ${p[i.unlock].name} first`,!c)}).join(``)}</div>
      <h3>On the hook</h3><div class="cards six">${Object.entries(i).map(([t,i])=>{let s=n||r>=i.unlock;return o(`c`+t,`charm:`+t,a(e.charm,t),`<div class="ic">${e6[t]}</div>`,i.name,s?i.note:`Earn ${i.unlock} labels`,!s,1)}).join(``)}</div><h3>Who is flying</h3><div class="cards" style="grid-template-columns:repeat(2,minmax(0,16em))">${[[`1`,`Oma`,`One player`,[`oma`]],[`2`,`Oma and Pip`,`Two players, one screen`,[`oma`,`pip`]]].map(([t,n,r,i])=>o(`p`+t,`players:`+t,a(String(e.players),t),`<div class="ic"><span>${i.map(e=>`<img src="${T3(e)}" alt="" style="height:7.4em">`).join(``)}</span></div>`,n,r)).join(``)}</div>`,`full`,{back:()=>this.app.toTitle(),hint:`Choose`,focus:this.mem.watch?null:`[data-id=go]`})}cabinet(){let e=this.app.save.slot.stats;this.show(`cabinet`,`<h1>The cabinet</h1><div class="row" style="margin-top:1em;align-items:flex-start;flex-wrap:wrap-reverse"><div class="case" style="flex:3 1 24em"><div class="cab">${o.map(t=>{let n=a[t],r=e.seen[t];return`<button class="cd ${r?``:`no`} ${n.rare?`rare`:``}" data-f data-id="${t}" data-a="call:${t}">${r?`<img class="m2" src="${w3(t)}" alt="">`:``}<img src="${w3(t)}" alt=""><span class="n">${r?n.name:n.rare?`Rare`:`?`}</span></button>`}).join(``)}</div></div><div class="panel" id="gi" style="flex:1 1 15em"></div></div>`,`full`,{back:()=>this.app.toTitle(),hint:`Hear it`,up:t=>{let n=t.dataset.id,r=a[n],i=e.seen[n];y3(`#gi`,this.el).innerHTML=`<img src="${w3(n)}" alt="" style="width:min(100%,12em);display:block;margin:0 auto;${i?``:`filter:brightness(0) opacity(.4)`}"><h2>${i?r.name:`Not home yet`}</h2><p>${p[r.z].name}${r.rare?`. Rare`:``}</p><p>${b3(r.tip)}.</p>${i?`<p style="color:var(--leaf)">${e.count[n]||1} pair${(e.count[n]||1)>1?`s`:``} saved</p>`:``}`}})}goals(){let e=this.app.save.slot.goals;this.show(`goals`,`<div class="row" style="align-items:baseline"><h1>Labels</h1><p>${e.length} of ${h.length} earned</p></div><div class="lab" style="margin-top:1em">${h.map((t,n)=>`<button class="pn ${e.includes(t[0])?`l`:``}" data-f data-id="g${n}" data-a="none"><b>${b3(t[1])}</b><small>${b3(t[2])}</small></button>`).join(``)}</div>`,`full`,{back:()=>this.app.toTitle(),hint:`Look`})}scores(e=`story`,t){let n=this.app.save.set.scores[e]||[];this.show(`scores`,`<h1>High scores</h1><div class="tabs">${[`story`,`endless`,`rush`,`attack`,`pasture`].map(t=>`<button class="b ${t===e?`sel`:``}" data-f data-id="t${t}" data-a="scores:${t}">${a6[t][0]}</button>`).join(``)}</div><div class="panel" style="max-width:48em"><table><tr><th></th><th>Name</th><th>${e===`rush`?`Time`:`Score`}</th><th>Reached</th><th></th></tr>${Array.from({length:10},(r,i)=>{let a=n[i];return`<tr class="${t&&a===t?`me`:``}"><td>${i+1}</td><td>${a?b3(a.n):``}</td><td>${a?e===`rush`?S3(a.t):x3(a.s):`&nbsp;`}</td><td>${a?b3(a.z||``):``}</td><td>${a?`${Ta[a.d]?.name||``}${a.one?`, one credit`:``}${a.p>1?`, two players`:``}`:``}</td></tr>`}).join(``)}</table></div>`,`full`,{back:()=>this.app.toTitle(),focus:`[data-id=t${e}]`})}slots(){let e=this.app.save;this.show(`slots`,`<h1>Save slots</h1><div class="cards" style="max-width:60em;margin-top:1em">${[0,1,2].map(t=>{let n=e.slots[t],r=n?.check?.zone||n?.zones.at(-1)||`moss`;return`<button class="card ${e.set.slot===t?`sel`:``}" data-f data-id="s${t}" data-a="slot:${t}"><img src="${C3(n?`z_`+r:`m_labels`)}" alt=""><b>Slot ${t+1}</b><small>${n?`${n.stats.pairs} pairs, best ${x3(n.stats.best)}<br>${new Date(n.at).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`})}`:`Empty`}</small></button>`}).join(``)}</div><div class="row" style="margin:1em 0">${[0,1,2].map(t=>e.slots[t]?`<button class="b" data-f data-id="w${t}" data-a="wipe:${t}">Clear slot ${t+1}</button>`:``).join(``)}</div><p>The game saves itself at every place, every landing and every boss.</p>`,`full`,{back:()=>this.app.toTitle(),hint:`Use`})}confirm(e,t,n,r=`Yes`,i=`No`){this.show(`confirm`,`<div class="panel" style="max-width:34em"><h2>${b3(e)}</h2><div class="row" style="margin-top:1.2em;justify-content:center"><button class="b" data-f data-id="n" data-a="no">${i}</button><button class="b" data-f data-id="y" data-a="yes">${r}</button></div></div>`,`full center`,{back:n,focus:`[data-id=n]`}),this.yes=t,this.no=n}help(){let e=this.app.input,t=t=>e.keys[t].map(o3).join(` or `),n=(e,...t)=>`<div class="panel"><h3 style="margin-top:0">${e}</h3>${t.map(e=>`<p>${e}</p>`).join(``)}</div>`;this.show(`help`,`<h1>How to play</h1><div class="cards" style="margin-top:1em;grid-template-columns:repeat(auto-fit,minmax(min(16em,100%),1fr))">${n(`Fly and fire`,`Keys: ${t(`left`)}, ${t(`right`)}, ${t(`up`)}, ${t(`down`)} to fly, ${t(`fire`)} to fire, ${t(`slow`)} for slow aim.`,`Mouse: move to fly, left button to fire. Touch: drag to fly, it fires by itself. Controller: stick and ${s3(0)}.`)}${n(`Lower the landing craft`,`Hold ${t(`lower`)}, the right mouse button, ${s3(2)} on a controller, or the basket button on a touch screen. Let go and it comes back up.`)}${n(`Pairs`,`Catch one animal and its mate calls. Follow the green thread and catch the second. If you bring a different kind, the first one hops out.`)}${n(`In orbit`,`Keep rocks off the ark and pull limpets off with the basket. Shots bounce off the ark. They only hurt you.`)}${n(`Oil`,`The oil in the tube is your only life. Hits spill it. Drops, jars and pairs fill it.`)}${n(`The sun`,`On the ground the sun comes from the left. Fly right to the hanging ring when you are done.`)}${n(`Full Bloom`,`When the flower is full, press ${t(`bloom`)}, the middle mouse button or ${s3(3)}. Every shot becomes petals and oil.`)}${n(`Made by`,`Produced by Jack Orville Rose Jr.`,`Design, code, planets, models, pictures, music and sounds were made for this game. Letters: Share Tech Mono by Carrois Apostrophe and IBM Plex Sans by IBM, SIL Open Font License. Drawn with three.js, MIT. Voices made with Kokoro, Apache 2.0.`)}</div><div class="row" style="margin-top:1em"><button class="b" data-f data-id="b" data-a="title">Back</button></div>`,`full`,{back:()=>this.app.toTitle()})}settings(e=`picture`,t){this.sTab=e,t&&(this.sFrom=t);let n=this.app.save.set,r=this.app.input,i=globalThis.seedship,a=(e,t,n,r)=>`<button class="k" data-f data-s="1" data-id="${e}" data-a="set:${e}"><span>${t}${r?`<small>${r}</small>`:``}</span><span class="v"><span class="ar" data-d="-1">‹</span>${n}<span class="ar" data-d="1">›</span></span></button>`,o=(e,t,n,r)=>a(e,t,Array.from({length:10},(e,t)=>`<i class="${t<Math.round(n*10)?`l`:``}"></i>`).join(``),r),s=e=>e?`On`:`Off`,c=(e,t,n,r)=>`<button class="k" data-f data-id="${e}" data-a="${e}"><span>${t}${r?`<small>${r}</small>`:``}</span><span class="v">${n}</span></button>`,l={left:`Left`,right:`Right`,up:`Up`,down:`Down`,fire:`Fire`,slow:`Slow aim`,lower:`Lower the craft`,bloom:`Full Bloom`,pause:`Pause`},u={picture:a(`quality`,`Picture`,{auto:`Automatic`,ultra:`4K`,high:`1440p`,medium:`1080p`,low:`Laptop`}[n.quality],`Automatic keeps things smooth by itself`)+(i?a(`display`,`Window`,{full:`Full screen`,border:`Borderless`,win:`Window`}[n.display])+a(`uncap`,`Frame rate`,n.uncap?`No limit`:`Match the screen`,`Starts the next time you open the game`):a(`fullscreen`,`Full screen`,s(document.fullscreenElement)))+o(`bright`,`Brightness`,(n.bright-.6)/.8)+o(`dim`,`Darken the view behind heavy fire`,n.dim)+a(`fps`,`Show frame rate`,s(n.fps)),sound:o(`music`,`Music`,n.music)+o(`effects`,`Effects`,n.effects)+o(`voices`,`Voices`,n.voices)+o(`menus`,`Menus`,n.menus),keys:Object.keys(l).map(e=>c(`bind:`+e,l[e],r.keys[e].map(o3).join(`, `))).join(``)+[`1`,`2`].flatMap(e=>[`left`,`right`,`up`,`down`,`fire`,`lower`,`bloom`].map(t=>c(`bind:`+t+e,`Player ${e}: ${l[t].toLowerCase()}`,r.keys[t+e].map(o3).join(`, `),`When two play`))).join(``)+[`fire`,`lower`,`bloom`,`slow`,`pause`].map(e=>c(`pad:`+e,`Controller: `+l[e].toLowerCase(),r.pad[e].map(e=>s3(e)).join(`, `))).join(``)+c(`resetkeys`,`Put all keys back`,``)+o(`sens`,`Touch speed`,(n.sens-.5)/1.5),help:a(`auto`,`Touch fires by itself`,s(n.auto))+a(`hold`,`Fire button`,n.hold?`Tap on, tap off`:`Hold`)+a(`tapLower`,`Landing craft button`,n.tapLower?`Tap down, tap up`:`Hold`)+a(`oneHand`,`Always firing`,s(n.oneHand),`Play with one hand`)+o(`speed`,`Game speed`,(n.speed-.5)*2,`Slower is fine. Everything still counts.`)+o(`shake`,`Screen shake`,n.shake)+o(`flash`,`Flashes`,n.flash)+a(`safe`,`Shot colors`,n.safe?`High contrast`:`Normal`,`Every kind also has its own shape`)+a(`core`,`Show my hit area`,s(n.core))+a(`marks`,`Thread to the mate`,s(n.marks))+a(`hints`,`Hints from Pip`,s(n.hints))+a(`subs`,`Subtitles`,s(n.subs))+a(`subSize`,`Subtitle size`,{1:`Normal`,1.25:`Large`,1.5:`Huge`}[n.subSize])};this.show(`settings`,`<h1>Settings</h1><div class="tabs">${[[`picture`,`Picture`],[`sound`,`Sound`],[`keys`,`Controls`],[`help`,`Help`]].map(([t,n])=>`<button class="b ${t===e?`sel`:``}" data-f data-id="t${t}" data-a="settings:${t}">${n}</button>`).join(``)}</div><div style="display:grid;gap:.4em;max-width:46em">${u[e]}</div>`,`full`,{back:()=>this.sFrom===`pause`?this.app.pauseMenu():this.app.toTitle(),hint:`Change`,focus:/^t/.test(this.mem.settings||`t`)&&this.mem.settings!==`tapLower`?`[data-id=t${e}]`:null})}pause(){this.show(`pause`,`<h1>Paused</h1><div class="case" style="margin-top:1em;width:min(27em,100%)"><div class="menu one">${r6(`resume`,`resume`,`Back to it`,``,C3(`m_attack`))}${r6(`st`,`settings:help`,`Settings`,`Sound, keys, help`,C3(`z_glass`))}${r6(`re`,`restart`,`Try this part again`,``,C3(`m_pasture`))}${r6(`leave`,`leave`,`Leave to the title`,`Your place is kept`,T3(`pip`))}</div></div>`,`shade`,{back:()=>this.app.pause(!1)})}over(e){this.show(`over`,`<h1>Out of oil</h1><p class="t" style="font-size:1.8em">${x3(e.score)}</p><div class="case" style="width:min(27em,100%)"><div class="menu one">${e.cont?r6(`c`,`continue`,`Open a spare flask`,`${e.left} left. The score starts over.`,T3(`oma`)):``}${r6(`r`,`retry`,`Try again`,e.from||``,T3(`pip`))}${r6(`e`,`finish`,`See how it went`,``,C3(`m_labels`))}</div></div>`,`full center`,{back:null})}results(e){this.show(`results`,`<div class="row" style="align-items:center"><h1>${b3(e.title)}</h1><span class="sp"></span><button class="b go" data-f data-id="again" data-a="again">Again</button><button class="b" data-f data-id="t" data-a="title">Title</button></div><div class="row" style="align-items:flex-start;gap:1.2em;margin-top:1em"><div class="panel" style="flex:1 1 19em"><p class="t" style="font-size:2.8em;color:var(--oil)">${e.mode===`rush`&&e.won?S3(e.time):x3(e.score)}</p>${e.best?`<p>A new best.</p>`:``}<table style="margin-top:.6em">${e.rows.map(e=>`<tr><td>${e[0]}</td><td></td><td>${e[1]}</td></tr>`).join(``)}</table>${e.badge?`<p style="margin-top:.8em;color:var(--leaf)">One credit: no spare flask used</p>`:``}</div><div style="flex:2 1 22em">${e.pairs.length?`<div class="case"><div class="cab" style="grid-template-columns:repeat(auto-fill,minmax(5.4em,1fr))">${e.pairs.map(([e,t])=>`<div class="cd"><img class="m2" src="${w3(e)}" alt=""><img src="${w3(e)}" alt=""><span class="n">${a[e].name}${t>1?` x`+t:``}</span></div>`).join(``)}</div></div>`:``}${e.goals.length?`<h3>Labels earned</h3><div class="lab">${e.goals.map(e=>`<div class="pn l"><b>${b3(e[1])}</b><small>${b3(e[2])}</small></div>`).join(``)}</div>`:``}</div></div>`,`full`,{back:()=>this.app.toTitle(),focus:`[data-id=again]`})}initials(e,t){this.iv=e,this.show(`ini`,`<h1>Sign the log</h1><p class="t" style="font-size:1.8em">${t}</p><div class="ini">${[0,1,2].map(t=>`<button class="card" data-f data-s="1" data-id="i${t}" data-a="ini:${t}"><span data-d="1" style="font-size:.4em">▲</span>${e[t]}<span data-d="-1" style="font-size:.4em">▼</span></button>`).join(``)}</div><button class="b go" data-f data-id="ok" data-a="sign">Sign</button>`,`full center`,{back:null,hint:`Change`,focus:`[data-id=ok]`})}warn(e,t){this.el.innerHTML=`<div class="scr center warn"><div class="st"></div><h1>${b3(e)}</h1><p style="font-size:1.4em;text-shadow:0 0 6px #000">${t?`wants a word`:`is in the way`}</p><div class="st"></div></div>`,this.name=null}scene(e,t,n,r){this.el.innerHTML=`<div class="scr scene"><div class="ln ${e===`oma`?``:`r`}"><img src="${T3(r||e)}" alt=""><div><h3>${b3(n)}</h3><p>${b3(t)}</p></div></div></div><div class="hint"><span><kbd>${this.app.input.dev===`pad`?s3(0):`Space`}</kbd>Next</span><span><kbd>${this.app.input.dev===`pad`?s3(1):`Esc`}</kbd>Skip</span></div>`,this.name=null}hudOn(e){if(this.hud.style.display=e?``:`none`,e){this.ls=this.lm=this.lb=this.lo=this.lk=this.lr=this.lp=null;for(let e of[`ban`,`rad`,`slip`])this.h[e].classList.remove(`s`)}}slip(e,t,n,r,i){let o={};for(let e of n)o[e]=(o[e]||0)+1;this.h.slip.innerHTML=`<h2>${b3(e)}</h2><p style="font-size:1.15em">${b3(t)}</p><div class="who">${Object.entries(o).map(([e,t])=>{let n=a[e],o=!r[e];return`<div class="w ${o?`no`:``}"><div><img src="${w3(e)}" alt=""><img src="${w3(e)}" alt=""></div><p><b>${o&&n.rare?`Something rare`:n.name}${t>1?` x${t}`:``}</b>${i?``:`<small>${b3(n.tip)}</small>`}</p></div>`}).join(``)}</div>`,this.h.slip.classList.add(`s`),this.h.ban.classList.remove(`s`)}slipOff(){this.h.slip.classList.remove(`s`)}hudTick(e,t,n,r){let i=this.h;this.ls!==e.score&&(this.ls=e.score,i.sc.textContent=x3(e.score)),this.lm!==e.mult&&(this.lm=e.mult,i.mx.textContent=`x`+e.mult,i.mx.classList.toggle(`s`,e.mult>1),i.mx.classList.remove(`p`),i.mx.offsetWidth,i.mx.classList.add(`p`));let a=e.boss&&!e.boss.dead?e.boss:null,o=a?Math.ceil(a.frac*200):-1;o!==this.lb&&(this.lb=o,i.bar.classList.toggle(`s`,!!a),i.bn.classList.toggle(`s`,!!a),a&&(i.bn.textContent=d[a.id],i.bf.style.width=o/2+`%`));let s=Math.round(e.oil/e.oilMax*500);s!==this.lo&&(this.lo!==null&&this.lo-s>12&&(i.tube.classList.remove(`hit`),i.tube.offsetWidth,i.tube.classList.add(`hit`)),this.lo=s,i.oil.style.width=s/5+`%`,i.tube.classList.toggle(`low`,s<125));let c=e.res,l=c?`${c.saved}/${c.total}/${c.seat?.sp||e.players.map(e=>e.riders[0]?.sp||``).join(``)}`:`o`+e.homeK.length;if(l!==this.lp){this.lp=l;let t=c&&(c.seat?.sp||e.players.find(e=>e.riders[0])?.riders[0].sp);i.slots.innerHTML=c?(t?`<i class="w"><img src="${w3(t)}" alt=""></i>`:``)+Array.from({length:c.total},(e,t)=>`<i class="${t<c.saved?`l`:``}">${t<c.saved?`<img src="${w3(c.got[t])}" alt="">`:``}</i>`).join(``):``}if(e.bloomOn){let t=Math.floor(e.meter/z.bloomNeed*6+1e-6);if(t!==this.lk){this.lk=t,i.blm.classList.add(`s`),i.pt.forEach((e,n)=>e.classList.toggle(`l`,n<t));let e=t>=6;if(i.blm.classList.toggle(`r`,e),e){let e=this.app.input,t=e.dev;i.bt.innerHTML=`<kbd>${t===`pad`?s3(e.pad.bloom[0]):t===`touch`?`Tap`:o3(e.keys.bloom[0])}</kbd>Bloom`,this.app.sound.play(`bloomReady`,{vol:.7})}}}else this.lk!==null&&(this.lk=null,i.blm.classList.remove(`s`,`r`));let u=e.o.mode===`attack`?S3(Math.max(0,e.attackT)):e.o.mode===`rush`?S3(e.rushT):``;if(u!==this.lr&&(this.lr=u,i.rt.textContent=u),n.fps?(this.fa=(this.fa||16)*.95+r*.05,(this.fc=(this.fc||0)+1)%20==0&&(i.fps.textContent=Math.round(1e3/this.fa)+` fps`)):i.fps.textContent&&(i.fps.textContent=``),this.banT>0&&(this.banT-=t,this.banT<=0&&i.ban.classList.remove(`s`)),this.radT>0)this.radT-=t,this.radT<=0&&i.rad.classList.remove(`s`);else if(this.radQ.length){let e=this.radQ.shift();n.subs&&(i.radI.src=T3(e.face||e.who),i.radP.innerHTML=`<b>${b3(e.name)}</b>${b3(e.text)}`,i.rad.classList.add(`s`)),this.radT=e.dur+.25,this.app.sound.play(`tubeOn`,{vol:.4}),this.app.sound.say(e.id)}}banner(e,t,n=2.6){this.h.ban.innerHTML=`<b>${b3(e)}</b><span>${b3(t||``)}</span>`,this.h.ban.classList.add(`s`),this.banT=n}radio(e,t){t&&(this.radQ=[],this.radT=0),this.radQ.length<3&&this.radQ.push(...e)}pop(e,t,n,r){let i=this.popEl.reduce((e,t)=>t.t<e.t?t:e);i.t=r?1.1:.8,i.e.textContent=n,i.e.style.left=e+`px`,i.e.style.top=t+`px`,i.e.style.fontSize=r?`1.7em`:``,i.e.style.color=r?`var(--leaf)`:``}},s6={who:{oma:{name:`Oma Tull`},pip:{name:`Pip`},latch:{name:`Latch`}},scenes:{intro:{lines:[[`oma`,`That sun eats a world a day.`],[`pip`,`And we have twenty empty drawers.`],[`oma`,`Two of every kind, Pip. Always two.`],[`pip`,`I'm the last of my kind, Captain.`],[`oma`,`I know, love. We keep looking.`]]},moss:{lines:[[`pip`,`Moss Moon. The sun's already up.`],[`oma`,`Then we'd better be quick.`]]},glass:{lines:[[`pip`,`Glass Desert. Latch got here first.`],[`oma`,`He takes one of everything. One's no good.`]]},isles:{lines:[[`pip`,`Floating Isles. Mind your head.`],[`oma`,`I always mind my head.`]]},ice:{lines:[[`pip`,`Ice Sea. Oil's thin, Captain.`],[`oma`,`So am I, under the fur.`]]},ember:{lines:[[`pip`,`Ember World. It's nearly gone.`],[`oma`,`Nearly isn't gone.`]]},again:{lines:[[`pip`,`Same worlds, older sun.`],[`oma`,`Same drawers, though.`]]},ending:{lines:[[`oma`,`Grass. Actual grass.`],[`latch`,`I only ever took one. I was one.`],[`pip`,`So was I.`],[`oma`,`Well then. That's two.`],[`pip`,`Are you coming?`],[`latch`,`Yes. I think I am.`]]}},radio:{aim:[[`pip`,`Shoot the rocks before they reach the ark.`]],oil:[[`pip`,`Oil drops. Lower the basket and catch them.`]],limpet:[[`pip`,`Limpets! They drink our oil.`]],limpet2:[[`pip`,`Pull it off with the basket.`]],cover:[[`pip`,`The glass covers the gun. Go round.`]],rocks:[[`pip`,`Tight gaps here. Slow aim helps.`]],bloom:[[`pip`,`Too many shots? Use Full Bloom.`]],last:[[`oma`,`Last world, Pip. Hold on.`]],pod:[[`pip`,`A seed pod. Catch the one you want.`]],ark:[[`pip`,`The ark's hit. We're leaking!`]],hurt:[[`oma`,`Ow. My hat.`]],low:[[`pip`,`Oil's nearly out!`]],again:[[`oma`,`Again. They're waiting.`]],catch1:[[`pip`,`Got one! Listen, its mate is calling.`]],seat:[[`pip`,`It's waiting. Now find the other one.`]],pair1:[[`oma`,`That's two. That's a pair.`]],mix:[[`pip`,`Wrong mate! The first one hopped out.`]],rare:[[`pip`,`I've never seen one of those!`]],all:[[`oma`,`That's everybody. Up we go.`]],more:[[`pip`,`There are more down there.`]],sun:[[`pip`,`The sun's coming over. Keep right!`]],taken:[[`pip`,`Latch scooped up the one we missed.`]],taken2:[[`latch`,`One is plenty.`]],latchin:[[`latch`,`I'll have that one, thank you.`]],cut:[[`oma`,`Put it down, Latch.`]],moss_mini:[[`latch`,`One of each. That's the collection.`]],moss_boss:[[`pip`,`That's a garden. It's very cross.`]],moss_done:[[`oma`,`Poor thing only wanted pruning.`]],glass_mini:[[`latch`,`Which one's me? Guess.`]],glass_boss:[[`pip`,`Two lamps, one shutter. Hit the open one.`]],glass_done:[[`pip`,`Four drawers down. His hold's full of ones.`]],isles_mini:[[`latch`,`Why two? One never leaves you.`]],isles_boss:[[`pip`,`Mind the sails!`]],isles_done:[[`oma`,`He's lonely, that one.`]],ice_mini:[[`latch`,`Leave me my ones!`]],ice_boss:[[`pip`,`It's bigger than the ark!`]],ram:[[`pip`,`It's going to ram us. Hit the head!`]],ramoff:[[`oma`,`Not today.`]],ice_done:[[`pip`,`Captain, I saw his ears. Under the helmet.`]],ember_mini:[[`latch`,`There's nobody left like me!`]],ember_boss:[[`oma`,`Hello, you greedy old thing.`]],ally:[[`latch`,`Captain! I've got your left side.`]],ember_done:[[`pip`,`It's letting go.`]]}},c6=`2026-12-26T04:23:24.974Z`,l6=`Produced by Jack Orville Rose Jr`,u6=new URLSearchParams(location.search).has(`test`),d6=e=>document.querySelector(e),f6=(e,t,n)=>Math.max(t,Math.min(n,e)),p6=e=>new Promise(t=>setTimeout(t,e)),m6=globalThis.seedship;d6(`#stamp`).textContent=`Last updated `+new Date(c6).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`}),new class{constructor(){this.state=`load`,this.last=0,this.left=0,this.w=null,this.fadeV=1,this.bot=null,this.unlockAll=!1,this.lookT=0,this.drop=0}async boot(){this.sound=new r3,this.ui=new o6(this),this.input=new c3(d6(`#c`)),this.save=await new v3().load(),this.ui.loading(),await this.mods();let e=this.save.set;e.keys&&Object.assign(this.input.keys,e.keys),e.pad&&Object.assign(this.input.pad,e.pad),this.input.onDevice=e=>{if(document.body.classList.remove(`keys`,`mouse`,`touch`,`pad`),document.body.classList.add(e),this.ui.name&&this.ui.name!==`confirm`){let e=this.ui.el.querySelector(`.hint`);e&&(e.outerHTML=this.ui.hint(this.ui.hl))}},matchMedia(`(pointer:coarse)`).matches&&this.input.setDev(`touch`);try{this.view=new x4(d6(`#c`)),this.q=this.pickQuality(),this.layout(),addEventListener(`resize`,()=>this.layout()),await this.view.load(this.q,e=>this.ui.progress(e*.9)),this.apply(),this.layout(!0),await this.view.setScene(`moss`,`orbit`)}catch(e){console.error(e),this.ui.el.innerHTML=`<div class="scr full center"><h1>The cabinet would not open</h1><p>${String(e.message||e)}</p></div>`;return}this.ui.progress(1);let t=()=>{this.sound.on?this.sound.ctx?.state===`suspended`&&!this.hidden&&this.state!==`pause`&&this.sound.ctx.resume():this.sound.unlock().then(()=>{this.sound.preload(),this.state===`menu`&&(this.sound.music(`menu`),this.sound.ambience(`orbit`,.4))})};addEventListener(`pointerdown`,t,!0),addEventListener(`keydown`,t,!0),this.wake=t,m6&&t(),document.addEventListener(`visibilitychange`,()=>{this.hidden=document.hidden,document.hidden?(this.state===`play`&&this.pause(!0),this.sound.pause(!0)):this.sound.pause(!1)}),addEventListener(`blur`,()=>{this.state===`play`&&!u6&&this.pause(!0)}),addEventListener(`popstate`,()=>{if(this.state===`play`){this.pause(!0);try{history.pushState(1,``)}catch{}}else if(this.ui.name&&this.ui.back){this.ui.nav(`back`);try{history.pushState(1,``)}catch{}}});try{history.pushState(1,``)}catch{}this.toTitle(),this.fade(0,.7),requestAnimationFrame(e=>{this.last=e,this.frame(e)}),globalThis.__sm=u6?this:{version:c6,credit:l6}}async mods(){try{let e=m6?.mods?await m6.mods():[],t={RULES:z,FOE:s,DIFF:Ta,WAVES:c,BOSS_HP:f,LEVELS:ae,SPECIES:a},n=(e,t)=>{for(let r in t)r===`__proto__`||(t[r]&&typeof t[r]==`object`&&!Array.isArray(t[r])&&e[r]?n(e[r],t[r]):e[r]=t[r])};for(let r of e)for(let e in r)t[e]&&n(t[e],r[e]);this.modN=e.length}catch(e){console.warn(`mods`,e)}}pickQuality(){let e=this.save.set.quality;if(e!==`auto`)return e;if(u6)return new URLSearchParams(location.search).get(`q`)||`low`;let t=matchMedia(`(pointer:coarse)`).matches,n=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`);n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``,e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}return/swiftshader|llvmpipe|basic render/i.test(n)?`low`:t?Math.min(screen.width,screen.height)*devicePixelRatio>1300?`medium`:`low`:/rtx|rx [6-9]\d{3}|radeon pro|apple m[1-9] (max|ultra|pro)/i.test(n)?Math.min(innerWidth,innerHeight)*devicePixelRatio>1500?`ultra`:`high`:/intel|uhd|iris|vega|mali|adreno/i.test(n)?`medium`:`high`}layout(e){let t=this.view.layout(innerWidth,innerHeight,e),n=this.w;if(n){let e=t.W/n.W,r=t.H/n.H;if(Math.abs(e-1)>.001||Math.abs(r-1)>.001){if(n.scene===`orbit`)for(let t of[n.foes,n.bolts,n.shots,n.picks,n.haz])for(let n of t)n.on&&(n.x*=e,n.y*=r,n.cx!==void 0&&(n.cx*=e,n.cy*=r,n.x0*=e,n.y0*=r));for(let t of n.players)n.scene===`orbit`&&(t.x*=e),t.y*=r;Object.assign(n,{W:t.W,H:t.H,hw:t.W/2,k:t.scale})}}}apply(){let e=this.save.set,t=this.view,n=this.input;this.sound.setVol({music:e.music,effects:e.effects,voices:e.voices,menus:e.menus}),t.opt={shake:e.shake,flash:e.flash,safe:e.safe,core:e.core,dim:e.dim,marks:e.marks},t.stage.bright=e.bright,t.stage.auto=e.quality===`auto`&&!u6,n.sens=e.sens,n.auto=!!e.auto,n.hold=!!e.hold,n.tapLower=!!e.tapLower,n.oneHand=!!e.oneHand,document.documentElement.style.setProperty(`--ss`,e.subSize)}fade(e,t=.4){return this.fadeG=e,this.fadeD=t,p6(t*1e3)}async toTitle(){this.state=`menu`,document.body.classList.remove(`playing`),this.ui.hudOn(!1),this.drop=0;let e=this.save.slot;this.ui.title(!e.seenIntro&&!e.check),this.sound.roll(0);let t=this.w;this.w=null,(this.view.scn!==`orbit`||t||this.view.zone!==`moss`)&&await this.view.setScene(`moss`,`orbit`),this.view.home=Object.fromEntries(Object.keys(this.save.slot.stats.seen).map(e=>[e,1])),this.sound.setLevel(0),this.sound.music(`menu`),this.sound.ambience(`orbit`,.4)}pauseMenu(){this.ui.pause()}do(e,t,n){let[r,i]=e.split(`:`),a=this.save,o=a.slot.load,s=()=>{let e=this.ui.el.querySelector(`.scr`)?.scrollTop;this.ui.watch(),this.ui.el.querySelector(`.scr`).scrollTop=e};({play:()=>{let e=a.slot.check;e?this.resume(e):this.start({...o,mode:`story`,zone:`moss`})},watch:()=>this.ui.watch(),go:()=>{a.put(),this.start({...o})},mode:()=>{o.mode=i,s()},zone:()=>{o.zone=i,s()},diff:()=>{o.diff=i,s()},arm:()=>{o.arm=i,s()},charm:()=>{o.charm=i,s()},players:()=>{o.players=+i,s()},cabinet:()=>this.ui.cabinet(),call:()=>this.sound.play(`call_`+i,{bus:`menus`,vol:1.4,gap:.3}),goals:()=>this.ui.goals(),scores:()=>this.ui.scores(i||`story`),settings:()=>this.ui.settings(i||this.ui.sTab||`picture`,this.state===`pause`?`pause`:this.state===`menu`?`title`:null),slots:()=>this.ui.slots(),help:()=>this.ui.help(),title:()=>this.toTitle(),quit:()=>m6?.quit(),slot:()=>{a.set.slot=+i,a.slot,a.putSet(),this.toTitle()},wipe:()=>this.ui.confirm(`Clear slot ${+i+1}? This can't be undone.`,()=>{a.wipe(+i).then(()=>this.ui.slots())},()=>this.ui.slots(),`Clear it`,`Keep it`),yes:()=>this.ui.yes(),no:()=>this.ui.no(),resume:()=>this.pause(!1),leave:()=>this.ui.confirm(this.w?.o.mode===`story`||this.w?.o.mode===`endless`?`Leave? You can carry on from your last landing.`:`Leave this trip?`,()=>{this.bank(),this.sound.duckAll(!1),this.sound.pause(!1),this.toTitle()},()=>this.ui.pause(),`Leave`,`Stay`),restart:()=>{this.sound.duckAll(!1),this.sound.pause(!1),this.retry()},retry:()=>this.retry(),continue:()=>{this.w.carryOn(),this.ui.hide(),this.state=`play`,document.body.classList.add(`playing`),this.sound.theme=null,this.sound.music(this.w.zone,this.w.speed)},finish:()=>this.finish(),again:()=>this.start({...this.runCfg,noIntro:!0}),sign:()=>this.signed(),ini:()=>{let e=this.ui.iv.split(``),t=`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`;e[+i]=t[(t.indexOf(e[+i])+(n||1)+36)%36],this.ui.initials(e.join(``),this.iniS),this.ui.focus(this.ui.el.querySelector(`[data-id=i${i}]`),!0)},set:()=>{let e=a.set,t=(t,r,i,a=10)=>e[t]=f6(Math.round((e[t]+n*(i-r)/a)*1e3)/1e3,r,i),r=t=>e[t]=+!e[t],o=(t,r)=>e[t]=r[(r.indexOf(e[t])+n+r.length)%r.length];i===`quality`?(o(`quality`,[`auto`,`low`,`medium`,`high`,`ultra`]),this.swapQuality()):i===`display`?(o(`display`,[`full`,`border`,`win`]),m6?.display(e.display)):i===`uncap`?r(`uncap`):i===`fullscreen`?(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}),setTimeout(()=>this.ui.name===`settings`&&this.ui.settings(this.ui.sTab),300)):i===`bright`?t(i,.6,1.4):i===`sens`?t(i,.5,2):i===`speed`?t(i,.5,1,5):i===`subSize`?o(i,[1,1.25,1.5]):[`auto`,`hold`,`tapLower`,`oneHand`,`safe`,`core`,`marks`,`hints`,`subs`,`fps`].includes(i)?r(i):t(i,0,1),this.apply(),a.putSet();let s=this.ui.el.querySelector(`.scr`).scrollTop;this.ui.settings(this.ui.sTab),this.ui.el.querySelector(`.scr`).scrollTop=s},bind:()=>{t.querySelector(`.v`).textContent=`Press a key`,this.input.capture=(e,t)=>{e&&t===`key`&&(this.input.keys[i]=[e],a.set.keys=structuredClone(this.input.keys),a.putSet()),this.ui.settings(`keys`)}},pad:()=>{t.querySelector(`.v`).textContent=`Press a button`,this.input.capture=(e,t)=>{t===`pad`&&(this.input.pad[i]=[e],a.set.pad=structuredClone(this.input.pad),a.putSet()),this.ui.settings(`keys`)}},resetkeys:()=>{this.input.keys=structuredClone(i3),this.input.pad=structuredClone(a3),a.set.keys=a.set.pad=null,a.putSet(),this.ui.settings(`keys`)},none:()=>{}})[r]?.()}async swapQuality(){let e=this.pickQuality(),t=this.view;if(e===t.q)return;if(t.q===`low`!=(e===`low`)){this.reload=!0;return}t.q=e,t.stage.setQuality(e),t.stage.setQuality(e);for(let e in t.herds){let n=t.herds[e];t.stage.scene.remove(n.mesh,n.sh),n.g.dispose()}t.herds={},t.fu.msaa=t.stage.q.msaa>0;let n=this.w;t.dropSkies([]),await t.setScene(t.zone,t.scn,{loop:t.loop,res:n?.res}),this.layout(!0)}cfg(e){let t=e.mode===`practice`?`story`:e.mode;return{...this.view.F,mode:t,practice:e.mode===`practice`,zone:Te.indexOf([`story`,`practice`,`attack`].includes(e.mode)&&e.zone||`moss`),diff:e.diff,players:e.players,seed0:e.arm,charm:e.charm,seed:e.seed||Date.now()&0xffffff,bpm:e=>C4[e].bpm,continues:t===`story`||t===`rush`?Ta[e.diff].runs:0,loop:e.loop||0,from:e.from||0}}async start(e){if(this.busy)return;this.busy=!0,this.runCfg={...e,seed:void 0};let t=this.save.slot;this.sound.play(`start`,{bus:`menus`}),this.ui.el.style.pointerEvents=`none`,await this.fade(1,.3),this.ui.hide(),this.ui.el.style.pointerEvents=``;let n=this.cfg(e);n.mode===`story`&&!n.practice&&n.zone===0&&!e.noIntro&&(this.fade(0,.4),await this.playScene(`intro`),t.seenIntro=!0,await this.fade(1,.25)),t.stats.runs++,this.view.home={},this.view.open={},this.w=new nt(n),await this.enterZone(this.w.zone),this.go(),this.busy=!1}async resume(e){if(this.busy)return;this.busy=!0,this.sound.play(`start`,{bus:`menus`}),await this.fade(1,.3),this.ui.hide(),this.runCfg={mode:e.mode,diff:e.diff,arm:e.arm0||`pip`,charm:e.charm,players:e.players,zone:`moss`};let t=this.w=new nt({...this.cfg({mode:e.mode,diff:e.diff,players:e.players,arm:e.arm0||`pip`,charm:e.charm}),zone:Math.max(0,Te.indexOf(e.zone)),loop:e.loop||0,from:e.from||0,continues:e.continues});t.score=e.score,t.used=e.used,t.oil=Math.max(t.oilMax*.7,Math.min(t.oilMax,e.oil)),t.meter=e.meter||0,t.homeK=[...e.home||[]],t.players.forEach(t=>{t.arm=e.arm,t.lvl=e.lvl||1}),Object.assign(t.stat,JSON.parse(JSON.stringify(e.stat||{}))),this.view.home=Object.fromEntries(t.homeK.map(e=>[e,1])),this.view.open={},await this.enterZone(t.zone),this.go(),this.busy=!1}go(){this.state=`play`,document.body.classList.add(`playing`),this.ui.hudOn(!0),this.left=0,this.fade(0,.45),this.input.menu.length=0,this.input.touch=null,this.w&&this.sound.music(this.w.zone,this.w.speed)}retry(){let e=this.save.slot.check,t=this.w?.o;this.bank(),t&&(t.mode===`story`||t.mode===`endless`)&&!t.practice&&e&&e.mode===t.mode?this.resume(e):this.start({...this.runCfg,noIntro:!0})}async enterZone(e){await this.view.setScene(e,`orbit`,{loop:this.w.loop}),this.sound.music(e,this.w.speed),this.sound.ambience(`orbit`,.5),this.view.prewarm()}bank(){let e=this.w;if(!e)return[];let t=this.save.merge(e.stat,{best:t=>Math.max(t,e.o.practice?0:e.score),loop:t=>Math.max(t,e.o.mode===`endless`?e.loop:0),pasture:t=>Math.max(t,e.o.mode===`pasture`?e.stat.pairs:0)});return this.save.put(),t}check(e){let t=this.w;if(![`story`,`endless`].includes(t.o.mode)||t.o.practice){this.goalsNew(this.bank());return}this.save.unlock(t.zone);let n=this.bank(),r=t.players[0];this.save.slot.check={mode:t.o.mode,zone:t.zone,from:e||0,score:t.score,oil:t.oil,arm:r.arm,lvl:r.lvl,arm0:t.o.seed0,diff:t.o.diff,charm:t.o.charm,players:t.o.players,loop:t.loop,continues:t.continues,used:t.used,meter:t.meter,home:t.homeK,stat:JSON.parse(JSON.stringify(t.stat))},this.save.put(),this.goalsNew(n)}goalsNew(e){for(let t of e)(this.earned||=[]).push(t),this.ui.banner(`Label earned`,t[1]+`. `+t[2],2.4),this.sound.play(`goal`,{vol:.7})}pause(e){e&&this.state===`play`?(this.state=`pause`,document.body.classList.remove(`playing`),this.ui.pause(),this.sound.duckAll(!0),this.sound.roll(0)):!e&&this.state===`pause`&&(this.state=`play`,document.body.classList.add(`playing`),this.ui.hide(),this.sound.duckAll(!1),this.left=0,this.input.menu.length=0,this.reload&&(this.reload=!1,this.check0()))}check0(){this.save.putSet()}say(e){let t=s6.radio[e];t&&(![`aim`,`oil`,`limpet`,`limpet2`,`cover`,`rocks`,`bloom`,`pod`,`catch1`,`seat`,`mix`,`more`,`sun`,`ram`].includes(e)||this.save.set.hints)&&this.ui.radio(t.map(([t,n],r)=>({who:t,face:t===`latch`&&e===`ally`?`latchface`:t,text:n,name:s6.who[t].name,id:`${e}_${r}`,dur:this.sound.len(`${e}_${r}`)})))}playScene(e){let t=s6.scenes[e],n=s6.radio[e]?`s`+e:e;return this.state=`scene`,this.ui.hudOn(!1),this.input.menu.length=0,new Promise(e=>{let r=-1,i=i=>{if(r++,i||r>=t.lines.length){this.sceneNext=null,this.sound.hush(),this.ui.hide(),e();return}let[a,o]=t.lines[r];this.ui.scene(a,o,s6.who[a].name,a===`latch`?`latchface`:null),this.sceneT=this.sound.len(`${n}_${r}`)+.8,this.sound.say(`${n}_${r}`)};this.sceneNext=i,i(),this.ui.el.onclick=()=>this.sceneNext&&this.sceneNext(!1)}).finally(()=>{this.ui.el.onclick=null})}hold(e){return new Promise(t=>{this.skip=t;let n=performance.now(),r=()=>{this.skip===t&&(performance.now()-n>e*1e3?(this.skip=null,t()):setTimeout(r,40))};r()})}scr(e,t){let n=this.view,r=n.vh*n.a,i=this.w?.scene===`ground`?this.w.cam:0;return[innerWidth*(.5+(e-i)/r),innerHeight*(1-(t+n.y0)/n.vh)]}events(){let e=this.w,t=this.view,n=this.sound,r=e.ev;e.ev=[],n.earX=e.cam;let i=(e,t,r,i)=>n.play(e,{vol:t,x:r,...i}),a=(e,t,n,r=1)=>i(`call_`+e,t,n,{rate:r*(.95+Math.random()*.1),gap:.25});for(let[o,s]of r){t.event(o,s,e);let r=s.x;switch(o){case`fire`:i(s.arm,.3,r);break;case`hit`:i(`hit`,.36,r);break;case`bossHit`:i(`bossHit`,.36,r);break;case`clank`:case`ping`:case`chip`:i(o,.4,r);break;case`dirt`:i(`dirt`,.22,r);break;case`fizz`:i(`fizz`,.16,r);break;case`kill`:i(s.why===`ark`?`burst`:`kill`,.55,r);break;case`eshot`:i(s.k?`needle`:`eshot`,.26,r);break;case`entry`:i(`entry`,.26,r);break;case`hop`:i(`hop`,.22,r);break;case`burst`:i(`burst`,.6,r);break;case`graze`:i(`graze`,.3,r);break;case`latch`:case`suck`:case`pluck`:i(o,o===`suck`?.45:.7,r),o===`pluck`&&this.input.rumble(.4,90);break;case`oil`:i(`oil`,.6,r);break;case`spill`:i(`spill`,.3,r);break;case`supply`:i(`supply`,.35,r);break;case`pod`:i(`pod`,.8,r);break;case`lower`:i(`lower`,.34,r);break;case`dock`:i(`dock`,.4,r);break;case`catch`:i(`catch`,.8,r),a(s.sp,.9,r),this.input.rumble(.35,80);break;case`seat`:i(`seat`,.6,r);break;case`pair`:i(s.rare?`rarepair`:`pair`,1,r),a(s.sp,.7,r),setTimeout(()=>a(s.sp,.7,r,1.12),260),t.home[s.sp]=1,t.open[s.sp]=7;{let[e,t]=this.scr(s.x,s.y+1.6);this.ui.pop(e,t,s.one?`Two at once`:s.rare?`A rare pair`:`A pair`,!0)}this.input.rumble(.7,220);break;case`bumped`:i(`bumped`,.7,r);break;case`startle`:i(`startle`,.5,r);break;case`taken`:i(`taken`,.5,r);break;case`shaken`:i(`bumped`,.7,r);break;case`crack`:i(`crack`,.7,r),s.sp&&a(s.sp,.8,r);break;case`splash`:case`dig`:case`bump`:i(o,.35,r);break;case`mark`:case`ventwarn`:case`beamwarn`:case`flarewarn`:i(o===`flarewarn`?`beamwarn`:o,.5,r,{gap:.15});break;case`rockfall`:i(`rockfall`,.5,r);break;case`geyser`:case`flare`:i(`geyser`,.55,r);break;case`beam`:i(`beam`,.5,r);break;case`ray`:i(`ray`,.6,r);break;case`mine`:i(`mine`,.3,r);break;case`minepop`:case`crumble`:i(`minepop`,.45,r);break;case`net`:case`crate`:case`shutter`:i(o,.5,r);break;case`gustwarn`:i(`gust`,.9);break;case`vinewarn`:i(`vine`,.8,r);break;case`snip`:case`partbreak`:i(`snip`,.7,r);break;case`ramwarn`:i(`ram`,1);break;case`ramhit`:i(`ramhit`,1),this.input.rumble(1,500);break;case`ramoff`:i(`snip`,1);break;case`hookwarn`:i(`hook`,.6,r);break;case`claw`:i(`cut`,.4,r);break;case`hooked`:i(`hooked`,.8,r);break;case`cut`:i(`cut`,.9,r);break;case`scorch`:i(`scorch`,.6);break;case`sun`:i(`sun`,.9);break;case`dash`:i(`dash`,.5,r);break;case`arkhit`:i(`arkhit`,.8,r),this.input.rumble(.6,160);break;case`hurt`:i(`hurt`,1),this.input.rumble(1,260);break;case`low`:i(`low`,.8);break;case`over`:i(`lost`,1),n.silence(1.5),setTimeout(()=>n.music(`over`),900),this.overAt=1.5;break;case`mult`:i(`chain`+f6(s.k-2,0,7),.6);break;case`chainBreak`:i(`chainBreak`,.35);break;case`bloom`:i(`bloom`,1),this.input.rumble(1,500);break;case`warn`:i(`warn`,1),setTimeout(()=>i(`warn`,1),800),setTimeout(()=>i(`groan`,.7),1500),this.ui.warn(d[s.id],s.mini),this.warnT=2.4;break;case`boss`:this.ui.hide();break;case`roar`:i(`roar`+({overgrowth:0,lenses:1,mill:2,hull:3,crown:4}[s.id]??5),.95);break;case`phase`:i(`bossPhase`,1),this.input.rumble(.8,300);break;case`tear`:i(`crash`,.8);break;case`bossDie`:i(`bossDie`,1),this.input.rumble(1,700);break;case`yield`:case`ally`:i(o,1);break;case`bossDown`:s.mini||n.setLevel(0),this.ui.banner(/latch/.test(s.id)?s.id===`latch5`?`Latch puts it down`:`Latch backs off`:`${d[s.id].replace(/^The /,``)} is still`,s.mini?``:`${p[e.zone].name} is clear`,2.6),this.goalsNew(this.bank());break;case`perfect`:this.ui.banner(`Not touched`,`8,000`,2.2);break;case`waveClear`:this.ui.pop(innerWidth/2,innerHeight*.34,`Clear`,!0);break;case`zone`:s.first?(this.ui.banner(p[s.zone].name,p[s.zone].sub,2.8),this.zoneLines(s)):this.swap(s);break;case`land`:this.land(s);break;case`lift`:this.lift(s);break;case`say`:this.say(s.k);break;case`win`:this.win(s);break;case`attackEnd`:this.finish();break;case`score`:if(e.phase===`toOrbit`)break;if(s.s>=200&&!s.big||s.s>=1e3){let[e,t]=this.scr(s.x,s.y);this.ui.pop(e,t,x3(s.s),s.s>=5e3)}}}}zoneLines(e){if(![`story`,`endless`].includes(this.w.o.mode))return;let t=e.loop&&e.zone===`moss`?`again`:e.zone,n=s6.radio[t]?`s`+t:t;this.ui.radio(s6.scenes[t].lines.map(([e,t],r)=>({who:e,text:t,name:s6.who[e].name,id:`${n}_${r}`,dur:this.sound.len(`${n}_${r}`)})),!0)}async swap(e){this.state=`swap`,this.check(0),this.w.o.mode===`pasture`?this.state=`play`:(await this.fade(1,.4),await this.enterZone(e.zone),this.ui.banner(p[e.zone].name,e.loop?`Trip ${e.loop+1}`:p[e.zone].sub,2.8),this.zoneLines(e),this.state=`play`,this.left=0,this.fade(0,.45))}async land(e){let t=this.w;this.state=`swap`,this.dropG=1,this.sound.play(`land`,{vol:.9});let n=ae[e.zone][e.part].who.filter((e,t)=>!0).map(e=>e[0]).sort((e,t)=>(a[e].rare||0)-(a[t].rare||0)),r={};for(let e of n)r[e]=(r[e]||0)+.5;await this.fade(.55,.4);let i={...this.save.slot.stats.seen,...t.stat.seen};this.ui.slip(p[e.zone].parts[e.part],`Two of each. Look out for these.`,Object.entries(r).flatMap(([e,t])=>Array(t).fill(e)),i),await Promise.all([this.hold(2.4),(async()=>{await p6(200),await this.fade(1,.3),t.beginRescue(),await this.view.setScene(e.zone,`ground`,{res:t.res,loop:t.loop}),this.sound.ambience(e.zone,.7),this.view.prewarm()})()]),this.dropG=0,this.drop=0,this.ui.slipOff(),this.state=`play`,this.left=0,this.input.touch=null,this.fade(0,.4)}async lift(e){let t=this.w;this.state=`swap`,this.sound.play(`lift`,{vol:.9}),e.why===`sun`&&this.ui.banner(`The sun is here`,`Up, quickly`,1.4);let n={...this.save.slot.stats.seen,...t.stat.seen};await this.fade(.5,.5),this.ui.slip(e.all?`Every pair is home`:e.saved?`${e.saved} of ${e.total} pairs home`:`Nobody this time`,e.all?`5,000 for leaving nobody behind`:e.saved?`The rest will turn up in another trip`:`Lower the basket onto one, then follow the green thread to its mate`,e.kinds,n,!0),await Promise.all([this.hold(2.2),(async()=>{await p6(300),await this.fade(1,.3),t.backUp(),t.o.mode!==`pasture`&&(await this.view.setScene(t.zone,`orbit`,{loop:t.loop}),this.sound.ambience(`orbit`,.5),this.view.prewarm())})()]),this.ui.slipOff(),this.check(t.landed);for(let t of e.kinds)this.view.open[t]=5;this.state=`play`,this.left=0,t.o.mode!==`pasture`&&this.fade(0,.4)}async win(e){let t=this.w;this.state=`winning`;let n=this.save.slot.stats;t.o.practice||(e.rush?n.rush=n.rush?Math.min(n.rush,t.rushT):t.rushT:(n.finish[t.o.diff]=1,t.used||n.oneCredit++,this.save.slot.done=!0,this.save.slot.check=null)),this.earned=(this.earned||[]).concat(this.bank()),this.sound.music(`victory`),await p6(1300),!e.rush&&!t.o.practice&&(await this.fade(1,.7),this.w=null,await this.view.setScene(`new`,`ending`),this.endT=0,this.sound.ambience(`new`,.8),this.fade(0,.9),await this.playScene(`ending`),await this.fade(1,.5),this.w=t,this.endT=void 0,await this.view.setScene(`new`,`orbit`),this.fade(0,.5)),this.finish(!0)}finish(e){let t=this.w;if(!t)return;this.state=`result`,document.body.classList.remove(`playing`),this.ui.hudOn(!1),this.sound.roll(0);let n=this.save.slot.stats;t.o.mode===`attack`&&(n.attack=Math.max(n.attack,t.score),this.sound.music(`victory`));let r=!t.o.practice&&t.score>n.best,i=(this.earned||[]).concat(this.bank());this.earned=[],!e&&t.o.mode===`endless`&&(this.save.slot.check=null),this.save.put();let a={};for(let e of t.homeK)a[e]=(a[e]||0)+1;this.res={mode:t.o.mode,won:e,score:t.score,time:t.rushT,best:r,badge:e&&!t.used&&t.o.mode===`story`&&!t.o.practice,goals:i,pairs:Object.entries(a),title:e?t.o.mode===`rush`?`All ten are still`:t.o.practice?`That place is clear`:`New grass`:t.o.mode===`attack`?`Time`:`End of the trip`,rows:[[`Reached`,p[t.zone].name+(t.loop?`, trip ${t.loop+1}`:``)],[`Pairs home`,t.stat.pairs],[`Hazards cleared`,x3(t.stat.kills)],[`Limpets pulled`,t.stat.pluck],[`Best chain`,`x`+t.stat.bestMult],[`Hits taken`,t.stat.hits],[`Spare flasks used`,t.used],[`Time`,S3(t.time)]]};let o=t.o.mode,s=o===`rush`?t.rushT:t.score;!t.o.practice&&(o!==`rush`||e)&&this.save.rank(o,s)<10?(this.iniS=o===`rush`?S3(t.rushT):x3(t.score),this.ui.initials(this.save.set.name,this.iniS)):this.ui.results(this.res)}signed(){let e=this.w,t=e.o.mode;this.save.set.name=this.ui.iv,this.save.score(t,{n:this.ui.iv,s:e.score,t:e.rushT,d:e.o.diff,z:p[e.zone].name+(e.loop?` ${e.loop+1}`:``),one:t===`story`&&this.res.won&&!e.used,p:e.o.players,at:Date.now()}),this.ui.results(this.res)}toWorld(e,t,n){let r=this.view,i=r.vh*r.a,a=this.w?.scene===`ground`?this.w.cam:0;return n?[e/innerWidth*i,-t/innerHeight*r.vh]:[a+(e/innerWidth-.5)*i,(1-t/innerHeight)*r.vh-r.y0]}frame(e){this.manual||requestAnimationFrame(e=>this.frame(e));let t=e-this.last;this.last=e,this.tick(Math.min(.1,Math.max(0,t/1e3)),t)}tick(e,t=e*1e3){let n=this.w,r=this.input;if(r.playing=this.state===`play`,r.poll(e),this.fadeG!==void 0){let t=e/this.fadeD;this.fadeV+=f6(this.fadeG-this.fadeV,-t,t)}let i=r.menu.splice(0);for(let e of i)this.menuKey(e);if(this.state===`scene`&&(this.sceneT-=e,this.sceneT<=0&&this.sceneNext?.(!1)),this.endT!==void 0&&(this.endT+=e),this.drop+=f6((this.dropG||0)-this.drop,-e*3,e*1.6),n&&(this.state===`play`||this.state===`winning`)){if(this.state===`play`){let e=this.sound.beat();if(e!==null){let t=(e-n.beat)%1;t>.5&&--t,t<-.5&&(t+=1),n.pull=t*.6}else n.pull=0}this.left+=e*this.save.set.speed;let i=0;for(;this.left>=.008333333333333333&&i++<14;){let e=n.scene===`ground`,t=[n.cam-n.hw+.8,e?0:n.yLo,n.yHi,n.cam+n.hw-.8];if(n.players.forEach((e,i)=>{e.in=this.bot?dt(n,e,this.bot,(this.bm||=[{},{}])[i]):r.read(i,n.players.length,e,(e,t,n)=>this.toWorld(e,t,n),t)}),n.step(ge),this.left-=ge,n.ev.some(e=>e[0]===`land`||e[0]===`lift`||e[0]===`zone`&&!e[1].first)){this.left=0;break}}if(i>=14&&(this.left=0),this.events(),this.w!==n)return;let a=0;if(n.phase===`wave`)a=f6(.35+n.waveI*.12+(n.oil<n.oilMax*.25?.7:0),0,1.6);else if(n.phase===`rescue`){let e=n.res;a=f6(.45+f6((e.front-n.players[0].x+26)/20,0,1)*1.2+(e.latch?.5:0),0,1.8)}else n.phase===`warn`?a=1:n.phase===`boss`?a=n.mini?1.5:1.7+(n.boss&&n.boss.phase>1?.3:0):n.phase===`gap`&&(a=this.lv);if(Math.abs((this.lv||0)-a)>.05&&(this.lv=a,this.sound.setLevel(a)),this.sound.roll(this.state===`play`?f6(Math.max(...n.players.map(e=>Math.hypot(e.vx,e.vy)))/14,.1,1):0),n.res&&(this.callT=(this.callT||0)-e,this.callT<=0)){let e=n.res.who.find(e=>e.call&&e.st===`free`);if(this.callT=e?1.9:.3,e){let t=Math.abs(e.x-n.cam);this.sound.play(`call_`+e.sp,{vol:f6(1-t/60,.25,.8),x:e.x,rate:1.05,gap:.5})}}if(this.warnT>0&&(this.warnT-=e,this.warnT<=0&&this.state===`play`&&this.ui.hide()),this.overAt>0&&(this.overAt-=e,this.overAt<=0)){this.state=`over`,document.body.classList.remove(`playing`);let e=this.save.slot.check;this.ui.over({score:n.score,cont:n.continues>0&&(n.o.mode===`story`||n.o.mode===`rush`),left:n.continues,from:e&&n.o.mode===e.mode&&!n.o.practice?`From ${p[e.zone].name}`:``}),this.sound.say(`again_0`)}this.state===`play`&&this.ui.hudTick(n,e,this.save.set,t)}if(!this.noDraw){let t={fade:this.fadeV,drop:this.drop};if(this.endT!==void 0)t.cam=20,t.end=this.endT;else if(!n||this.state===`result`){let e=this.view.t,n=this.view.a>1.15;Object.assign(t,n?{arkX:4.4,arkY:3.4,arkS:1.02,arkR:-.2}:{arkY:2.6,arkS:.95});let r=e*.35,i=(n?4.4:0)+Math.sin(r)*(n?4.6:3.2),a=Math.cos(r);t.ships=[{x:i,y:7.6+Math.sin(e*.8)*.5,vx:Math.cos(r)*3.2,vy:0,roll:-Math.cos(r)*.12,L:.9+.5*Math.sin(e*.5),z:a>0?1.2:-2.4,s:1.05}]}else t.ships=n?void 0:[];let r=this.state===`pause`||this.state===`swap`&&n?.scene===`ground`&&this.fadeV>.98;this.view.wide=n?.o.charm===`basket`,this.view.draw(this.state===`result`||this.state===`menu`?null:n,r?0:e,this.state===`play`?this.left:0,t)}this.ui.tick(e),d6(`#c`).classList.toggle(`nocur`,this.state===`play`),this.state===`play`&&t>1&&this.view.stage.tune(t)}menuKey(e){if(this.state===`play`)e===`pause`&&this.pause(!0);else if(this.state===`swap`){if(this.skip&&[`ok`,`back`,`pause`].includes(e)){let e=this.skip;this.skip=null,e()}}else this.state===`scene`?(e===`ok`&&this.sceneNext?.(!1),(e===`back`||e===`pause`)&&this.sceneNext?.(!0)):this.state===`pause`&&e===`pause`?this.ui.name===`pause`?this.pause(!1):this.ui.name===`settings`&&this.ui.pause():e===`retry`&&(this.state===`over`||this.ui.name===`results`)?this.state===`over`?this.retry():this.start({...this.runCfg,noIntro:!0}):e!==`pause`&&this.ui.nav(e)}}().boot();