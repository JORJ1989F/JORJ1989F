(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var g=[`quay`,`chapel`,`icearch`,`blacksea`,`lantern`],I={move:9,slow:.45,drag:34,hitR:.17,cartScale:.98,invuln:2.2,chainTime:2,chainStep:6,chainMax:8,fireRate:8,boltSpeed:25,fuseBeats:14,cleanBeats:1.6,beaconNeed:22,beaconTime:3,pickFall:1.9,warn:.7,contactR:.29,scale:1.18},ma={easy:{name:`Easy`,note:`More panes, slower shots.`,panes:6,shot:.72,fire:.55,hp:.75,dive:1.6,fuse:1.4,supply:1.35,lead:0,warn:1.35,max:5,bonus:.6},normal:{name:`Normal`,note:`The watch as it was meant.`,panes:5,shot:1,fire:1,hp:1,dive:1,fuse:1,supply:1,lead:0,warn:1,max:8,bonus:1},hard:{name:`Hard`,note:`They aim ahead of you.`,panes:4,shot:1.14,fire:1.35,hp:1.12,dive:.78,fuse:.85,supply:.9,lead:.55,warn:.9,max:11,bonus:1.5},brutal:{name:`Brutal`,note:`New habits: they dive in pairs, fuse fast and shed glass.`,panes:3,shot:1.2,fire:1.55,hp:1.12,dive:.62,fuse:.5,supply:.8,lead:.9,warn:.8,max:15,bonus:2.2,habits:!0}},dl={clear:{name:`Clear lens`,note:`One straight, honest beam.`,col:`#FFE14D`,unlock:null},wide:{name:`Wide lens`,note:`Fans out. Good for halves.`,col:`#58C4F2`,unlock:`quay`},strong:{name:`Strong lens`,note:`Slow, heavy, goes through.`,col:`#F0643C`,unlock:`chapel`},homing:{name:`Seeker lens`,note:`Curls toward the nearest moth.`,col:`#7FE0A0`,unlock:`icearch`}},i={none:{name:`Empty hook`,note:`Nothing. Just nerve.`,unlock:0},putty:{name:`Glazier putty`,note:`Start with one more pane.`,unlock:2},bell:{name:`Little bell`,note:`Chains last a second longer.`,unlock:5},magnet:{name:`Horseshoe`,note:`Lenses drift toward you.`,unlock:9},tuning:{name:`Tuning fork`,note:`Halves take longer to fuse.`,unlock:14},match:{name:`Storm match`,note:`The big beam charges faster.`,unlock:20}},a={pane:{hp:1,half:1,score:100,size:1.75,splits:!0,every:6,body:`body_a`,glass:`#f2a530`},lancet:{hp:2,half:0,score:150,size:1.65,splits:!1,every:0,body:`body_b`,glass:`#e42048`},shutter:{hp:3,half:1,score:220,size:1.95,splits:!0,every:4,body:`body_c`,glass:`#2ec29a`},censer:{hp:3,half:1,score:240,size:1.9,splits:!0,every:4,body:`body_c`,glass:`#8a46e0`},diptych:{hp:2,half:0,score:180,size:1.6,splits:!1,every:6,body:`body_a`,glass:`#e6edf5`},rime:{hp:4,half:0,score:260,size:1.95,splits:!1,every:6,body:`body_d`,glass:`#a8dcf0`},prism:{hp:2,half:1,score:260,size:1.85,splits:`three`,every:5,body:`body_d`,glass:`#ffffff`},gleaner:{hp:5,half:0,score:500,size:1.8,splits:!1,every:0,body:`body_a`,glass:`#b8a030`},mirror:{hp:3,half:1,score:300,size:1.9,splits:!0,every:5,body:`body_c`,glass:`#cfd8e4`},cinder:{hp:2,half:0,score:200,size:1.6,splits:!1,every:0,body:`body_b`,glass:`#ff5a1a`},mote:{hp:1,half:0,score:90,size:1.05,splits:!1,every:4,body:`body_b`,glass:`#ffffff`}},o={quay:[{g:[[`pane`,5,`drift`,`top`,0,0]],dive:[9,1,`plunge`],teach:`split`},{g:[[`pane`,7,`wheel`,`left`,0,0]],dive:[7,1,`swoop`],teach:`fuse`},{g:[[`pane`,4,`drift`,`top`,0,0],[`lancet`,4,`comb`,`right`,3,0]],dive:[6,1,`plunge`],drop:!0},{g:[[`pane`,6,`eight`,`both`,0,0],[`lancet`,3,`comb`,`top`,5,.5]],dive:[6,1,`swoop`]},{g:[[`pane`,9,`comet`,`left`,0,0]],dive:[5,2,`scissor`],hang:2},{g:[[`lancet`,6,`cross`,`both`,0,0],[`pane`,5,`drift`,`top`,4,0]],dive:[5,1,`plunge`],drop:!0},{g:[[`cinder`,4,`pendulum`,`top`,0,0],[`pane`,6,`wheel`,`right`,2,0]],dive:[5,1,`swoop`],hang:1},{g:[[`pane`,10,`helix`,`both`,0,0],[`lancet`,3,`comb`,`top`,8,0]],dive:[4,2,`scissor`]}],chapel:[{g:[[`shutter`,3,`accordion`,`top`,0,0],[`pane`,4,`drift`,`left`,3,0]],dive:[6,1,`swoop`],teach:`shutter`},{g:[[`shutter`,3,`cover`,`top`,0,0],[`lancet`,5,`comb`,`top`,2,0]],dive:[5,1,`plunge`]},{g:[[`censer`,3,`pendulum`,`both`,0,0],[`pane`,5,`wheel`,`top`,4,0]],dive:[6,1,`swoop`],drop:!0},{g:[[`shutter`,4,`cover`,`both`,0,0],[`censer`,3,`pendulum`,`top`,4,.5]],dive:[6,1,`plunge`]},{g:[[`censer`,4,`eight`,`left`,0,0],[`lancet`,5,`cross`,`both`,4,0]],dive:[4,1,`swoop`]},{g:[[`gleaner`,1,`roam`,`right`,6,0],[`shutter`,4,`accordion`,`top`,0,0],[`pane`,5,`comet`,`left`,3,0]],dive:[5,1,`swoop`],drop:!0,teach:`thief`},{g:[[`censer`,5,`spiral`,`top`,0,0],[`shutter`,2,`cover`,`both`,4,0]],dive:[4,1,`plunge`]},{g:[[`shutter`,5,`helix`,`both`,0,0],[`censer`,3,`pendulum`,`top`,3,0],[`lancet`,3,`comb`,`top`,8,0]],dive:[4,2,`scissor`]}],icearch:[{g:[[`rime`,4,`pendulum`,`top`,0,0],[`pane`,4,`drift`,`top`,4,0]],dive:[6,1,`plunge`]},{g:[[`prism`,4,`wheel`,`top`,0,0]],dive:[6,1,`loop`]},{g:[[`rime`,4,`accordion`,`both`,0,0],[`lancet`,5,`comb`,`top`,3,0]],dive:[5,1,`plunge`],drop:!0},{g:[[`prism`,5,`eight`,`left`,0,0],[`rime`,2,`pendulum`,`top`,5,0]],dive:[5,1,`loop`]},{g:[[`cinder`,6,`comet`,`right`,0,0],[`prism`,3,`drift`,`top`,4,0]],dive:[3,1,`plunge`]},{g:[[`gleaner`,1,`roam`,`left`,5,0],[`rime`,5,`spiral`,`top`,0,0],[`pane`,4,`wheel`,`top`,3,0]],dive:[5,1,`swoop`],drop:!0},{g:[[`prism`,5,`bloom`,`top`,0,0],[`lancet`,5,`cross`,`both`,5,0]],dive:[4,1,`loop`]},{g:[[`rime`,5,`helix`,`both`,0,0],[`prism`,3,`wheel`,`top`,3,0],[`cinder`,3,`pendulum`,`top`,8,0]],dive:[4,2,`scissor`]}],blacksea:[{g:[[`diptych`,6,`pairs`,`both`,0,0]],dive:[6,2,`wire`],teach:`beacon`},{g:[[`censer`,5,`comet`,`left`,0,0],[`cinder`,4,`pendulum`,`top`,3,0]],dive:[4,1,`swoop`]},{g:[[`diptych`,6,`cross`,`both`,0,0],[`rime`,3,`drift`,`top`,4,0]],dive:[5,2,`wire`],drop:!0},{g:[[`cinder`,7,`waterfall`,`top`,0,0],[`shutter`,3,`cover`,`top`,4,0]],dive:[3,1,`plunge`]},{g:[[`prism`,4,`bloom`,`top`,0,0],[`diptych`,4,`pairs`,`both`,4,0]],dive:[4,2,`loop`]},{g:[[`gleaner`,2,`roam`,`both`,5,0],[`censer`,5,`eight`,`top`,0,0],[`pane`,5,`comet`,`right`,3,0]],dive:[4,1,`swoop`],drop:!0},{g:[[`diptych`,8,`helix`,`both`,0,0],[`cinder`,4,`pendulum`,`top`,4,0]],dive:[4,2,`wire`]},{g:[[`rime`,4,`accordion`,`top`,0,0],[`cinder`,6,`waterfall`,`top`,3,0],[`censer`,3,`spiral`,`both`,6,0]],dive:[3,2,`scissor`]}],lantern:[{g:[[`mirror`,4,`wheel`,`top`,0,0],[`pane`,5,`drift`,`top`,4,0]],dive:[5,1,`swoop`],teach:`mirror`},{g:[[`mirror`,3,`cover`,`top`,0,0],[`prism`,4,`bloom`,`top`,3,0]],dive:[5,1,`loop`]},{g:[[`diptych`,6,`pairs`,`both`,0,0],[`shutter`,3,`accordion`,`top`,3,0]],dive:[4,2,`wire`],drop:!0},{g:[[`cinder`,5,`waterfall`,`top`,0,0],[`mirror`,4,`eight`,`both`,3,0]],dive:[3,1,`plunge`]},{g:[[`censer`,4,`spiral`,`top`,0,0],[`rime`,3,`pendulum`,`top`,3,0],[`lancet`,5,`cross`,`both`,7,0]],dive:[4,1,`swoop`]},{g:[[`gleaner`,2,`roam`,`both`,4,0],[`prism`,5,`comet`,`left`,0,0],[`shutter`,3,`cover`,`top`,4,0]],dive:[4,1,`loop`],drop:!0},{g:[[`mirror`,5,`helix`,`both`,0,0],[`diptych`,6,`pairs`,`top`,4,0]],dive:[4,2,`wire`]},{g:[[`pane`,6,`bloom`,`top`,0,0],[`prism`,3,`wheel`,`top`,3,0],[`cinder`,4,`waterfall`,`top`,6,0],[`shutter`,2,`cover`,`both`,9,0]],dive:[3,2,`scissor`]}]},s={quay:`foreman`,chapel:`vesper1`,icearch:`oldrime`,blacksea:`vesper2`,lantern:`sisters`},c={quay:`saltwing`,chapel:`choir`,icearch:`larva`,blacksea:`emperor`,lantern:`rosace`},l={foreman:`The Foreman`,vesper1:`Vesper Hale`,oldrime:`Old Rime`,vesper2:`Vesper Hale`,sisters:`Four Sisters`,saltwing:`Saltwing`,choir:`The Choir`,larva:`The Long Larva`,emperor:`Drowned Emperor`,rosace:`Rosace`},u={foreman:26,vesper1:60,oldrime:95,vesper2:120,sisters:42,saltwing:200,choir:270,larva:13,emperor:420,rosace:190},d={quay:{name:`Frozen Quay`,sub:`Low sun, blue snow`,col:`#F2A530`},chapel:{name:`Chapel Ruin`,sub:`Sunbeams and dust`,col:`#C79AF5`},icearch:{name:`Ice Arch`,sub:`White sky, moving walls`,col:`#7CC4E4`},blacksea:{name:`Black Sea`,sub:`White glare, black water`,col:`#5FD0D0`},lantern:{name:`Lantern Room`,sub:`Warm lamps, broken window`,col:`#F0643C`}},f=[[`first`,`First light`,`Break ten moths`,e=>e.kills>=10],[`clean1`,`Clean cut`,`Break both halves at once`,e=>e.clean>=1],[`chain4`,`Good rhythm`,`Reach a x4 chain`,e=>e.bestMult>=4],[`lens`,`New glass`,`Catch a lens`,e=>e.lenses>=1],[`quay`,`The quay is lit`,`Free Saltwing`,e=>e.boss.saltwing>0],[`chapel`,`The chapel is lit`,`Free the Choir`,e=>e.boss.choir>0],[`icearch`,`The arch is lit`,`Free the Long Larva`,e=>e.boss.larva>0],[`blacksea`,`The sea is lit`,`Free the Drowned Emperor`,e=>e.boss.emperor>0],[`window`,`Light's on`,`Make the great window whole`,e=>e.boss.rosace>0],[`sec1`,`Dock bell`,`Find the lamp on the quay`,e=>e.secret.quay],[`sec2`,`Saint's lamp`,`Find the lamp in the chapel`,e=>e.secret.chapel],[`sec3`,`Ice lamp`,`Find the lamp in the arch`,e=>e.secret.icearch],[`sec4`,`Ship's lamp`,`Find the lamp on the sea`,e=>e.secret.blacksea],[`sec5`,`Keeper's lamp`,`Find the lamp in the tower`,e=>e.secret.lantern],[`clean50`,`Glazier`,`Make 250 clean cuts`,e=>e.clean>=250],[`kills500`,`Night shift`,`Break 1,500 moths`,e=>e.kills>=1500],[`chain8`,`In time`,`Reach the top chain`,e=>e.bestMult>=8],[`nohit`,`Not a scratch`,`Clear a place without losing a pane`,e=>e.perfectZones>=1],[`nohit5`,`Glass paws`,`Clear ten places without a loss`,e=>e.perfectZones>=10],[`wide4`,`Wide open`,`Bring the wide lens to full`,e=>e.max.wide],[`strong4`,`Heavy light`,`Bring the strong lens to full`,e=>e.max.strong],[`homing4`,`Good nose`,`Bring the seeker lens to full`,e=>e.max.homing],[`beam`,`Big beam`,`Call the lighthouse beam`,e=>e.beams>=1],[`beam25`,`Old friend`,`Call the beam 50 times`,e=>e.beams>=50],[`thief`,`Give it back`,`Catch 15 thieves`,e=>e.thieves>=15],[`nofuse`,`No loose ends`,`Clear a place with no fusing`,e=>e.noFuse>=1],[`drop`,`Look out below`,`Drop ice on 40 moths`,e=>e.iceKills>=40],[`sun`,`Sunbather`,`Break 200 moths from a sunbeam`,e=>e.sunKills>=200],[`rainbow`,`Full spectrum`,`Break 200 moths through the great lens`,e=>e.lensKills>=200],[`onecredit`,`One candle`,`Finish the story with no continue`,e=>e.oneCredit>=1],[`hard`,`Hard watch`,`Finish the story on hard`,e=>e.finish.hard],[`brutal`,`Longest night`,`Finish the story on brutal`,e=>e.finish.brutal],[`two`,`Two at the rail`,`Free a boss with a friend`,e=>e.coopBoss>=1],[`rush`,`Boss rush`,`Finish the boss rush`,e=>e.rush>0],[`rushfast`,`Quick paws`,`Boss rush in under nine minutes`,e=>e.rush>0&&e.rush<540],[`attack`,`Three minutes`,`Score 400,000 in score attack`,e=>e.attack>=4e5],[`night`,`Night watch`,`Reach the night loop`,e=>e.loop>=1],[`storm`,`Storm watch`,`Reach the storm loop`,e=>e.loop>=2],[`million`,`Five million lights`,`Score 5,000,000 in one run`,e=>e.best>=5e6],[`kills5000`,`Every last one`,`Break 15,000 moths`,e=>e.kills>=15e3]],{sin:p,cos:m,PI:h,abs:e,floor:_}=Math,v=h*2,y={drift:(e,t,n)=>{let r=e%2;return[((e+.5)/t*2-1)*.78+p(n*v/16+r*h)*.2,.8-r*.13+p(n*v/8+e)*.03]},wheel:(e,t,n)=>{let r=e/t*v+n*v/24;return[p(n*v/32)*.34+m(r)*.46,.71+p(r)*.19]},comb:(e,t,n)=>[(t>1?e/(t-1)*2-1:0)*.84+(_(n/2)%2?.06:-.06),.9-((e+_(n/2))%2?.055:0)],eight:(e,t,n)=>{let r=e/t*v+n*v/20;return[p(r)*.8,.72+p(r*2)*.16]},comet:(e,t,n)=>{let r=n*v/22-e*.27;return[p(r)*.84,.74+p(r*3+.6)*.15]},cross:(e,t,n)=>{let r=e%2?1:-1,i=_(e/2)/Math.max(1,t/2),a=n*v/18+i*1.9;return[r*m(a)*.82,.6+i*.3+r*p(a)*.06]},pendulum:(e,t,n)=>{let r=((e+.5)/t*2-1)*.66,i=p(n*v/8+e%2*h)*.75;return[r+p(i)*.24,.96-m(i)*.27-e%2*.05]},helix:(e,t,n)=>{let r=e%2?1:-1,i=_(e/2)/Math.max(1,t/2-.5)*2-1,a=n*v/14+i*2.4;return[i*.82,.72+r*p(a)*.16]},spiral:(e,t,n)=>{let r=e/t*v+n*v/18,i=.3+.22*p(n*v/24+e*.2);return[m(r)*i*1.6,.72+p(r)*i*.55]},accordion:(e,t,n)=>[(t>1?e/(t-1)*2-1:0)*(.46+.38*p(n*v/16)),.78+(e%2?.07:-.05)*m(n*v/16)],cover:(e,t,n)=>[(t>1?e/(t-1)*2-1:0)*.72+p(n*v/12)*.16,.6+p(n*v/24+e)*.03],waterfall:(e,t,n)=>{let r=(n/14+e/t)%1;return[(e%4-1.5)/1.5*.74+p(r*v+e)*.1,1.06-r*.56+(r>.86?(r-.86)*4:0)]},bloom:(e,t,n)=>{let r=e/t*v+n*v/48,i=.16+.4*p(n/8%1*h)**.7;return[m(r)*i*1.35,.73+p(r)*i*.48]},pairs:(e,t,n)=>{let r=_(e/2),i=e%2?1:-1,a=Math.max(1,t/2),o=a>1?(r/(a-1)*2-1)*.58:0,s=n*v/16+r*1.3;return[o+i*(.13+.05*p(s))+p(n*v/20)*.12,.76+r%2*.1+i*m(s)*.05]},roam:(e,t,n)=>[p(n*v/19+e*2.4)*.82,.84+p(n*v/11+e)*.09]},b={top:(e,t,n)=>{let r=(n()*2-1)*.8;return[[r,1.22],[r*-.6,.95],[r*.4,.5]]},left:e=>[[-1.35,.62-e*.015],[-.55,.28],[.55,.62]],right:e=>[[1.35,.62-e*.015],[.55,.28],[-.55,.62]],both:e=>{let t=e%2?1:-1;return[[t*1.35,.8],[t*.5,.34],[-t*.35,.56]]}},x=e=>{let t=e-_(e);return _(e)+.4*t+.6*(1-(1-t)**3)},S=e=>(e=e<0?0:e>1?1:e)*e*(3-2*e),C=(e,t,n)=>{let r=1-t;return r*r*r*e[0][n]+3*r*r*t*e[1][n]+3*r*t*t*e[2][n]+t*t*t*e[3][n]},{sin:w,cos:T,PI:E,abs:D,min:O,max:k,floor:A,hypot:j,atan2:ee}=Math,M=E*2,N=(e,t,n)=>e<t?t:e>n?n:e,P={bead:0,needle:1,ring:2,petal:3,icicle:4,mirror:5},te=class{constructor(e,t){this.id=e,this.w=t,this.name=l[e],this.hp0=this.hp=u[e]*t.d.hp*(1+t.loop*.22)*(t.players.length>1?1.35:1),this.phase=1,this.t=0,this.x=0,this.y=t.py(.72),this.z=-60,this.rot=0,this.flash=0,this.parts=[],this.dead=!1,this.intro=2.6,this.flap=0,this.lb=A(t.beat*4),this.k=t.k,this.pt=0,this.k0=1}part(e){let t=Object.assign({x:0,y:0,r:.8,on:!0,mult:1,flash:0,shield:!1,hp:0,max:0},e);return t.hp&&(t.hp*=this.w.d.hp,t.max=t.hp),this.parts.push(t),t}get frac(){return k(0,this.hp/this.hp0)}every(e,t=0){let n=this.w.beat,r=this.w.stepBeat;return A((n-t)/e)!==A((r-t)/e)}inP(e,t,n,r){let i=(this.w.beat%t+t)%t;return i>=n&&i<r}step(e){this.t+=e,this.pt+=e,this.flash=k(0,this.flash-e*7);for(let t of this.parts)t.flash=k(0,t.flash-e*7);if(this.intro>0){this.intro-=e;let t=1-this.intro/2.6;this.z=-60*(1-S(t))**2,this.come(t,e),this.intro<=0&&(this.z=0,this.w.e(`roar`,{id:this.id}))}else this.move(e),this.act(e)}come(e,t){this.move(t*1e-4+t*e)}collide(e){for(let t of this.parts)if(t.on&&!t.ghost&&D(t.x-e.x)<t.r+e.r&&j(t.x-e.x,t.y-e.y)<t.r+e.r&&t!==e.hit)return e.hit=t,this.intro>0||this.strike(t,e.dmg,e.x,e.y,e),t;return null}strike(e,t,n,r,i){e.shield?(e.flash=.7,this.w.e(e.mirror?`ping`:`clank`,{x:n,y:r}),e.mirror&&this.w.r()<.3&&this.w.shoot(n,r,this.w.aim(n,r),4.2,P.mirror)):(t*=e.mult,e.flash=1,this.flash=k(this.flash,.5),this.w.chainT=k(this.w.chainT,1.1),this.w.meter=O(22,this.w.meter+t*.018),this.w.e(`bossHit`,{x:n,y:r}),this.w.r()<.1&&this.w.addScore(100,n,r),e.max?(e.hp-=t,e.hp<=0&&(e.on=!1,this.lost(e))):(this.hp-=t,this.check()))}lost(e){}check(){let e=this.gates||[.66,.33],t=1;for(let n of e)this.frac<=n&&t++;if(this.hp<=0)this.die();else if(t>this.phase){this.phase=t,this.pt=0,this.w.e(`phase`,{id:this.id,n:t,x:this.x,y:this.y});for(let e of this.w.shots)e.on&&this.w.puff(e);this.shift(t)}}shift(e){}crash(){this.w.broken||(this.w.broken=!0,this.w.e(`crash`,{zone:this.w.zone}))}die(){if(!this.dead){this.dead=!0;for(let e of this.parts)e.on=!1;this.w.e(`bossDie`,{id:this.id,x:this.x,y:this.y})}}blast(e,t,n,r){for(let i of this.parts)if(i.on&&!i.shield&&j(i.x-e,i.y-t)<n+i.r&&(this.strike(i,r,i.x,i.y),!i.max))break}burn(e,t,n){if(!(this.intro>0)){for(let r of this.parts)if(r.on&&!r.ghost&&D(r.x-e)<t+r.r){let e=r.shield;if(r.shield=!1,this.strike(r,n,r.x,r.y),r.shield=e&&r.on,!r.max)break}}}touch(e,t,n){let r=this.w,i=r.railY+.93*r.k;for(let a of r.players)a.inv<=0&&j(a.x-e,i-t)<n+.15&&r.hurt(a)}},ne=class extends te{constructor(e){super(`foreman`,e),this.units=[],this.add(0,0,e.py(.72),0,0),this.total=this.hp0*2.7}add(e,t,n,r,i){let a=u.foreman*[1,.45,.2][e],o={gen:e,x:t,y:n,side:r,i,ax:t,ay:n,t:0,rot:0,size:[4.2,3.6,1.9][e]*this.k,dive:0,vx:r*5};return o.p=this.part({r:[1.05,.85,.55][e]*this.k,hp:a,u:o}),this.units.push(o),o}get frac(){let e=0;for(let t of this.units)t.p.on&&(e+=t.p.hp+(t.gen<1?.9*u.foreman*this.w.d.hp:0)+(t.gen<2?(t.gen?2:4)*.2*u.foreman*this.w.d.hp:0));return e/(u.foreman*this.w.d.hp*2.7)}check(){}lost(e){let t=e.u,n=this.w;if(n.e(`split`,{x:t.x,y:t.y,type:`foreman`,size:t.size}),n.addScore(1500,t.x,t.y),t.gen===0)for(let e of[-1,1])this.add(1,t.x,t.y,e,+(e>0));else if(t.gen===1)for(let e of[-1,1])this.add(2,t.x,t.y,0,t.i*2+ +(e>0)).vx=e*6;else n.e(`kill`,{x:t.x,y:t.y,vx:0,type:`foreman`,side:0,size:t.size,rot:t.rot});this.units.some(e=>e.p.on)||this.die()}move(e){let t=this.w;for(let n of this.units)if(n.p.on){n.t+=e,n.vx*=Math.exp(-e*2);let r=t.beat*[1,2,2][n.gen]+(n.gen?.5:0)+n.i*.5,i=x(r)*M,a,o;if(n.pulse=(1-(r-A(r)))**3,n.gen===0)a=t.px(w(i/20)*.55),o=t.py(.72+.08*w(i/10));else if(n.gen===1)a=t.px(n.side*(.42+.3*T(i/16))),o=t.py(.68+.2*w(i/16)*n.side);else{let e=i/14+n.i*M/4;a=t.px(T(e)*.66),o=t.py(.68+w(e)*.2)}if(n.dive){n.dive+=e;let r=n.dive/2;if(r>=1)n.dive=0;else{let e=w(r*E)**1.4;o=o*(1-e)+(t.railY+2.4*t.k)*e,a=a*(1-e)+n.tx*e}}let s=1-Math.exp(-e*6),c=n.x;n.x+=(a-n.x)*s+n.vx*e,n.y+=(o-n.y)*s,n.rot+=(N((n.x-c)/e*-.04,-.5,.5)-n.rot)*O(1,e*6),n.p.x=n.x+n.side*n.size*.16,n.p.y=n.y,this.intro<=0&&this.touch(n.x,n.y,n.size*.15)}let n=this.units.find(e=>e.p.on);n&&(this.x=n.x,this.y=n.y)}act(){let e=this.w;for(let t of this.units)t.p.on&&(t.gen===0?(this.every(4)&&(e.fan(t.x,t.y,5,1.1,4.2,P.bead,e.aim(t.x,t.y,4.2)),e.e(`eshot`,{x:t.x,k:0})),this.every(12,6)&&(t.dive=.001,t.tx=e.players[0].x,e.e(`dive`,{x:t.x,y:t.y,type:`foreman`}))):t.gen===1?(this.every(3,1.5+t.i*1.5)&&(e.fan(t.x,t.y,2,.28,4.6,P.bead,e.aim(t.x,t.y,4.6)),e.e(`eshot`,{x:t.x,k:0})),this.every(16,5+t.i*8)&&(t.dive=.001,t.tx=e.players[0].x+t.side*1.2,e.e(`dive`,{x:t.x,y:t.y,type:`foreman`}))):this.every(4,t.i+.5)&&(e.shoot(t.x,t.y,e.aim(t.x,t.y,4.8),4.8,P.petal),e.e(`eshot`,{x:t.x,k:0})))}},re=class extends te{constructor(e,t){super(t?`vesper2`:`vesper1`,e),this.n=t,this.gates=[.5],this.body=this.part({r:+e.k}),this.tail=this.part({r:.5*e.k,mult:1.6}),this.mode=`glide`,this.mt=0,this.dir=1,this.x=-e.hw-3}come(e,t){let n=this.w;this.x=n.px(-1.6+1.6*S(e)),this.y=n.py(.8),this.place()}place(){let e=T(this.rot),t=w(this.rot);this.body.x=this.x,this.body.y=this.y,this.tail.x=this.x+t*1*this.k,this.tail.y=this.y-+e*this.k}move(e){let t=this.w;this.mt+=e;let n=this.x;this.y;let r=(this.phase>1?1.25:1)*(this.n?1.15:1);if(this.mode===`glide`){let n=t.beat*M/24;this.gx=t.px(w(n)*.8),this.gy=t.py(.76+.12*w(n*2));let i=1-Math.exp(-e*2.2*r);this.x+=(this.gx-this.x)*i,this.y+=(this.gy-this.y)*i,this.mt>6.5/r&&t.beat%4<.1&&(this.mode=`warn`,this.mt=0,this.dir=this.x>0?-1:1,t.e(`heavywarn`,{x:this.x}))}else if(this.mode===`warn`)this.x+=(t.px(-this.dir*1.05)-this.x)*O(1,e*3),this.y+=(t.py(.42)-this.y)*O(1,e*3),this.mt>.9*t.d.warn+.3&&(this.mode=`pass`,this.mt=0,t.e(`dive`,{x:this.x,y:this.y,type:`kite`}));else{let e=1.9/r,n=this.mt/e;this.x=t.px(this.dir*(-1.05+2.1*n)),this.y=t.py(.42-.16*w(n*E)),A(n*9)!==this.lq&&n<1&&(this.lq=A(n*9),t.shoot(this.x,this.y-.4,E,.8,P.petal,{g:this.n?5.5:4,wave:0}),t.e(`eshot`,{x:this.x,k:0})),n>=1&&(this.mode=`glide`,this.mt=0)}let i=(this.x-n)/e;this.rot+=(N(-i*.05,-.8,.8)-this.rot)*O(1,e*5),this.place()}act(){let e=this.w;if(this.mode!==`glide`)return;let t=this.phase>1?2:3;if(this.every(t)&&(e.fan(this.x,this.y-.5,this.n?3:2,.3,5.2,P.needle,e.aim(this.x,this.y,5.2)),e.e(`eshot`,{x:this.x,k:1})),this.phase>1&&this.every(8,3)){for(let t=0;t<10;t++)e.shoot(this.x,this.y,t/10*M+.3,3.2,this.n?P.mirror:P.bead);e.e(`eshot`,{x:this.x,k:0})}if(this.n&&this.every(20,9))for(let t=0;t<2;t++)e.enter({type:`lancet`,i:t,n:2,pat:`comb`,side:`both`,ph:0})}},ie=class extends te{constructor(e){super(`oldrime`,e),this.gates=[.5],this.core=this.part({r:+e.k}),this.spikes=[];for(let t=0;t<6;t++)this.spikes.push(this.part({r:.5*e.k,hp:5,i:t,regrow:0}))}move(e){let t=this.w,n=x(t.beat)*M,r=t.px(w(n/28)*.6),i=t.py(.7+.07*w(n/14)),a=1-Math.exp(-e*4);this.rot=w(n/28+1)*-.15,this.x+=(r-this.x)*a,this.y+=(i-this.y)*a,this.core.x=this.x,this.core.y=this.y,this.ang=(this.ang||0)+e*(this.phase>1?1.5:.9);let o=(1.95+(this.phase>1?.5*w(t.beat*M/8):0))*this.k;for(let t of this.spikes){let n=this.ang+t.i*M/6;t.x=this.x+T(n)*o,t.y=this.y+w(n)*o*.9,t.a=n,t.on?t.grow=O(1,(t.grow??1)+e*1.5):(t.regrow-=e,t.regrow<=0&&(t.on=!0,t.hp=t.max,t.grow=0))}}lost(e){e.regrow=7,this.w.e(`icebreak`,{x:e.x,y:e.y}),this.w.addScore(200,e.x,e.y)}act(){let e=this.w;if(this.every(4)&&(e.fan(this.x,this.y-.5,5,1.3,3.6,P.icicle,E,{g:1.6}),e.e(`eshot`,{x:this.x,k:1})),this.every(8,6))for(let t of this.spikes)t.on&&(this.phase>1||t.i%2)&&e.shoot(t.x,t.y,e.aim(t.x,t.y,4.4),4.4,P.icicle);if(this.phase>1&&this.every(6,3)){let t=N(e.players[0].x+(e.r()-.5)*5,-e.hw+1,e.hw-1);e.addHaz(`icicle`,t,e.H-.15,{hp:2,r:.42*e.k}),e.e(`icewarn`,{x:t})}}},ae=class extends te{constructor(e){super(`sisters`,e),this.u=[];for(let t=0;t<4;t++)this.u.push(this.part({r:.8*e.k,hp:u.sisters,i:t,mirror:!0,shield:!0,open:0,rot:0}))}get frac(){let e=0,t=0;for(let n of this.u)e+=k(0,n.on?n.hp:0),t+=n.max;return e/t}check(){}lost(e){this.w.e(`kill`,{x:e.x,y:e.y,vx:0,type:`sister`,side:0,size:2.6*this.k,rot:0}),this.w.addScore(3e3,e.x,e.y),this.u.some(e=>e.on)||this.die()}move(e){let t=this.w,n=this.u.filter(e=>e.on),r=x(t.beat)*M/(20+n.length*2),i=n.length?n[A(t.beat/3)%n.length]:null;for(let n of this.u){if(!n.on)continue;let a=r+n.i*M/4,o=n.x;n.x=t.px(T(a)*.66+w(r*.5)*.12),n.y=t.py(.7+w(+a)*.16+w(a*3)*.03);let s=+(n===i&&t.beat%3<2.4);n.open+=N(s-n.open,-e*8,e*8),n.shield=n.open<.5,n.rot+=(N((n.x-o)/e*-.05,-.5,.5)-n.rot)*O(1,e*6)}i&&(this.x=i.x,this.y=i.y,this.lead=i)}act(){let e=this.w,t=this.lead;if(!t||!t.on)return;this.every(3,.5)&&(e.fan(t.x,t.y,3,.42,5,P.mirror,e.aim(t.x,t.y,5)),e.e(`eshot`,{x:t.x,k:0}));let n=this.u.filter(e=>e.on).length;if(this.every(12,7))for(let t of this.u)t.on&&e.shoot(t.x,t.y,E,3.2,P.ring);if(n<3&&this.every(4,2)){let n=this.u.find(e=>e.on&&e!==t)||t;e.fan(n.x,n.y,4,1,4.2,P.bead,E)}}},oe=class extends te{constructor(e){super(`saltwing`,e);let t=e.k*(e.W<14?.82:1);this.sz=t,this.wheel=this.part({r:.95*t}),this.wings=[-1,1].map(e=>this.part({r:1.5*t,mult:.35,s:e})),this.spin=0}place(){let e=T(this.rot),t=w(this.rot),n=this.sz;this.wheel.x=this.x+t*.4*n,this.wheel.y=this.y-e*.4*n;for(let r of this.wings)r.x=this.x+r.s*2.7*n*e,r.y=this.y+.5*n+r.s*2.7*n*t}move(e){let t=this.w,n=x(t.beat)*M,r=t.px(w(n/32)*.46),i=t.py(.7+.06*w(n/16)),a=this.x;if(this.swoop){this.swoop+=e;let n=this.swoop/3.4;if(n<.28)i=t.py(.86),r=t.px(-this.sd*.5);else if(n<1){let e=(n-.28)/.72;r=t.px(this.sd*(-.5+1*e)),i=t.py(.86)*(1-w(e*E))+(t.railY+4*t.k)*w(e*E)}else this.swoop=0}let o=1-Math.exp(-e*(this.swoop?5:2.4));this.x+=(r-this.x)*o,this.y+=(i-this.y)*o,this.rot+=(N((this.x-a)/e*-.03,-.3,.3)-this.rot)*O(1,e*3),this.spin+=e*(this.phase===3?1.5:.5),this.place(),this.intro<=0&&this.touch(this.wheel.x,this.wheel.y,.7*this.sz)}shift(e){e===2&&(this.crash(),this.hold=this.w.beat+6),e===3&&(this.hold=this.w.beat+3)}act(){let e=this.w,t=this.wheel;if(!(this.hold>e.beat)){if(this.phase===1){if(this.every(4)&&(e.fan(t.x,t.y,7,1.5,4,P.bead,e.aim(t.x,t.y,4)),e.e(`eshot`,{x:t.x,k:0})),this.every(4,2))for(let t of this.wings)e.shoot(t.x,t.y,e.aim(t.x,t.y,5),5,P.needle);if(this.every(16,9))for(let t=0;t<3;t++)e.enter({type:`pane`,i:t,n:3,pat:`drift`,side:`both`,ph:0})}if(this.phase===2){if(this.every(24,2)){let t=e.r()<.5?-1:1;e.addHaz(`swing`,0,0,{ox:0,oy:e.H+1.5,len:e.H+1.5-e.railY-.9*e.k,amp:.62*O(1,e.hw/8),rate:1.55,ph:t>0?-E/2:E/2,life:9.5,r:.55*e.k,hp:0}),e.e(`heavywarn`,{x:0})}if(this.every(4)&&(e.fan(t.x,t.y,4,.9,4.4,P.bead,e.aim(t.x,t.y,4.4)),e.e(`eshot`,{x:t.x,k:0})),this.every(8,5))for(let t of this.wings)e.fan(t.x,t.y,3,.5,4.2,P.needle,E)}if(this.phase===3){if(!this.swoop&&this.every(1)){for(let n=0;n<4;n++)e.shoot(t.x,t.y,this.spin+n*M/4,3.5,P.bead);e.e(`eshot`,{x:t.x,k:0})}this.every(16,8)&&(this.swoop=.001,this.sd=e.players[0].x>0?1:-1,e.e(`heavywarn`,{x:this.x})),this.every(8,4)&&!this.swoop&&e.fan(t.x,t.y,3,.3,5.6,P.needle,e.aim(t.x,t.y,5.6))}}}},se=class extends te{constructor(e){super(`choir`,e),this.u=[0,1,2].map(t=>this.part({r:[.8,.92,1.08][t]*e.k,i:t,open:0,rot:0,size:[3.6,4.2,5][t]*e.k*(e.W<14?.8:1)})),this.x=0}move(e){let t=this.w,n=this.phase,r=[30,24,16][n-1],i=x(t.beat)*M/r,a=n===3?2:4,o=A(t.beat/a)%3;this.cur=o;for(let r of this.u){let a=i+r.i*M/3,s=r.x,c=T(a)*.62,l=.7+w(a)*.15;n===2&&(c=(r.i-1)*.58+w(i*2)*.16,l=.74+.05*w(i*3+r.i*2));let u=1-Math.exp(-e*5);r.x+=(t.px(c)-r.x)*u,r.y+=(t.py(l)-r.y)*u;let d=+(r.i===o);r.open+=N(d-r.open,-e*6,e*6),r.mult=.25+.95*r.open,r.rot+=(N((r.x-s)/e*-.05,-.4,.4)-r.rot)*O(1,e*5)}this.x=this.u[o].x,this.y=this.u[o].y}shift(e){e===2?(this.crash(),this.hold=this.w.beat+5):this.hold=this.w.beat+3}act(){let e=this.w;if(this.hold>e.beat)return;let t=this.u[this.cur],n=this.phase,r=n===3?2:4,i=e.beat%r;if(t.i===0&&i>.4&&this.every(n===3?.5:1,.5)&&(e.fan(t.x,t.y,2,.22,5.4,P.needle,e.aim(t.x,t.y,5.4)),e.e(`sing`,{i:0,x:t.x})),t.i===1&&i>.4&&this.every(1,.5)){for(let n of[-1,1])for(let r=0;r<2;r++)e.shoot(t.x,t.y,E+n*(.18+r*.42),3.3,P.bead,{wave:n*.8});e.e(`sing`,{i:1,x:t.x})}if(t.i===2&&this.every(r===2?2:4,1)){let n=A(e.r()*18);for(let r=0;r<18;r++)D((r-n+27)%18-9)<7.4&&e.shoot(t.x,t.y,r/18*M,2.9,P.ring);e.e(`sing`,{i:2,x:t.x})}if(n===2&&this.every(6,2)){let t=e.players[0].x;for(let n=0;n<3;n++){let r=N(t+(n-1)*e.W*.27+(e.r()-.5)*2,-e.hw+1,e.hw-1);e.addHaz(`column`,r,0,{w:1.25*e.k,warn:1.05,hold:.7,hp:0})}e.e(`heavywarn`,{x:t})}if(n===3&&this.every(12,6)){for(let t=0;t<2;t++)e.addHaz(`column`,e.px(t?.72:-.72),0,{w:1.6*e.k,warn:1,hold:1.2,hp:0});e.e(`heavywarn`,{x:0})}}},ce=class extends te{constructor(e){super(`larva`,e),this.N=12,this.sp=.92*e.k,this.segs=[];for(let t=0;t<this.N;t++)this.segs.push(this.part({r:.55*e.k,hp:u.larva*(1+e.loop*.2)*(e.players.length>1?1.3:1),i:t,x:0,y:e.H+3+t,rot:0}));this.chains=[{s:this.segs.slice(),a:0,v:1,tr:[],ph:0,id:0}],this.cid=1}get frac(){let e=0,t=0;for(let n of this.segs)e+=n.on?n.hp:0,t+=n.max;return e/t}check(){}come(e,t){this.z=0,this.move(t)}move(e){let t=this.w,n=this.segs.filter(e=>e.on).length;for(let r of this.chains){let i=r.s[0];if(!i)continue;r.a+=e*(.62+.1*(this.N-n)/this.N*3)*t.speed*(r.id%2?-1:1)*(.85+.15*t.d.shot);let a=r.a+r.ph,o=t.px(w(+a+r.id)*.84),s=t.py(.66+.22*w(a*2+r.id*1.7)-(r.low||0)),c=o-i.x,l=s-i.y,u=j(c,l)||1,d=O(u*3,6.4*t.k*(1+(this.N-n)*.035));i.x+=c/u*d*e,i.y+=l/u*d*e;let f=(ee(-c,l)-i.rot+E*5)%M-E;i.rot+=f*O(1,e*6),i.head=!0;let p=r.tr[0];(!p||j(i.x-p[0],i.y-p[1])>.12)&&(r.tr.unshift([i.x,i.y]),r.tr.length>160&&r.tr.pop());let m=j(i.x-r.tr[0][0],i.y-r.tr[0][1]),h=0,g=i.x,_=i.y;for(let t=1;t<r.s.length;t++){let n=t*this.sp;for(;h<r.tr.length-1&&m<n;)m+=j(r.tr[h+1][0]-r.tr[h][0],r.tr[h+1][1]-r.tr[h][1]),h++;let i=r.s[t],a=r.tr[h];if(m>=n*.98)i.x+=(a[0]-i.x)*O(1,e*14),i.y+=(a[1]-i.y)*O(1,e*14);else{let e=r.s[t-1],n=i.x-e.x,a=i.y-e.y,o=j(n,a)||1;o>this.sp&&(i.x=e.x+n/o*this.sp,i.y=e.y+a/o*this.sp)}i.rot=ee(-(g-i.x),_-i.y),g=i.x,_=i.y,i.head=!1}this.intro<=0&&this.touch(i.x,i.y,.42*t.k)}let r=this.chains[0];r&&r.s[0]&&(this.x=r.s[0].x,this.y=r.s[0].y)}lost(e){let t=this.w,n=this.chains.find(t=>t.s.includes(e));if(t.e(`segbreak`,{x:e.x,y:e.y,rot:e.rot}),t.addScore(1200,e.x,e.y),!n)return;let r=n.s.indexOf(e),i=n.s.slice(0,r),a=n.s.slice(r+1);if(n.s=i,n.tr,a.length){let r={s:a,a:n.a+1.3,v:1,tr:a.map(e=>[e.x,e.y]),ph:this.cid*1.9,id:this.cid++};this.chains.push(r),i.length&&t.e(`split`,{x:e.x,y:e.y,type:`larva`,size:2})}this.chains=this.chains.filter(e=>e.s.length);let o=this.segs.filter(e=>e.on).length;if(o<=this.N*.55&&this.phase===1){this.phase=2,t.e(`phase`,{id:this.id,n:2,x:this.x,y:this.y}),this.crash();for(let e=0;e<5;e++)t.addHaz(`icicle`,t.px(-.8+e*.4),t.H-.15,{hp:2,r:.42*t.k})}o||(this.x=e.x,this.y=e.y,this.die()),t.d.habits&&t.fan(e.x,e.y,5,M*.8,3.4,P.icicle,0)}act(){let e=this.w;if(this.chains.forEach((t,n)=>{let r=t.s[0];if(!r||r.y>e.H)return;let i=t.s.length<3;this.every(i?6:3,n*.75)&&(e.fan(r.x,r.y,i?1:3,.5,4.4,P.bead,e.aim(r.x,r.y,4.4)),e.e(`eshot`,{x:r.x,k:0})),!i&&this.every(8,5+n)&&t.s.forEach((t,n)=>{n%3==1&&e.shoot(t.x,t.y,E,2.2,P.icicle,{g:3})})}),this.every(this.phase>1?5:9,4)){let t=N(e.players[0].x+(e.r()-.5)*6,-e.hw+1,e.hw-1);e.addHaz(`icicle`,t,e.H-.15,{hp:2,r:.42*e.k}),e.e(`icewarn`,{x:t})}}},le=class extends te{constructor(e){super(`emperor`,e);let t=e.k*(e.W<14?.78:1);this.sz=t,this.head=this.part({r:1.05*t}),this.wings=[-1,1].map(e=>this.part({r:1.55*t,mult:.3,s:e})),this.y=-6,this.sub=0}come(e,t){let n=this.w;this.x=0,this.z=-14*(1-S(e)),this.y=-5+(n.py(.7)+5)*S(e),this.place(),e>.25&&!this.w.broken&&this.crash()}place(){let e=this.sz;this.head.x=this.x,this.head.y=this.y;for(let t of this.wings)t.x=this.x+t.s*3*e,t.y=this.y+.7*e;let t=this.sub>.3||this.z<-2;for(let e of this.parts)e.ghost=t}move(e){let t=this.w,n=x(t.beat)*M,r=t.py(.7+.05*w(n/12)),i=t.px(w(n/36)*.4),a=this.x;if(this.dv){this.dv+=e;let t=this.dv/7.5;t<.2?this.sub=S(t/.2):t<.72?this.sub=1:t<1?this.sub=1-S((t-.72)/.28):(this.dv=0,this.sub=0),this.y=r*(1-this.sub)+-6*this.sub}else this.y+=(r-this.y)*O(1,e*2.5);this.x+=(i-this.x)*O(1,e*2),this.rot+=(N((this.x-a)/e*-.04,-.25,.25)-this.rot)*O(1,e*3),this.place()}shift(e){e===2&&(this.dv=.001,this.w.e(`wave`,{big:1})),this.hold=this.w.beat+3}act(){let e=this.w;if(this.hold>e.beat)return;let t=this.phase,n=this.head;if(t===2&&(this.every(22,11)&&!this.dv&&(this.dv=.001),this.every(this.dv?2:4))){let t=this.dv?2:3;for(let n=0;n<t;n++){let t=n===0?e.players[0].x:(e.r()*2-1)*(e.hw-1);e.addHaz(`bolt`,t,0,{w:.9*e.k,warn:.85,hold:.28,hp:0})}e.e(`boltwarn`,{x:0})}if(!(this.sub>.1)){if(t!==3||e.beat%16<8){if(this.every(.5)){let t=A(e.beat*2)%16;if(t<9){let n=this.x+(t/8-.5)*6.4*this.sz*(A(e.beat/8)%2?-1:1);e.shoot(n,this.y-.2,E+(n-this.x)*-.02,4.4,P.bead),e.shoot(2*this.x-n,this.y-.2,E-(n-this.x)*-.02,3.4,P.petal),e.e(`eshot`,{x:n,k:0})}}this.every(8,6)&&(e.fan(n.x,n.y,5,.8,5,P.needle,e.aim(n.x,n.y,5)),e.e(`eshot`,{x:n.x,k:1}))}if(t===3){if(this.every(4)){let t=e.r();for(let r=0;r<22;r++)e.shoot(n.x,n.y,(r+t)/22*M,3.3,r%2?P.ring:P.bead);e.e(`eshot`,{x:n.x,k:0})}if(this.every(4,2))for(let t of this.wings)e.fan(t.x,t.y,3,.4,4.8,P.petal,e.aim(t.x,t.y,4.8));this.every(12,9)&&(e.addHaz(`bolt`,e.players[0].x,0,{w:.9*e.k,warn:.85,hold:.28,hp:0}),e.e(`boltwarn`,{x:0}))}if(t>1&&this.every(28,20))for(let t=0;t<4;t++)e.enter({type:`cinder`,i:t,n:4,pat:`pendulum`,side:`top`,ph:0})}}},ue=class extends te{constructor(e){super(`rosace`,e);let t=e.k*(e.W<14?.74:1);this.R=4.55*t,this.sz=t,this.core=this.part({r:.85*t,shield:!0});let n=(1+e.loop*.2)*(e.players.length>1?1.3:1);this.outer=Array.from({length:16},(e,r)=>this.part({r:.62*t,hp:6*n,ring:0,i:r})),this.moons=Array.from({length:8},(e,r)=>this.part({r:.6*t,hp:9*n,ring:1,i:r,shield:!0})),this.petals=Array.from({length:8},(e,r)=>this.part({r:.52*t,hp:9*n,ring:2,i:r,shield:!0})),this.a=0,this.open=0,this.b=0,this.out=0,this.gates=[],this.tot=240*n*e.d.hp}get frac(){let e=0;for(let t of[this.outer,this.moons,this.petals])for(let n of t)n.on&&(e+=n.hp);return(e+k(0,this.hp))/(this.tot+this.hp0)}check(){this.hp<=0&&this.die()}die(){if(!this.dead){this.dead=!0;for(let e of this.parts)e.on=!1;this.w.e(`bossDie`,{id:this.id,x:this.x,y:this.y,home:!0})}}lost(e){let t=this.w;t.e(`panefree`,{x:e.x,y:e.y,ring:e.ring,i:e.i}),t.addScore(800,e.x,e.y),this.phase===1&&!this.outer.some(e=>e.on)?this.go(2):this.phase===2&&!this.moons.some(e=>e.on)?this.go(3):this.phase===3&&!this.petals.some(e=>e.on)&&!this.lastSaid&&(this.lastSaid=1,t.say(`lantern_last`))}go(e){this.phase=e,this.pt=0,this.hold=this.w.beat+5,this.w.e(`phase`,{id:this.id,n:e,x:this.x,y:this.y});for(let e of this.w.shots)e.on&&this.w.puff(e);if(e===2){this.crash();for(let e of this.moons)e.shield=!1}if(e===3){for(let e of this.petals)e.shield=!1;this.core.shield=!1}}move(e){let t=this.w,n=x(t.beat)*M;this.sz;let r=t.px(w(n/40)*(this.phase===3?.34:.12)),i=t.py(.615+.025*w(n/16)),a=1-Math.exp(-e*2.5);this.x+=(r-this.x)*a,this.y+=(i-this.y)*a,this.a+=e*[0,.28,.42,.55][this.phase]*t.speed,this.b-=e*.5,this.out+=(+(this.phase===2)-this.out)*O(1,e*1.2),this.core.x=this.x,this.core.y=this.y;for(let e of this.outer){e.a=this.a+(e.i+.5)*M/16;let t=this.R*.81;e.x=this.x+T(e.a)*t,e.y=this.y+w(e.a)*t}for(let e of this.moons){e.a=-this.a*.8+e.i*M/8;let n=this.R*(.585+this.out*(.28+.14*w(t.beat*M/8+e.i)));e.x=this.x+T(e.a)*n*(1+this.out*.25*O(1,t.W/16)),e.y=this.y+w(e.a)*n*(1-this.out*.12)}let o=this.phase===3?t.beat%8<4?1:.12:0;this.open+=N(o-this.open,-e*3,e*3),this.core.mult=this.phase===3?.35+.9*this.open:1;for(let e of this.petals){e.a=this.b+e.i*M/8;let t=this.R*(.29+.2*this.open);e.x=this.x+T(e.a)*t,e.y=this.y+w(e.a)*t}}act(){let e=this.w;if(this.hold>e.beat)return;let t=this.phase;if(t===1){if(this.every(.5)){let t=A(e.beat*2)%16,n=this.outer[t];n.on&&n.y<e.H-.2&&(e.shoot(n.x,n.y,e.aim(n.x,n.y,4.2),4.2,[P.petal,P.bead,P.ring,P.needle][t%4]),e.e(`sing`,{i:t%3,x:n.x}))}if(this.every(8,6)){let t=e.r();for(let n=0;n<18;n++)e.shoot(this.x,this.y,(n+t)/18*M,2.8,P.bead);e.e(`eshot`,{x:this.x,k:0})}}if(t===2){if(this.every(1)){let t=this.moons.filter(e=>e.on),n=t[A(e.beat)%k(1,t.length)];n&&(e.fan(n.x,n.y,2,.3,4.4,P.bead,e.aim(n.x,n.y,4.4)),e.e(`sing`,{i:A(e.beat)%3,x:n.x}))}if(this.every(8,3)&&(e.addHaz(`column`,N(e.players[0].x,-e.hw+1,e.hw-1),0,{w:1.4*e.k,warn:1,hold:.8,hp:0}),e.e(`heavywarn`,{x:0})),this.every(4,2))for(let t=0;t<6;t++)e.shoot(this.x,this.y,this.a*2+t*M/6,3.2,P.ring,{turn:.25})}if(t===3){if(this.open>.5&&this.every(.5)){for(let t=0;t<3;t++)e.shoot(this.x,this.y,this.a*3+t*M/3,3.5,P.petal,{turn:.2});e.e(`eshot`,{x:this.x,k:0})}if(this.open<.5&&this.every(2)&&(e.fan(this.x,this.y,5,.9,4.8,P.needle,e.aim(this.x,this.y,4.8)),e.e(`eshot`,{x:this.x,k:1})),this.every(16,10)){for(let t of[-.6,.6])e.addHaz(`column`,e.px(t),0,{w:1.5*e.k,warn:1,hold:1,hp:0});e.e(`heavywarn`,{x:0})}}}},de=1/120,{sin:F,cos:fe,PI:pe,abs:me,min:he,max:ge,floor:_e,hypot:ve,atan2:ye,sqrt:t}=Math,be=pe*2,xe=(e,t,n)=>e<t?t:e>n?n:e,L={bead:0,needle:1,ring:2,petal:3,icicle:4,mirror:5},Se=[`clear`,`wide`,`strong`,`homing`],Ce=class{constructor(e){this.o=Object.assign({mode:`story`,zone:0,diff:`normal`,players:1,lens:`clear`,charm:`none`,seed:1,loop:0,W:20,H:14.4,railY:1.95,scale:1,bpm:()=>100,flash:!0,continues:3},e),this.r=(e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296})(this.o.seed),this.d=ma[this.o.diff],this.ev=[],this.W=this.o.W,this.H=this.o.H,this.railY=this.o.railY,this.k=this.o.scale,this.hw=this.W/2,this.time=0,this.beat=0,this.stepBeat=0,this.pull=0,this.score=0,this.chain=0,this.chainT=0,this.mult=1,this.panesMax=this.d.panes+ +(this.o.charm===`putty`),this.panes=this.panesMax,this.continues=this.o.continues,this.used=0,this.moths=Array.from({length:96},()=>({on:!1})),this.bolts=Array.from({length:200},()=>({on:!1})),this.shots=Array.from({length:460},()=>({on:!1})),this.picks=Array.from({length:10},()=>({on:!1})),this.haz=Array.from({length:24},()=>({on:!1})),this.players=Array.from({length:this.o.players},(e,t)=>({id:t,x:this.o.players>1?t?3:-3:0,vx:0,lean:0,fireT:0,inv:1.5,lens:this.o.lens,lvl:1,recoil:0,lit:!1,in:{x:0,slow:!1,fire:!1,tx:null}})),this.stat={kills:0,clean:0,bestMult:1,lenses:0,beams:0,thieves:0,iceKills:0,sunKills:0,lensKills:0,fused:0,hits:0,shotsFired:0,max:{},secret:{},boss:{},perfectZones:0,noFuse:0,coopBoss:0},this.meter=0,this.beam=null,this.boss=null,this.bosses=[],this.phase=`none`,this.phaseT=0,this.zoneI=this.o.zone,this.loop=this.o.loop,this.zoneHits=0,this.zoneFused=0,this.sinceDrop=0,this.over=!1,this.won=!1,this.said={},this.dim=0,this.broken=!1,this.lensAng=0,this.walls=[0,0],this.sway=0,this.beams=[],this.rushT=0,this.attackT=180,this.slowmo=0,this.freeze=0,this.startZone()}get zone(){return g[this.zoneI]}get speed(){return 1+this.loop*.07}e(e,t){this.ev.push([e,t||{}])}say(e,t=!0){t&&this.said[e]||(this.said[e]=1,this.e(`say`,{k:e}))}px(e){return e*(this.hw-.9*this.k)}py(e){return this.railY+e*(this.H-this.railY-.3)}startZone(){this.bpm=this.o.bpm(this.zone)*this.speed,this.waveI=-1,this.zoneHits=0,this.zoneFused=0,this.broken=!1,this.clearAll(),this.lampHp=0,this.lamp=null,this.hang=[],this.setPhase(`intro`),this.e(`zone`,{zone:this.zone,loop:this.loop})}clearAll(){for(let e of[this.moths,this.shots,this.haz,this.bolts])for(let t of e)t.on=!1;this.bosses=[],this.boss=null,this.beam=null}setPhase(e){this.phase=e,this.phaseT=0,this.phaseB=this.beat}nextWave(){let e=o[this.zone];this.waveI++,this.o.mode===`attack`?(this.setPhase(`wave`),this.spawnWave(e[(this.waveI*3+1)%8])):this.waveI===5&&!this.restDone?(this.restDone=!0,this.waveI=4,this.setPhase(`rest`),this.e(`rest`,{}),this.say(this.zone+`_rest`),this.supply(!0)):this.waveI===5&&!this.miniDone?(this.waveI=4,this.miniDone=!0,this.warnBoss(s[this.zone],!0)):this.waveI>=e.length?this.warnBoss(c[this.zone],!1):(this.setPhase(`wave`),this.spawnWave(e[this.waveI]),this.waveI===2&&this.addLamp())}warnBoss(e,t){if(this.pending=e,this.mini=t,this.setPhase(`warn`),this.e(`warn`,{id:e,mini:t}),this.say(this.zone+(t?`_mini`:`_boss`),!1),!t)for(let e of this.shots)e.on&&this.puff(e)}spawnWave(e){if(this.def=e,this.diveAt=this.beat+e.dive[0]*this.d.dive+4,this.diveN=0,this.wild=0,this.waveB=this.beat,this.queue=[],e.g.forEach(([e,t,n,r,i,a],o)=>{let s=t+ +(this.loop>0)+ +(this.o.players>1);e===`gleaner`&&(s=t),(n===`pairs`||e===`diptych`)&&(s+=s%2);for(let t=0;t<s;t++)this.queue.push({b:this.beat+i+t*.5,type:e,i:t,n:s,pat:n,side:r,ph:(a||0)*16,gi:o})}),this.queue.sort((e,t)=>e.b-t.b),this.e(`wave`,{i:this.waveI,type:e.g[0][0]}),e.hang)for(let t=0;t<e.hang;t++)this.addHaz(`block`,this.px(e.hang>1?t?.5:-.5:this.r()<.5?-.35:.35),this.H+2,{ty:this.py(.62+.1*t),hp:5});e.teach&&this.say(e.teach),e.drop&&(this.dropDue=this.beat+10)}spawn(e,t,n,r){let i=this.moths.find(e=>!e.on);if(!i)return null;let o=a[e];return Object.assign(i,{on:!0,type:e,x:t,y:n,vx:0,vy:0,side:0,hp:Math.ceil(o.hp*(e===`pane`?1:this.d.hp)),size:o.size*this.k*I.scale,st:`enter`,t:0,age:0,rot:0,flap:this.r()*6,tempo:1,off:0,i:0,n:1,pat:`drift`,ph:0,ext:0,flash:0,tele:0,open:1,angry:!1,mate:null,link:null,hue:0,last:-1,tint:null,carry:null,z:0,bank:0,wob:this.r()*6,gone:!1,bornB:this.beat,scale:1},r||{}),i}enter(e){let t=b[e.side](e.i,e.n,this.r),n=this.spawn(e.type,this.px(t[0][0]),this.py(t[0][1]),{i:e.i,n:e.n,pat:e.pat,ph:e.ph,e:t});n&&(e.type===`diptych`&&(e.i%2&&this.lastDip&&this.lastDip.on&&this.lastDip.type===`diptych`?(n.link=this.lastDip,this.lastDip.link=n,n.tint=1):this.lastDip=n),e.type===`gleaner`&&(n.carry=!0,this.say(`thief`)),e.i%3==0&&this.e(`entry`,{x:n.x,type:e.type}))}slot(e){let t=y[e.pat](e.i,e.n,x(this.beat)+e.ph);return[this.px(t[0]),this.py(t[1])]}addHaz(e,t,n,r){let i=this.haz.find(e=>!e.on);return i?(Object.assign(i,{on:!0,kind:e,x:t,y:n,vx:0,vy:0,t:0,hp:3,r:.6*this.k,st:0,rot:0,flash:0,ty:n,w:0},r||{}),i):null}addLamp(){if(this.stat.secret[this.zone]&&this.o.mode!==`story`)return;let e={quay:[-.93,.52],chapel:[.94,.6],icearch:[-.92,.8],blacksea:[.93,.46],lantern:[-.94,.74]}[this.zone];this.lamp={x:this.px(e[0]),y:this.py(e[1]),hp:4,max:4,flash:0,t:0}}supply(e){let t=Se.filter(e=>e!==`clear`),n=_e(this.r()*3);e?(this.addPick(`lens`,-.4,t[n],1),this.addPick(`lens`,.4,t[(n+1+_e(this.r()*2))%3],1)):this.addPick(`lens`,this.r()*1.2-.6,t[n],0),this.say(`lens`),this.sinceDrop=0,this.e(`supply`,{})}addPick(e,t,n,r,i){let a=this.picks.find(e=>!e.on);if(a)return Object.assign(a,{on:!0,kind:e,lens:n,pair:r,x:this.px(t),y:i??this.H+.8,t:0,held:null,rest:0,cyc:!r&&e===`lens`}),a}bolt(e,t,n,r,i,a,o,s){let c=this.bolts.find(e=>!e.on);if(!c)return null;let l=I.boltSpeed*(r===`strong`?.86:1);return Object.assign(c,{on:!0,x:e,y:t,vx:F(n)*l,vy:fe(n)*l,a:n,kind:r,dmg:i,r:a*this.k,pl:o,t:0,pierce:r===`strong`?3:0,hit:null,sun:!1,prism:!1,hue:0},s||{})}fire(e){let t=I.cartScale*this.k,n=e.x,r=this.railY+2.05*t,i=e.lvl,a=e.lit?1.6:1,o=I.fireRate,s={sun:e.lit};if(e.lens===`clear`){let t=[1,2,2,3][i-1];o=[8,8,9.5,10][i-1];for(let i=0;i<t;i++)this.bolt(n+(i-(t-1)/2)*.3*this.k,r,0,`clear`,+a,.15,e,s)}if(e.lens===`wide`){let t=[3,4,5,7][i-1];o=[6,6.5,7,7][i-1];for(let o=0;o<t;o++)this.bolt(n,r,(o-(t-1)/2)*[.17,.15,.14,.12][i-1],`wide`,.62*a,.14,e,s)}if(e.lens===`strong`&&(o=[3.4,3.8,4.2,4.6][i-1],this.bolt(n,r,0,`strong`,[2,2.6,3.2,4][i-1]*a,[.24,.28,.34,.4][i-1],e,s)),e.lens===`homing`){let t=[2,2,3,4][i-1];o=[5,6,6,6.5][i-1];for(let i=0;i<t;i++)this.bolt(n,r,(i-(t-1)/2)*.42,`homing`,.75*a,.15,e,s)}e.fireT=1/o,e.recoil=1,this.stat.shotsFired++,this.e(`fire`,{lens:e.lens,x:n,y:r,lit:e.lit,p:e.id})}shoot(e,t,n,r,i=0,a){let o=0;for(let e of this.shots)e.on&&o++;if(o>420)return null;let s=this.shots.find(e=>!e.on);return s?(r*=this.d.shot*(1+this.loop*.04)*(.55+.45*this.H/14.4),Object.assign(s,{on:!0,x:e,y:t,vx:F(n)*r,vy:fe(n)*r,kind:i,r:[.13,.1,.16,.13,.12,.13][i]*this.k,t:0,g:0,wave:0,bx:e,by:t,a:n,v:r,life:9,grow:0,col:0},a||{})):null}aim(e,t,n=6){let r=this.players[0];for(let t of this.players)me(t.x-e)<me(r.x-e)&&(r=t);let i=this.railY+.9*I.cartScale*this.k,a=ve(r.x-e,i-t)/ge(1,n*this.d.shot);return ye(xe(r.x+r.vx*a*this.d.lead,-this.hw,this.hw)-e,i-t)}fan(e,t,n,r,i,a,o,s){for(let c=0;c<n;c++)this.shoot(e,t,o+(n>1?(c/(n-1)-.5)*r:0),i,a,s)}puff(e){e.on=!1,this.e(`puff`,{x:e.x,y:e.y})}budget(){return this.d.fire*(1+this.loop*.15)*(1+.17*this.zoneI)}dive(e,t){e&&e.on&&e.st!==`dive`&&e.st!==`tele`&&e.st!==`enter`&&(e.st=`tele`,e.t=0,e.style=t,this.e(`tele`,{x:e.x,y:e.y}))}setDive(e){let t=this.players[_e(this.r()*this.players.length)],n=e.x,r=e.y,i=xe(t.x+t.vx*this.d.lead*.5,-this.hw+.5,this.hw-.5),a=e.side||(i>n?1:-1),o=this.railY-3.2*this.k,s=this.hw,c={plunge:[[n,r],[n,r+1.6],[i,r-1],[i,o]],swoop:[[n,r],[n-a*s*.5,r+.6],[i-a*s*.75,this.py(.12)],[i+a*s*.55,o]],loop:[[n,r],[n+a*s*.9,this.py(.35)],[i-a*s*.9,this.py(.55)],[i,o]],scissor:[[n,r],[n+a*s*.7,r-.5],[i+a*s*.5,this.py(.2)],[i-a*s*.35,o]],wire:[[n,r],[n,r+1.2],[i+(e.tint?1:-1)*1.5*this.k,r-2],[i+(e.tint?1:-1)*1.5*this.k,o]],skim:[[n,r],[a*-s*1.1,this.py(.3)],[-a*s*.8,this.py(.02)],[a*s*1.3,this.py(.1)]]};e.path=c[e.style]||c.swoop,e.st=`dive`,e.t=0,e.dur=({plunge:1.55,swoop:2.2,loop:2.5,scissor:1.9,wire:1.9,skim:2.6}[e.style]||2)*(e.type===`cinder`?.72:e.type===`lancet`?.85:1)/(.85+.15*this.d.shot)/this.speed,this.e(`dive`,{x:e.x,y:e.y,type:e.type})}split(e,t){if(this.e(`split`,{x:e.x,y:e.y,type:e.type,size:e.size}),this.addScore(a[e.type].score*.5,e.x,e.y,!1),this.meter=he(I.beaconNeed,this.meter+(this.o.charm===`match`?1.5:1)),e.type===`prism`){e.on=!1;for(let t=0;t<3;t++){let n=this.spawn(`mote`,e.x,e.y,{st:`half`,side:0,i:t,ax:e.x,ay:e.y,tempo:[1,1.5,2][t],off:[0,.33,.5][t],tint:[`#ff4a4a`,`#ffe14d`,`#3a8bff`][t],vx:(t-1)*6,vy:3});n&&(n.fuse=1e9)}this.kills(1,e);return}let n=this.spawn(e.type,e.x,e.y,{i:e.i,n:e.n,pat:e.pat,ph:e.ph});e.hp=a[e.type].half,e.st=`half`,e.side=-1,e.t=0,e.fuse=this.beat+I.fuseBeats*this.d.fuse*(this.o.charm===`tuning`?1.5:1),e.tempo=2,e.off=.5,e.ax=e.x,e.ay=e.y,e.vx=-7,e.vy=2.5,e.flash=1,n&&(Object.assign(n,{hp:e.hp,st:`half`,side:1,fuse:e.fuse,tempo:2,off:.5,ax:e.x,ay:e.y,vx:7,vy:2.5,mate:e,flash:1,size:e.size,angry:e.angry}),e.mate=n),this.d.habits&&this.shoot(e.x,e.y,pe,3.2,L.petal),this.say(`split`)}fuse(e){let t=e.mate;t&&t.on&&(e.x=(e.x+t.x)/2,e.y=(e.y+t.y)/2,t.on=!1,Object.assign(e,{side:0,mate:null,st:`form`,tempo:1.5,off:0,angry:!0,hp:a[e.type].hp+2,flash:1,scale:1.12}),this.stat.fused++,this.zoneFused++,this.e(`fuse`,{x:e.x,y:e.y,type:e.type}),this.say(`fuse`),this.d.habits&&this.fan(e.x,e.y,6,be*5/6,3.6,L.bead,0))}kills(e,t){this.stat.kills+=e}addScore(e,t,n,r=!0){if(r){this.chain++,this.chainT=I.chainTime+ +(this.o.charm===`bell`);let e=he(I.chainMax,1+_e(this.chain/I.chainStep));e>this.mult&&this.e(`mult`,{k:e}),this.mult=e,this.stat.bestMult=ge(this.stat.bestMult,e)}let i=Math.round(e*this.mult*this.d.bonus*(1+this.loop*.25)/10)*10;this.score+=i,r&&this.e(`score`,{s:i,x:t,y:n})}kill(e,t,n){if(!e.on)return;let r=a[e.type];e.on=!1,this.kills(1,e),t&&t.sun&&this.stat.sunKills++,t&&t.prism&&this.stat.lensKills++,n===`ice`&&this.stat.iceKills++;let i=r.score*(e.side?.6:1)*(e.angry?1.5:1);if(e.st===`dive`&&(i*=1.5),this.addScore(i,e.x,e.y),this.e(`kill`,{x:e.x,y:e.y,vx:t?0:e.vx,type:e.type,side:e.side,size:e.size*e.scale,rot:e.rot,tint:e.tint,why:n}),e.mate&&e.mate.on?(e.mate.mate=null,e.mate.alone=this.beat+(this.d.habits?1:2.5),e.mate.cut=this.beat,e.mate.fuse=1e9):e.side&&e.cut!==void 0&&this.beat-e.cut<I.cleanBeats*this.speed&&(this.stat.clean++,this.meter=he(I.beaconNeed,this.meter+2),this.addScore(r.score*1.5,e.x,e.y+.5),this.e(`clean`,{x:e.x,y:e.y}),this.say(`clean`)),e.cut=void 0,e.link){let t=e.link;t.link=null,t.on&&(t.tempo=2,t.off=.5,t.wild=this.beat+1.5,t.flash=1),e.link=null}if(e.type===`rime`)for(let t=-1;t<=1;t++)this.shoot(e.x,e.y,pe+t*.3,3.6,L.icicle,{g:3});if(e.type===`cinder`&&n!==`boom`){this.e(`boom`,{x:e.x,y:e.y});for(let t of this.moths)t.on&&t!==e&&ve(t.x-e.x,t.y-e.y)<1.9*this.k&&this.kill(t,null,`boom`)}e.carry&&(this.stat.thieves++,this.addPick(`lens`,0,Se[1+_e(this.r()*3)],0,e.y).x=e.x),e.stolen&&=(e.stolen.on=!0,e.stolen.x=e.x,e.stolen.y=e.y,null)}hitMoth(e,t){return e.st===`enter`&&e.y>this.H+.2?!1:(e.type===`shutter`&&!e.side&&e.open<.5?(e.flash=.6,this.e(`clank`,{x:t.x,y:t.y}),this.waveI<3&&this.say(`shutter`)):e.type===`mirror`&&!e.side&&e.open<.5?(e.flash=.8,this.e(`ping`,{x:t.x,y:t.y}),this.r()<.55/(1+(t.kind===`wide`))&&this.shoot(t.x,t.y,this.aim(t.x,t.y)+(this.r()-.5)*.5,4.4,L.mirror),this.say(`mirror`)):(e.hp-=t.dmg,e.flash=1,this.chainT=ge(this.chainT,.9),e.hp>0?this.e(`hit`,{x:t.x,y:t.y,type:e.type}):a[e.type].splits&&!e.side&&!e.angry?(t.sun&&this.stat.sunKills++,t.prism&&this.stat.lensKills++,this.split(e,t)):this.kill(e,t)),!0)}updateMoth(e,t){e.age+=t,e.flash=ge(0,e.flash-t*7);let n=this.beat*e.tempo+e.off,r=n-_e(n),i=a[e.type],o=_e(n)!==e.last;e.last=_e(n),e.pulse=(1-r)**3,e.t+=t;let s=e.x,c=e.y,l=60/this.bpm,u=0;if(e.type===`shutter`&&!e.side){let n=((this.beat+e.i)%4+4)%4,r=+(n<2);this.d.habits&&(r=+(n>.5&&n<1.9)),this.inSun(e.x)&&(r=1),(e.st===`dive`||e.st===`enter`)&&(r=e.st===`enter`?1:r);let i=e.open>.5;e.open+=xe(r-e.open,-t*9,t*9),!i&&e.open>.5&&e.st===`form`&&this.r()<.55*this.budget()&&(this.fan(e.x,e.y,3,.5,4.4,L.needle,this.aim(e.x,e.y,4.4)),this.e(`eshot`,{x:e.x,k:1}))}else if(e.type===`mirror`&&!e.side){let n=+(((this.beat+e.i*1)%4+4)%4<1.7);e.open+=xe(n-e.open,-t*10,t*10)}else e.open=1;if(e.st===`enter`){let t=3.2*l*(e.pat===`comb`?1.15:1),n=e.t/t,r=this.slot(e),i=[[this.px(e.e[0][0]),this.py(e.e[0][1])],[this.px(e.e[1][0]),this.py(e.e[1][1])],[this.px(e.e[2][0]),this.py(e.e[2][1])],r];if(n>=1)e.st=`form`,e.t=0;else{let t=S(n)*.5+n*.5;e.x=C(i,t,0),e.y=C(i,t,1)}}else if(e.st===`form`){let r=this.slot(e),a=1-Math.exp(-t*7);if(e.x+=(r[0]-e.x)*a,e.y+=(r[1]-e.y)*a,e.vx*=.9,o&&i.every&&_e(n+e.i*3)%i.every===0&&this.onScreen(e)&&this.r()<.85*this.budget()&&this.mothFire(e),e.type===`gleaner`){let n=null;for(let e of this.picks)e.on&&e.kind===`lens`&&e.y>this.railY+2.2&&!e.held&&(n=e);if(n&&!e.stolen&&e.age>2){let r=ye(n.y-e.y,n.x-e.x);e.x+=fe(r)*6*t,e.y+=F(r)*6*t,ve(n.x-e.x,n.y-e.y)<.6&&(n.on=!1,e.stolen=n,this.e(`steal`,{x:e.x,y:e.y}),this.say(`thief`),e.leave=this.beat+12)}e.leave&&this.beat>e.leave&&(e.st=`leave`)}e.wild&&this.beat>e.wild&&(e.wild=0,this.dive(e,`loop`))}else if(e.st===`half`){let r=e.side||e.i-1||.3;e.vx*=Math.exp(-t*2.2),e.vy*=Math.exp(-t*2.2),e.ax+=e.vx*t*.5,e.ay+=e.vy*t*.5,e.ax=xe(e.ax,-this.hw+1.2,this.hw-1.2),e.ay=xe(e.ay,this.py(.36),this.py(.9));let i=x(n)*be/8,a=1.25*this.k,s=e.ax+r*(.6+.5*fe(i))*a*1.3+F(i*2)*.35*r,c=e.ay+F(i)*a*.85*r,l=e.fuse-this.beat;if(l<4&&e.mate){let t=S(1-l/4),n=(e.x+e.mate.x)/2,r=(e.y+e.mate.y)/2;s+=(n-s)*t,c+=(r-c)*t,e.fusing=t,e.hum||(e.hum=1,e.side<0&&this.e(`fusing`,{x:e.x,y:e.y}))}else e.fusing=0,e.hum=0;let u=1-Math.exp(-t*8);if(e.x+=(s-e.x)*u,e.y+=(c-e.y)*u,l<=0&&e.side<0){this.fuse(e);return}o&&_e(n)%(e.type===`mote`?8:10)==(e.side>0?3:8)&&e.age>.5&&this.onScreen(e)&&this.r()<.8*this.budget()&&(this.shoot(e.x,e.y,this.aim(e.x,e.y,4.6),4.6,e.type===`censer`?L.petal:e.type===`shutter`?L.needle:L.bead),this.e(`eshot`,{x:e.x,k:0})),e.alone&&this.beat>e.alone?(e.alone=0,this.dive(e,this.r()<.5?`loop`:`scissor`),e.back=`half`):e.type===`mote`&&o&&this.r()<.035&&(this.dive(e,`loop`),e.back=`half`)}else if(e.st===`tele`)e.x+=F(this.time*46)*.02,e.y+=t*.7,e.t>.5*this.d.warn&&this.setDive(e);else if(e.st===`dive`){let t=e.t/e.dur;if(e.x=C(e.path,t,0),e.y=C(e.path,t,1),e.type===`censer`&&o&&e.y>this.railY+2.5&&this.shoot(e.x,e.y,pe+(this.r()-.5)*1.6,2.1,L.petal),e.type===`cinder`&&e.y<this.railY+1.5*this.k+.4){e.on=!1,this.e(`boom`,{x:e.x,y:e.y}),this.e(`kill`,{x:e.x,y:e.y,vx:0,type:e.type,side:0,size:e.size,rot:e.rot,why:`self`}),this.fan(e.x,e.y,5,2.2,5,L.petal,0,{g:7});return}t>=1&&(e.t=0,e.alone!==void 0&&e.back===`half`?(e.st=`half`,e.ax=this.px(this.r()*1.4-.7),e.ay=this.py(.7),e.y=this.H+1,e.x=e.ax,e.side&&!e.mate&&(e.alone=this.beat+3)):(e.st=`enter`,e.e=b.top(e.i,e.n,this.r),e.x=this.px(e.e[0][0]),e.y=this.py(1.22)))}else e.st===`leave`&&(e.y+=t*7,e.x+=e.i%2?t*2:-t*2,e.y>this.H+2&&(e.mate&&(e.mate.mate=null),e.link&&(e.link.link=null),e.on=!1));let d=(e.x-s)/t,f=(e.y-c)/t;e.bank+=(xe(d*.05,-.7,.7)-e.bank)*he(1,t*8),(u=e.st===`dive`?ye(-d,-f)+pe:-e.bank*.5)>pe&&(u-=be);let p=(u-e.rot+pe*5)%be-pe;e.rot+=p*he(1,t*7),e.side&&e.st===`half`&&(e.rot=F(n*pe)*.5*e.side-e.bank*.4),e.lvx=d,e.lvy=f;for(let t of this.players)if(t.inv<=0&&e.y<this.railY+2.2*this.k){let n=this.railY+.95*I.cartScale*this.k;if(ve(e.x-t.x,e.y-n)<I.contactR*e.size/1.8*(e.side?.8:1.1)+I.hitR*this.k){this.hurt(t),this.moths.indexOf(e)>=0&&e.on&&this.kill(e,null,`ram`);return}}e.link&&e.link.on&&e.st===`dive`&&e.link.st===`dive`&&e.tint&&this.wire(e,e.link)}wire(e,t){for(let n of this.players)if(n.inv<=0){let r=this.railY+.95*I.cartScale*this.k,i=t.x-e.x,a=t.y-e.y,o=i*i+a*a,s=xe(((n.x-e.x)*i+(r-e.y)*a)/ge(o,.01),0,1);ve(e.x+i*s-n.x,e.y+a*s-r)<I.hitR*this.k+.04&&this.hurt(n)}}onScreen(e){return e.y<this.H-.2&&e.y>this.railY+2.2&&me(e.x)<this.hw}mothFire(e){let t=this.aim(e.x,e.y,4.4);this.e(`eshot`,{x:e.x,k:0});let n=this.zoneI+this.loop;if(e.type===`pane`)this.fan(e.x,e.y,n>2?3:n>0?2:1,.34,e.angry?5.2:4.3,L.bead,t);else if(e.type===`censer`)for(let t of[-1,1])this.shoot(e.x,e.y-.3,pe+t*.55,2.6,L.petal,{wave:1.1*t});else e.type===`diptych`?this.fan(e.x,e.y,2,.26,5,L.needle,t):e.type===`rime`?me(e.x-this.players[0].x)<3.5?this.shoot(e.x,e.y-.3,pe,1.2,L.icicle,{g:7}):this.shoot(e.x,e.y,t,4,L.icicle):e.type===`prism`?this.fan(e.x,e.y,3,.7,4,L.bead,t):e.type===`mirror`?this.fan(e.x,e.y,2,.22,5.4,L.mirror,t):e.type===`mote`&&this.shoot(e.x,e.y,t,4.2,L.bead)}inSun(e){for(let t of this.beams)if(me(e-t.x)<t.w)return!0;return!1}hurt(e){if(!(e.inv>0||this.over||this.ending)){if(this.o.god)this.stat.hits++,e.inv=I.invuln;else{e.inv=I.invuln,this.stat.hits++,this.zoneHits++,this.chain=0,this.mult=1,this.o.mode===`attack`?this.score=ge(0,this.score-1500):this.panes--,e.lvl=ge(1,e.lvl-1),this.freeze=.1,this.e(`hurt`,{x:e.x,y:this.railY+.9,panes:this.panes,p:e.id});for(let t of this.shots)t.on&&ve(t.x-e.x,t.y-this.railY)<5&&this.puff(t);this.panes===1?this.say(`last`,!1):this.say(`crack`),this.panes<=0&&this.o.mode!==`attack`&&(this.over=!0,this.setPhase(`over`),this.e(`over`,{canContinue:this.continues>0&&(this.o.mode===`story`||this.o.mode===`rush`)}))}}}carryOn(){this.continues--,this.used++,this.panes=this.panesMax,this.over=!1,this.score=0,this.chain=0,this.mult=1;for(let e of this.players)e.inv=3,e.lvl=ge(2,e.lvl);for(let e of this.shots)e.on=!1;this.setPhase(this.bosses.length?`boss`:`wave`),this.queue||=[],this.e(`carry`,{}),this.supply(!1)}updatePlayer(e,t){let n=e.in,r=this.hw-.75*this.k,i=-r+this.walls[0],a=r-this.walls[1],o=e.x;if(this.players.length>1){let t=this.players[1-e.id];e.x<t.x?a=he(a,t.x-.7*this.k):i=ge(i,t.x+.7*this.k)}if(n.tx!==null&&n.tx!==void 0){let r=xe(n.tx,i,a)-e.x,o=I.drag*t;e.x+=xe(r,-o,o)}else e.x+=n.x*I.move*(n.slow?I.slow:1)*t*(this.W<14?.8:1);e.x=xe(e.x,i,a),e.vx=(e.x-o)/t,e.lean+=(xe(e.vx*.02,-.24,.24)-e.lean)*he(1,t*14),e.inv=ge(0,e.inv-t),e.recoil=ge(0,e.recoil-t*9),e.fireT-=t,e.lit=this.inSun(e.x),n.fire&&e.fireT<=0&&this.phase!==`intro`&&this.phase!==`over`&&!this.ending&&this.fire(e)}updateBolts(e){for(let t of this.bolts)if(t.on){if(t.t+=e,t.kind===`homing`&&t.t<1.1){let n=null,r=60;for(let e of this.moths)if(e.on&&e.y<this.H&&(e.type!==`mirror`||e.open>.5||e.side)){let i=e.x-t.x,a=e.y-t.y,o=i*i+a*a;o<r&&a>-1&&(r=o,n=e)}for(let e of this.bosses)for(let i of e.parts)if(i.on&&!i.shield){let e=i.x-t.x,a=i.y-t.y,o=e*e+a*a;o<r*1.4&&a>-1&&(r=o,n=i)}if(n){let r=(ye(n.x-t.x,n.y-t.y)-t.a+pe*5)%be-pe;t.a+=xe(r,-e*5.2,e*5.2);let i=ve(t.vx,t.vy);t.vx=F(t.a)*i,t.vy=fe(t.a)*i}}if(t.x+=t.vx*e,t.y+=t.vy*e,t.y>this.H+.6||me(t.x)>this.hw+1.5||t.y<0){t.on=!1;continue}if(this.bigLens&&!t.prism&&t.t>.05){let e=this.bigLens;if(ve(t.x-e.x,t.y-e.y)<e.r){t.prism=!0;for(let n=0;n<3;n++){let r=t.a+(n-1)*.3+F(e.a)*.22;if(n===1){let e=ve(t.vx,t.vy);t.a=r,t.vx=F(r)*e,t.vy=fe(r)*e,t.hue=2}else this.bolt(t.x,t.y,r,t.kind,t.dmg*.75,t.r/this.k,t.pl,{prism:!0,hue:n?3:1,sun:t.sun})}this.e(`prism`,{x:t.x,y:t.y})}}let n=!1;if(this.lamp&&this.lamp.hp>0&&ve(t.x-this.lamp.x,t.y-this.lamp.y)<.55*this.k&&(this.lamp.hp--,this.lamp.flash=1,n=!0,this.e(this.lamp.hp?`bell`:`secret`,{x:this.lamp.x,y:this.lamp.y}),this.lamp.hp||(this.stat.secret[this.zone]=!0,this.addScore(5e3,this.lamp.x,this.lamp.y),this.addPick(`pane`,this.lamp.x/this.hw*.8,null,0,this.lamp.y),this.say(`secret`,!1))),!n){for(let e of this.haz)if(e.on&&e.hp>0&&(e.kind===`block`||e.kind===`icicle`)&&ve(t.x-e.x,t.y-e.y)<e.r+t.r){e.hp-=t.dmg,e.flash=1,n=!0,this.e(`hit`,{x:t.x,y:t.y,type:`rime`}),e.hp<=0&&this.breakHaz(e);break}}if(!n){for(let e of this.moths)if(e.on&&e!==t.hit){let r=e.size*(e.side?.25:.34)*e.scale+t.r,i=e.x+e.side*e.size*.2;if(me(t.y-e.y)<r&&me(t.x-i)<r&&this.hitMoth(e,t)){t.pierce>0&&!(e.on&&e.open<.5)?(t.pierce--,t.hit=e):n=!0;break}}}if(!n){for(let e of this.bosses)if(e.collide(t)){(n=!(t.pierce>0&&e.id===`larva`))||t.pierce--;break}}n&&(t.on=!1)}}breakHaz(e){if(e.on=!1,this.e(e.kind===`block`?`blockbreak`:`icebreak`,{x:e.x,y:e.y}),e.kind===`block`){let t=3.4*this.k;for(let n of this.moths)n.on&&ve(n.x-e.x,n.y-e.y)<t&&(a[n.type].splits&&!n.side&&!n.angry&&n.type!==`prism`&&this.stat.iceKills++,this.kill(n,null,`ice`));for(let n of this.bosses)n.blast(e.x,e.y,t,10);for(let n of this.shots)n.on&&ve(n.x-e.x,n.y-e.y)<t&&this.puff(n)}}updateShots(e){let t=this.railY+.95*I.cartScale*this.k;for(let n of this.shots)if(n.on){if(n.t+=e,n.g&&(n.vy-=n.g*e),n.wave){n.bx+=n.vx*e,n.by+=n.vy*e;let t=F(n.t*3.4)*n.wave;n.x=n.bx+t,n.y=n.by}else n.x+=n.vx*e,n.y+=n.vy*e;if(n.turn){let t=fe(n.turn*e),r=F(n.turn*e),i=n.vx*t+n.vy*r;n.vy=-n.vx*r+n.vy*t,n.vx=i}if(n.a=ye(n.vx,n.vy),n.t>n.life||n.y<.2||me(n.x)>this.hw+2.5||n.y>this.H+2.5){n.on=!1,n.y<this.railY&&n.kind===L.icicle&&this.e(`tink`,{x:n.x,y:n.y});continue}if(n.y<t+1.2)for(let e of this.players)if(e.inv<=0&&ve(n.x-e.x,n.y-t)<n.r*.72+I.hitR*this.k){n.on=!1,this.hurt(e);break}else!n.near&&e.inv<=0&&ve(n.x-e.x,n.y-t)<.62*this.k&&(n.near=1,this.addScore(20,n.x,n.y,!1),this.e(`graze`,{x:n.x,y:n.y}))}}updatePicks(e){for(let t of this.picks)if(t.on){t.t+=e;let n=this.railY+1*I.cartScale*this.k;if(t.y>n?(t.y-=I.pickFall*e*(t.kind===`beacon`?1.6:1),t.x+=F(t.t*1.7)*.5*e):(t.y=n,t.rest+=e),t.cyc&&(t.lens=Se[1+_e(this.beat/4%3)]),this.o.charm===`magnet`&&t.kind!==`beacon`){let n=this.players[0];t.x+=xe(n.x-t.x,-1,1)*1.6*e}if(t.x=xe(t.x,-this.hw+1,this.hw-1),t.rest>(t.kind===`beacon`?22:5)){t.on=!1,this.e(`fade`,{x:t.x,y:t.y}),t.kind===`beacon`&&(this.meter=I.beaconNeed*.6);continue}for(let e of this.players)if(me(e.x-t.x)<.85*this.k&&t.y<this.railY+2.3*this.k){if(t.on=!1,this.take(t,e),t.pair)for(let e of this.picks)e.on&&e.pair&&(e.on=!1,this.e(`fade`,{x:e.x,y:e.y}));break}}}take(e,t){this.addScore(500,e.x,e.y,!1),e.kind===`lens`&&(this.stat.lenses++,t.lens===e.lens?t.lvl=he(4,t.lvl+1):(t.lens=e.lens,t.lvl<2&&(t.lvl=he(2,t.lvl+1))),t.lvl===4&&(this.stat.max[t.lens]=!0),this.e(`lens`,{x:e.x,y:e.y,lens:t.lens,lvl:t.lvl,p:t.id})),e.kind===`pane`&&(this.panes<this.panesMax+2&&this.panes++,this.e(`pane`,{x:e.x,y:e.y,panes:this.panes})),e.kind===`beacon`&&(this.meter=0,this.beam={t:0,x:t.x},this.stat.beams++,this.e(`beam`,{}),this.freeze=.08)}updateBeam(e){let t=this.beam;if(!t)return;t.t+=e;let n=I.beaconTime;if(t.t>n)this.beam=null;else{t.x=F(-pe/2+t.t/n*pe*2.5)*this.hw*.9,t.w=1.9*this.k*he(1,t.t*4)*he(1,(n-t.t)*3);for(let e of this.shots)e.on&&t.t>.15&&this.puff(e);for(let e of this.moths)e.on&&me(e.x-t.x)<t.w&&e.y<this.H&&this.kill(e,null,`beam`);for(let e of this.haz)e.on&&(e.kind===`icicle`||e.kind===`bolt`)&&me(e.x-t.x)<t.w&&(e.kind===`icicle`?this.breakHaz(e):e.on=!1);for(let n of this.bosses)n.burn(t.x,t.w,26*e)}}updateHaz(e){let t=this.railY+.95*I.cartScale*this.k;for(let n of this.haz)if(n.on){if(n.t+=e,n.flash=ge(0,n.flash-e*6),n.kind===`block`&&(n.leave?(n.y+=e*4,n.y>this.H+3&&(n.on=!1)):(n.y+=(n.ty-n.y)*he(1,e*1.5),n.rot=F(n.t*1.1)*.1,n.x+=fe(n.t*1.1)*.1*e*3,n.t>45&&(n.leave=1))),n.kind===`icicle`){if(n.st===0)n.x+=F(n.t*60)*.006,n.t>.95*this.d.warn&&(n.st=1,n.vy=0,this.e(`icefall`,{x:n.x}));else if(n.vy-=15*e,n.y+=n.vy*e,n.y<this.railY+.5){n.on=!1,this.e(`icebreak`,{x:n.x,y:this.railY+.3});for(let e of[-1,1])this.shoot(n.x,this.railY+.7,e*1.25,3.4,L.icicle,{g:8,life:1.4})}for(let e of this.players)e.inv<=0&&me(n.x-e.x)<n.r*.55+I.hitR&&n.y<t+1.3&&n.y>t-1&&(this.hurt(e),n.on=!1,this.e(`icebreak`,{x:n.x,y:n.y}))}if(n.kind===`column`||n.kind===`bolt`){let e=n.warn*this.d.warn;if(n.st===0&&n.t>e&&(n.st=1,n.t=0,this.e(n.kind===`bolt`?`thunder`:`column`,{x:n.x})),n.st===1){if(n.t<n.hold-.08)for(let e of this.players)e.inv<=0&&me(e.x-n.x)<n.w*.5+I.hitR*.5&&this.hurt(e);n.t>n.hold&&(n.on=!1)}}if(n.kind===`swing`){if(n.ang=n.amp*F(n.t*n.rate+n.ph),n.x=n.ox+F(n.ang)*n.len,n.y=n.oy-fe(n.ang)*n.len,n.warnK=n.t<1.3?n.t/1.3:1,n.t>1.3)for(let e of this.players)e.inv<=0&&ve(n.x-e.x,n.y-t)<n.r+I.hitR&&this.hurt(e);n.t>n.life&&(n.on=!1)}}}updateZone(e){let t=this.zone,n=this.time;this.beams=[],this.walls=[this.walls[0]||0,this.walls[1]||0],this.bigLens=null,this.sway=0;let r=this.phase===`wave`||this.phase===`boss`||this.phase===`warn`||this.phase===`rest`;if(t===`chapel`)for(let[e,t,r]of[[-.55,.055,0],[.02,.07,2.1],[.58,.045,4.4]])this.beams.push({x:this.px(e+.22*F(n*t*2+r)),w:.85*this.k});let i=0,a=0;if(t===`icearch`&&r){let e=this.W*.24,t=this.beat/32;if(i=e*S(.5+.75*F(t*be))*S(this.phaseT/3+ +(this.waveI>0)),a=e*S(.5+.75*F(t*be+2.2))*S(this.phaseT/3+ +(this.waveI>0)),this.waveI<0&&(i=a=0),_e(this.beat)!==_e(this.stepBeat)&&_e(this.beat)%ge(3,8-this.loop-(this.d.habits?2:0))===0&&this.phase===`wave`&&this.r()<.85){let e=xe(this.players[0].x+(this.r()-.5)*7,-this.hw+1,this.hw-1);this.addHaz(`icicle`,e,this.H-.15,{hp:2,r:.42*this.k}),this.e(`icewarn`,{x:e})}}if(this.walls[0]+=xe(i-this.walls[0],-e*1.1,e*1.1),this.walls[1]+=xe(a-this.walls[1],-e*1.1,e*1.1),t===`blacksea`&&(this.sway=F(n*.8)*.6+F(n*1.31)*.4),t===`lantern`&&(this.lensAng+=e*.55,this.bigLens={x:this.px(F(n*.21)*.5),y:this.py(.36),r:1.25*this.k,a:this.lensAng}),(this.zoneI>=3||this.loop>0||this.o.mode===`rush`)&&this.meter>=I.beaconNeed&&!this.beam&&!this.picks.some(e=>e.on&&e.kind===`beacon`)&&r){let e=this.addPick(`beacon`,this.players[0].x>0?-.55:.55,null,0);this.meter=I.beaconNeed-.01,e&&(this.e(`beaconReady`,{x:e.x}),this.say(`beacon`))}this.lamp&&(this.lamp.flash=ge(0,this.lamp.flash-e*5),this.lamp.t+=e)}step(e){if(this.freeze>0){this.freeze-=e;return}this.slowmo>0&&(this.slowmo-=e,e*=.35),this.stepBeat=this.beat,this.time+=e,this.beat+=e*this.bpm/60*(1+xe(this.pull,-.06,.06)),this.phaseT+=e;let t=this.beat-this.phaseB;this.phase!==`over`&&(this.updateZone(e),this.o.mode===`rush`&&(this.rushT+=e),this.sinceDrop+=e);for(let t of this.players)this.updatePlayer(t,e);if(this.phase===`over`){this.updateShots(e);return}if(this.phase===`intro`&&t>5)this.o.mode===`rush`?(this.miniDone=!0,this.warnBoss(s[this.zone],!0)):(this.waveI=-1,this.restDone=this.miniDone=!1,this.o.fromRest&&(this.o.fromRest=!1,this.waveI=4),this.nextWave());else if(this.phase===`rest`&&t>14&&!this.picks.some(e=>e.on&&e.pair))this.nextWave();else if(this.phase===`warn`&&this.phaseT>3.2){this.setPhase(`boss`);let e=function(e,t){return{foreman:()=>new ne(t),vesper1:()=>new re(t,0),vesper2:()=>new re(t,1),oldrime:()=>new ie(t),sisters:()=>new ae(t),saltwing:()=>new oe(t),choir:()=>new se(t),larva:()=>new ce(t),emperor:()=>new le(t),rosace:()=>new ue(t)}[e]()}(this.pending,this);this.bosses=[e],this.boss=e,this.e(`boss`,{id:this.pending,mini:this.mini})}else this.phase===`wave`?this.runWave(t):this.phase===`gap`?this.gapStep():this.phase===`bossdown`&&this.phaseT>(this.mini?3:6)&&this.afterBoss();if(this.phase===`boss`){for(let t of this.bosses)t.step(e);this.sinceDrop>42*this.d.supply&&!this.picks.some(e=>e.on)&&this.supply(!1),this.bosses.some(e=>!e.dead)||this.bossDown()}this.o.mode===`attack`&&(this.attackT-=e,this.attackT<=0&&(this.won=!0,this.setPhase(`over`),this.over=!0,this.e(`attackEnd`,{})));for(let t of this.moths)t.on&&this.updateMoth(t,e);this.updateHaz(e),this.updateBolts(e),this.updateShots(e),this.updatePicks(e),this.updateBeam(e),(this.phase===`wave`||this.phase===`boss`)&&(this.chainT-=e,this.chainT<=0&&this.chain&&(this.mult>1&&this.e(`chainBreak`,{k:this.mult}),this.chain=0,this.mult=1));let n=0;for(let e of this.shots)e.on&&n++;this.live=n,this.dim+=(he(1,n/90)-this.dim)*he(1,e*1.5)}runWave(e){for(;this.queue.length&&this.beat>=this.queue[0].b;)this.enter(this.queue.shift());let t=this.moths.filter(e=>e.on);if(this.dropDue&&this.beat>this.dropDue&&(this.dropDue=0,this.supply(!1)),this.beat>this.diveAt){let e=t.filter(e=>(e.st===`form`||e.st===`half`&&!e.fusing&&e.age>1)&&e.type!==`gleaner`),n=this.def.dive,r=n[1]+ +!!this.d.habits;for(;r-->0&&e.length;){let t=e.splice(_e(this.r()*e.length),1)[0],r=t.type===`cinder`||t.type===`lancet`?`plunge`:t.st===`half`?`scissor`:n[2];t.st===`half`&&(t.back=`half`,t.alone=t.alone||0),this.dive(t,r),t.link&&t.link.on&&(this.dive(t.link,`wire`),t.style=`wire`)}this.diveAt=this.beat+n[0]*this.d.dive*(t.length<4?.6:1)/(1+this.loop*.1)}let n=this.o.mode===`attack`?26:44;if(!this.queue.length&&e>6&&t.length&&t.length<=2&&e<n&&this.waveI!==4&&this.waveI!==7)this.phaseB=this.beat,this.setPhase(`gap`);else if(!this.queue.length&&(t.length===0||e>n)){if(t.length)for(let e of t)e.st=`leave`;else e<n&&(this.addScore(1e3+200*this.waveI,0,this.H*.6,!1),this.e(`waveClear`,{}));this.phaseB=this.beat,this.queue=[],this.gap=this.gap||0,(!t.length||e>n)&&this.setPhase(`gap`)}}bossDown(){let e=this.pending;this.stat.boss[e]=(this.stat.boss[e]||0)+1,this.o.players>1&&!this.mini&&this.stat.coopBoss++;for(let e of this.shots)e.on&&this.puff(e);for(let e of this.moths)e.on&&this.kill(e,null,`end`);for(let e of this.haz)e.on=!1;this.addScore(this.mini?6e3:2e4,0,this.H*.6,!1),this.setPhase(`bossdown`),this.mini?this.say(this.zone+`_miniend`,!1):(this.say(this.zone+`_end`,!1),this.zoneHits===0&&(this.stat.perfectZones++,this.addScore(15e3,0,this.H*.5,!1),this.e(`perfect`,{})),this.zoneFused===0&&this.stat.noFuse++),this.e(`bossDown`,{id:e,mini:this.mini})}afterBoss(){this.bosses=[],this.boss=null;let e=this.o.mode===`rush`;if(this.mini){if(e){this.warnBoss(c[this.zone],!1);return}this.addPick(`pane`,this.r()*.8-.4,null,0),this.setPhase(`gap`)}else{if(this.panes<this.panesMax&&(this.panes++,this.e(`pane`,{x:0,y:this.railY,panes:this.panes,gift:!0})),this.zoneI===4){if(e||this.o.mode===`story`){this.won=!0,this.over=!0,this.setPhase(`over`),this.e(`win`,{rush:e});return}this.zoneI=0,this.loop++}else this.zoneI++;this.restDone=this.miniDone=!1,this.startZone()}}gapStep(){this.phase===`gap`&&this.beat-this.phaseB>2.5&&this.nextWave()}};function we(e,t,n=1,r={}){let i=e.railY+.93*e.k,a=e.hw-.8,o=t.x,s=-1e9;if(r.t=(r.t||0)-1,r.t>0)return r.last;r.t=Math.round(6/n)+1;let c=null,l=1e9;for(let r of e.moths)if(r.on&&r.y<e.H&&!(r.open<.5&&!r.side&&(r.type===`mirror`||r.type===`shutter`))){let e=Math.abs(r.x-t.x)+(r.side?-2:0)+(r.st===`dive`?2:0);e<l&&(l=e,c=r.x+(r.lvx||0)*.25*n)}for(let n of e.bosses)for(let e of n.parts)if(e.on&&!e.shield&&!e.ghost){let n=Math.abs(e.x-t.x)*.8+(e.mult<.5?6:0);n<l&&(l=n,c=e.x)}let u=null;for(let t of e.picks)t.on&&t.y<e.H*.6&&(u=t.x);for(let r=0;r<25;r++){let l=-a+2*a*r/24,d=-Math.abs(l-t.x)*.25;c!==null&&(d-=+Math.abs(l-c)),u!==null&&(d-=Math.abs(l-u)*1.6),(l<-a+e.walls[0]||l>a-e.walls[1])&&(d-=50);let f=Math.abs(l-t.x)/9;for(let r of e.shots)if(r.on&&r.vy<0){let e=(i-r.y)/r.vy;if(e>-.05&&e<1.3){let i=r.x+r.vx*e,a=Math.abs(i-l);a<.75&&(d-=(22-e*11)*(1-a/.75)*n),e<f+.25&&(i-t.x)*(i-l)<0&&(d-=7*n)}}for(let t of e.moths)if(t.on&&t.st===`dive`){let r=Math.abs(t.x-l);t.y<e.railY+5&&r<1.5&&(d-=(1.5-r)*16*n)}for(let t of e.haz)if(t.on&&(t.kind===`icicle`&&Math.abs(t.x-l)<1.1&&(d-=24*n),(t.kind===`column`||t.kind===`bolt`)&&Math.abs(t.x-l)<t.w*.5+.5&&(d-=40*n),t.kind===`swing`)){let e=Math.abs(t.x-l);e<2&&(d-=(2-e)*14*n)}d>s&&(s=d,o=l)}let d=o-t.x,f={x:Math.abs(d)<.1?0:Math.max(-1,Math.min(1,d*3)),slow:!1,fire:!0,tx:null};return r.last=f,f}var R=`attached`,Te=1e3,Ee=1001,z=1002,B=1003,et=1004,tt=1005,nt=1006,rt=1007,it=1008,at=1009,ot=1010,st=1011,ct=1012,lt=1013,ut=1014,dt=1015,ft=1016,pt=1017,mt=1018,ht=1020,gt=35902,_t=35899,vt=1021,yt=1022,bt=1023,xt=1026,St=1027,Ct=1028,wt=1029,Tt=1030,Et=1031,en=1033,tn=33776,nn=33777,rn=33778,an=33779,on=35840,sn=35841,cn=35842,ln=35843,un=36196,dn=37492,fn=37496,pn=37488,mn=37489,hn=37490,gn=37491,_n=37808,vn=37809,yn=37810,bn=37811,xn=37812,Sn=37813,Cn=37814,wn=37815,Tn=37816,En=37817,er=37818,tr=37819,nr=37820,rr=37821,ir=36492,ar=36494,or=36495,sr=36283,cr=36284,lr=36285,ur=36286,dr=2300,fr=2301,pr=2302,mr=2303,hr=2400,gr=2401,_r=2402,vr=2500,yr=3200,br=`srgb`,xr=`srgb-linear`,Sr=`linear`,Cr=`srgb`,wr=7680,Tr=35044,Er=35048,ei=2e3;function ti(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ni={};function ri(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ii(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=ii(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=ii(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ai(...e){let t=e.join(` `);t in ni||(ni[t]=!0,V(...e))}var oi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ci=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),li=1234567,ui=Math.PI/180,di=180/Math.PI;function fi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ci[e&255]+ci[e>>8&255]+ci[e>>16&255]+ci[e>>24&255]+`-`+ci[t&255]+ci[t>>8&255]+`-`+ci[t>>16&15|64]+ci[t>>24&255]+`-`+ci[n&63|128]+ci[n>>8&255]+`-`+ci[n>>16&255]+ci[n>>24&255]+ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function pi(e,t){return(e%t+t)%t}function mi(e,t,n){return(1-n)*e+n*t}function hi(e){return 2**Math.floor(Math.log2(e))}function gi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _i(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yi={DEG2RAD:ui,RAD2DEG:di,generateUUID:fi,clamp:U,euclideanModulo:pi,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mi,damp:function(e,t,n,r){return mi(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pi(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(li=e);let t=li+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ui},radToDeg:function(e){return e*di},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hi,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vi,denormalize:_i},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Si.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Si.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xi.copy(this).projectOnVector(e),this.sub(xi)}reflect(e){return this.sub(xi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xi=new G,Si=new bi,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ai(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ci.makeScale(e,t)),this}rotate(e){return ai(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ci.makeRotation(-e)),this}translate(e,t){return ai(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ci.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ci=new K,wi=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ti=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ei=function(){let e={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ea(e.r),e.g=ea(e.g),e.b=ea(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ta(e.r),e.g=ta(e.g),e.b=ta(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Sr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xr]:{primaries:t,whitePoint:r,transfer:Sr,toXYZ:wi,fromXYZ:Ti,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:br},outputColorSpaceConfig:{drawingBufferColorSpace:br}},[br]:{primaries:t,whitePoint:r,transfer:Cr,toXYZ:wi,fromXYZ:Ti,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:br}}}),e}();function ea(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ta(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var na,ra=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{na===void 0&&(na=ti(`canvas`)),na.width=e.width,na.height=e.height;let t=na.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=na}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ti(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ea(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ea(t[e]/255)*255):t[e]=ea(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ia=0,aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(oa(r[t].image)):e.push(oa(r[t]))}else e=oa(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function oa(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ra.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var sa=0,ca=new G,la=class e extends si{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ee,i=Ee,a=nt,o=it,s=bt,c=at,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=fi(),this.name=``,this.source=new aa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Te:e.x-=Math.floor(e.x);break;case Ee:e.x=e.x<0?0:1;break;case z:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Te:e.y-=Math.floor(e.y);break;case Ee:e.y=e.y<0?0:1;break;case z:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};la.DEFAULT_IMAGE=null,la.DEFAULT_MAPPING=300,la.DEFAULT_ANISOTROPY=1;var ua=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ua(0,0,e,t),this.scissorTest=!1,this.viewport=new ua(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new la({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fa=class extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends la{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=B,this.minFilter=B,this.wrapR=Ee,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},n=class extends la{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=B,this.minFilter=B,this.wrapR=Ee,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),i=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_a,e,va)}lookAt(e,t,n){let r=this.elements;return xa.subVectors(e,t),xa.lengthSq()===0&&(xa.z=1),xa.normalize(),ya.crossVectors(n,xa),ya.lengthSq()===0&&(Math.abs(n.z)===1?xa.x+=1e-4:xa.z+=1e-4,xa.normalize(),ya.crossVectors(n,xa)),ya.normalize(),ba.crossVectors(xa,ya),r[0]=ya.x,r[4]=ba.x,r[8]=xa.x,r[1]=ya.y,r[5]=ba.y,r[9]=xa.y,r[2]=ya.z,r[6]=ba.z,r[10]=xa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ha.set(r[0],r[1],r[2]).length(),o=ha.set(r[4],r[5],r[6]).length(),s=ha.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ga.copy(this);let c=1/a,l=1/o,u=1/s;return ga.elements[0]*=c,ga.elements[1]*=c,ga.elements[2]*=c,ga.elements[4]*=l,ga.elements[5]*=l,ga.elements[6]*=l,ga.elements[8]*=u,ga.elements[9]*=u,ga.elements[10]*=u,t.setFromRotationMatrix(ga),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ei,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ei,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ha=new G,ga=new q,_a=new G(0,0,0),va=new G(1,1,1),ya=new G,ba=new G,xa=new G,Sa=new q,Ca=new bi,wa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wa.DEFAULT_ORDER=`XYZ`;var Ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ea=0,eo=new G,to=new bi,no=new q,ro=new G,io=new G,ao=new G,oo=new bi,so=new G(1,0,0),co=new G(0,1,0),lo=new G(0,0,1),uo={type:`added`},fo={type:`removed`},po={type:`childadded`,child:null},mo={type:`childremoved`,child:null},ho=!0,go=!0,_o=class e extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=fi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new wa,r=new bi,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=ho,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(so,e)}rotateY(e){return this.rotateOnAxis(co,e)}rotateZ(e){return this.rotateOnAxis(lo,e)}translateOnAxis(e,t){return eo.copy(e).applyQuaternion(this.quaternion),this.position.add(eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(so,e)}translateY(e){return this.translateOnAxis(co,e)}translateZ(e){return this.translateOnAxis(lo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(no.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?no.lookAt(io,ro,this.up):no.lookAt(ro,io,this.up),this.quaternion.setFromRotationMatrix(no),r&&(no.extractRotation(r.matrixWorld),to.setFromRotationMatrix(no),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uo),po.child=e,this.dispatchEvent(po),po.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fo),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),no.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),no.multiply(e.parent.matrixWorld)),e.applyMatrix4(no),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uo),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,ao),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,oo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ho}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ho=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),go=e}};_o.DEFAULT_UP=new G(0,1,0);var vo=class extends _o{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yo={type:`move`},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},So={h:0,s:0,l:0},Co={h:0,s:0,l:0};function wo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=br){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ei.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ei.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ei.workingColorSpace){if(e=pi(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wo(i,r,e+1/3),this.g=wo(i,r,e),this.b=wo(i,r,e-1/3)}return Ei.colorSpaceToWorking(this,r),this}setStyle(e,t=br){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=br){let n=xo[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=br){return Ei.workingToColorSpace(To.copy(this),e),Math.round(U(To.r*255,0,255))*65536+Math.round(U(To.g*255,0,255))*256+Math.round(U(To.b*255,0,255))}getHexString(e=br){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ei.workingColorSpace){Ei.workingToColorSpace(To.copy(this),t);let n=To.r,r=To.g,i=To.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ei.workingColorSpace){return Ei.workingToColorSpace(To.copy(this),t),e.r=To.r,e.g=To.g,e.b=To.b,e}getStyle(e=br){Ei.workingToColorSpace(To.copy(this),e);let t=To.r,n=To.g,r=To.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(So),this.setHSL(So.h+e,So.s+t,So.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(So),e.getHSL(Co),So.s===0&&(So.h=Co.h),Co.s===0&&(Co.h=So.h);let n=mi(So.h,Co.h,t),r=mi(So.s,Co.s,t),i=mi(So.l,Co.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},To=new J;J.NAMES=xo;var Eo=class extends _o{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wa,this.environmentIntensity=1,this.environmentRotation=new wa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new G,ts=new G,ns=new G,rs=new G,is=new G,as=new G,os=new G,ss=new G,cs=new G,ls=new G,us=new ua,ds=new ua,fs=new ua,ps=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),es.subVectors(e,t),r.cross(es);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){es.subVectors(r,t),ts.subVectors(n,t),ns.subVectors(e,t);let a=es.dot(es),o=es.dot(ts),s=es.dot(ns),c=ts.dot(ts),l=ts.dot(ns),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rs)!==null&&rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rs.x),s.addScaledVector(a,rs.y),s.addScaledVector(o,rs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return us.setScalar(0),ds.setScalar(0),fs.setScalar(0),us.fromBufferAttribute(e,t),ds.fromBufferAttribute(e,n),fs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(us,i.x),a.addScaledVector(ds,i.y),a.addScaledVector(fs,i.z),a}static isFrontFacing(e,t,n,r){return es.subVectors(n,t),ts.subVectors(e,t),es.cross(ts).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),es.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;is.subVectors(r,n),as.subVectors(i,n),ss.subVectors(e,n);let s=is.dot(ss),c=as.dot(ss);if(s<=0&&c<=0)return t.copy(n);cs.subVectors(e,r);let l=is.dot(cs),u=as.dot(cs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(is,a);ls.subVectors(e,i);let f=is.dot(ls),p=as.dot(ls);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return os.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(os,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(is,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gs):gs.fromBufferAttribute(r,t),gs.applyMatrix4(e.matrixWorld),this.expandByPoint(gs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gs),gs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),Ts.subVectors(this.max,ws),vs.subVectors(e.a,ws),ys.subVectors(e.b,ws),bs.subVectors(e.c,ws),!nc(tc,vs,ys,bs,Ts)))return!1;xs.subVectors(ys,vs),Ss.subVectors(bs,ys),Cs.subVectors(vs,bs);let t=[0,-xs.z,xs.y,0,-Ss.z,Ss.y,0,-Cs.z,Cs.y,xs.z,0,-xs.x,Ss.z,0,-Ss.x,Cs.z,0,-Cs.x,-xs.y,xs.x,0,-Ss.y,Ss.x,0,-Cs.y,Cs.x,0];return nc(t,vs,ys,bs,Ts)?(Es.crossVectors(xs,Ss),t=[Es.x,Es.y,Es.z],nc(t,vs,ys,bs,Ts)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new G,new G,new G,new G,new G,new G,new G,new G],gs=new G,_s=new ms,vs=new G,ys=new G,bs=new G,xs=new G,Ss=new G,Cs=new G,ws=new G,Ts=new G,Es=new G,ec=new G,tc=[1,0,0,0,1,0,0,0,1];function nc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ec.fromArray(e,a);let o=i.x*Math.abs(ec.x)+i.y*Math.abs(ec.y)+i.z*Math.abs(ec.z),s=t.dot(ec),c=n.dot(ec),l=r.dot(ec);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rc=new G,ic=new W,ac=0,oc=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ac++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tr,this.updateRanges=[],this.gpuType=dt,this.version=0,this._normalizationScale=e===void 0?void 0:gi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix4(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyNormalMatrix(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.transformDirection(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_i(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vi(e,this.array):Math.round(e*t)}},sc=class extends oc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends oc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lc=class extends oc{constructor(e,t,n){super(new Float32Array(e),t,n)}},uc=new ms,dc=new G,fc=new G,pc=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dc.subVectors(e,this.center);let t=dc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dc.copy(e.center).add(fc)),this.expandByPoint(dc.copy(e.center).sub(fc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mc=0,hc=new q,gc=new _o,_c=new G,vc=new ms,yc=new ms,bc=new G,xc=new G,Sc=new G,Cc=class e extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=fi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cc:sc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hc.makeRotationFromQuaternion(e),this.applyMatrix4(hc),this}rotateX(e){return hc.makeRotationX(e),this.applyMatrix4(hc),this}rotateY(e){return hc.makeRotationY(e),this.applyMatrix4(hc),this}rotateZ(e){return hc.makeRotationZ(e),this.applyMatrix4(hc),this}translate(e,t,n){return hc.makeTranslation(e,t,n),this.applyMatrix4(hc),this}scale(e,t,n){return hc.makeScale(e,t,n),this.applyMatrix4(hc),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_c).negate(),this.translate(_c.x,_c.y,_c.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,vc.min),Sc.addVectors(this.boundingBox.max,vc.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(Sc)):(this.boundingBox.expandByPoint(vc.min),this.boundingBox.expandByPoint(vc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(vc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(vc.min,yc.min),Sc.addVectors(vc.max,yc.max),vc.expandByPoint(xc),vc.expandByPoint(Sc)):(vc.expandByPoint(yc.min),vc.expandByPoint(yc.max))}vc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bc.fromBufferAttribute(a,t),o&&(_c.fromBufferAttribute(e,t),bc.add(_c)),r=Math.max(r,n.distanceToSquared(bc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bc.fromBufferAttribute(e,t),bc.normalize(),e.setXYZ(t,bc.x,bc.y,bc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oc(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tr,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ec=new G,el=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gi(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix4(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyNormalMatrix(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.transformDirection(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ri(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new oc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ri(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_i(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vi(e,this.data.array):Math.round(e*t)}},tl=new G,nl=new G,rl=new K,il=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tl.subVectors(n,t).cross(nl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(tl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rl.getNormalMatrix(e),r=this.coplanarPoint(tl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},al=0,ol=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=fi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new il().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},sl=new G,cl=new G,ll=new G,ul=new G,r=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sl.copy(this.origin).addScaledVector(this.direction,t),sl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cl.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(cl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ll),o=ul.dot(this.direction),s=-ul.dot(ll),c=ul.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cl).addScaledVector(ll,d),f}intersectSphere(e,t){if(e.radius<0)return null;sl.subVectors(e.center,this.origin);let n=sl.dot(this.direction),r=sl.dot(sl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,re=E-P*D,ie=O-N*A,ae=k-P*A,oe=j-N*M,se=ee-P*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let F=te*(ce*D+le*A+ue*M);return(de>0?F<0:F>0)?null:this.at(F/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fl=class extends ol{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pl=new q,ml=new r,hl=new pc,gl=new G,_l=new G,vl=new G,yl=new G,bl=new G,xl=new G,Sl=new G,Cl=new W,wl=new W,Tl=new W,El=new ua,eu=new ua,tu=new G,nu=new G,ru=class extends _o{constructor(e=new Cc,t=new fl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){eu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(El.fromBufferAttribute(a[e],t),o?eu.addScaledVector(El,r):eu.addScaledVector(El.sub(n),r))}n.add(eu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(i),ml.copy(e.ray).recast(e.near),hl.containsPoint(ml.origin)===!1&&(ml.intersectSphere(hl,gl)===null||ml.origin.distanceToSquared(gl)>(e.far-e.near)**2)||(pl.copy(i).invert(),ml.copy(e.ray).applyMatrix4(pl),(n.boundingBox===null||ml.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ml)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=iu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=iu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=iu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=iu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function iu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_l),e.getVertexAttribute(`position`,c,vl),e.getVertexAttribute(`position`,l,yl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nu.copy(s),nu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nu);return c<n.near||c>n.far?null:{distance:c,point:nu.clone(),object:e}}(e,t,n,r,_l,vl,yl,tu);if(u){let t=new G;ps.getBarycoord(tu,_l,vl,yl,t),i&&(e.getVertexAttribute(`uv`,s,Cl),e.getVertexAttribute(`uv`,c,wl),e.getVertexAttribute(`uv`,l,Tl),u.uv=new W().addScaledVector(Cl,t.x).addScaledVector(wl,t.y).addScaledVector(Tl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cl),e.getVertexAttribute(`uv1`,c,wl),e.getVertexAttribute(`uv1`,l,Tl),u.uv1=new W().addScaledVector(Cl,t.x).addScaledVector(wl,t.y).addScaledVector(Tl,t.z)),o&&(e.getVertexAttribute(`normal`,s,bl),e.getVertexAttribute(`normal`,c,xl),e.getVertexAttribute(`normal`,l,Sl),u.normal=new G().addScaledVector(bl,t.x).addScaledVector(xl,t.y).addScaledVector(Sl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ps.getNormal(_l,vl,yl,n.normal),u.face=n,u.barycoord=t}return u}var au=new ua,ou=new ua,su=new ua,cu=new ua,lu=new ua,uu=new G,du=new pc,fu=new q,pu=new r,mu=class extends ru{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=R,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ms),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,uu),this.boundingBox.expandByPoint(uu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,uu),this.boundingSphere.expandByPoint(uu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),du.copy(this.boundingSphere),du.applyMatrix4(r),e.ray.intersectsSphere(du)!==!1&&(fu.copy(r).invert(),pu.copy(e.ray).applyMatrix4(fu),this.boundingBox===null||pu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,pu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(lu.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,lu),n.x=lu.x,n.y=lu.y,n.z=lu.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ua,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ou.fromBufferAttribute(r.attributes.skinIndex,e),su.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(au.copy(t),t.set(0,0,0,0)):(au.set(t.x,t.y,t.z,1),t.set(0,0,0)),au.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=su.getComponent(e);if(r!==0){let i=ou.getComponent(e);cu.copy(au).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(cu,r)}}return t.isVector4&&(t.w=au.w),t.applyMatrix4(this.bindMatrixInverse)}},hu=class extends _o{constructor(){super(),this.isBone=!0,this.type=`Bone`}},gu=class extends la{constructor(e=null,t=1,n=1,r,i,a,o,s,c=B,l=B,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_u=new q,vu=new q,yu=class e{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:vu;_u.multiplyMatrices(i,t[r]),_u.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gu(t,e,e,bt,dt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new hu),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},bu=class extends oc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xu=new q,Su=new q,Cu=[],wu=new ms,Tu=new q,Eu=new ru,ed=new pc,td=class extends ru{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xu),wu.copy(e.boundingBox).applyMatrix4(xu),this.boundingBox.union(wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xu),ed.copy(e.boundingSphere).applyMatrix4(xu),this.boundingSphere.union(ed)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Eu.geometry=this.geometry,Eu.material=this.material,Eu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ed.copy(this.boundingSphere),ed.applyMatrix4(n),e.ray.intersectsSphere(ed)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xu),Su.multiplyMatrices(n,xu),Eu.matrixWorld=Su,Eu.raycast(e,Cu);for(let e=0,n=Cu.length;e<n;e++){let n=Cu[e];n.instanceId=i,n.object=this,t.push(n)}Cu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gu(new Float32Array(r*this.count),r,this.count,Ct,dt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nd=new pc,rd=new W(.5,.5),id=new G,ad=class{constructor(e=new il,t=new il,n=new il,r=new il,i=new il,a=new il){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nd)}intersectsSprite(e){return nd.center.set(0,0,0),nd.radius=.7071067811865476+rd.distanceTo(e.center),nd.applyMatrix4(e.matrixWorld),this.intersectsSphere(nd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(id.x=r.normal.x>0?e.max.x:e.min.x,id.y=r.normal.y>0?e.max.y:e.min.y,id.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(id)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new q,sd=class e{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ad),n[e].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ad),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cd=class extends ol{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ld=new G,ud=new G,dd=new q,fd=new r,pd=new pc,md=new G,hd=new G,gd=class extends _o{constructor(e=new Cc,t=new cd){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ld.fromBufferAttribute(t,e-1),ud.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ld.distanceTo(ud);e.setAttribute(`lineDistance`,new lc(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pd.copy(n.boundingSphere),pd.applyMatrix4(r),pd.radius+=i,e.ray.intersectsSphere(pd)===!1)return;dd.copy(r).invert(),fd.copy(e.ray).applyMatrix4(dd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=_d(this,e,fd,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=_d(this,e,fd,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=_d(this,e,fd,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=_d(this,e,fd,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _d(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ld.fromBufferAttribute(s,i),ud.fromBufferAttribute(s,a),n.distanceSqToSegment(ld,ud,md,hd)>r)return;md.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(md);if(!(c<t.near||c>t.far))return{distance:c,point:hd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var vd=new G,yd=new G,bd=class extends gd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vd.fromBufferAttribute(t,e),yd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vd.distanceTo(yd);e.setAttribute(`lineDistance`,new lc(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xd=class extends gd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Sd=class extends ol{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cd=new q,wd=new r,Td=new pc,Ed=new G,ef=class extends _o{constructor(e=new Cc,t=new Sd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Td.copy(n.boundingSphere),Td.applyMatrix4(r),Td.radius+=i,e.ray.intersectsSphere(Td)===!1)return;Cd.copy(r).invert(),wd.copy(e.ray).applyMatrix4(Cd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ed.fromBufferAttribute(l,n),tf(Ed,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ed.fromBufferAttribute(l,a),tf(Ed,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tf(e,t,n,r,i,a,o){let s=wd.distanceSqToPoint(e);if(s<n){let n=new G;wd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nf=class extends la{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rf=class extends la{constructor(e,t,n=ut,r,i,a,o=B,s=B,c,l=xt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},af=class extends rf{constructor(e,t=ut,n=301,r,i,a=B,o=B,s,c=xt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},of=class extends la{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sf=class e extends Cc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lc(c,3)),this.setAttribute(`normal`,new lc(l,3)),this.setAttribute(`uv`,new lc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cf=class e extends Cc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lc(p,3)),this.setAttribute(`normal`,new lc(m,3)),this.setAttribute(`uv`,new lc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function lf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(df(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(df(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function uf(e){let t={};for(let n=0;n<e.length;n++){let r=lf(e[n]);for(let e in r)t[e]=r[e]}return t}function df(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ff(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ei.workingColorSpace}var pf={clone:lf,merge:uf},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gf=class extends ol{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ua().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_f=class extends gf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vf=class extends ol{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yf=class extends vf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ai(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ai(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bf=class extends ol{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xf=class extends ol{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function wf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Tf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var Ef=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ep=class extends Ef{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:i=e,o=2*t-n;break;case _r:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,s=2*n-t;break;case _r:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},tp=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},np=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rp=class extends Ef{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=op(n,t,g,y,r);i[p]=ip(x,o,_,b,m)}return i}};function ip(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ap(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function op(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ip(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ap(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sf(t,this.TimeBufferType),this.values=Sf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sf(e.times,Array),values:Sf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cf(e.settings)&&(n.settings={inTangents:Sf(e.settings.inTangents,Array),outTangents:Sf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case pr:t=this.InterpolantFactoryMethodSmooth;break;case mr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return pr;case this.InterpolantFactoryMethodBezier:return mr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cf(this.settings)&&(cp(this.settings.inTangents,e),cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cf(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sp.prototype.ValueTypeName=``,sp.prototype.TimeBufferType=Float32Array,sp.prototype.ValueBufferType=Float32Array,sp.prototype.DefaultInterpolation=fr;var up=class extends sp{constructor(e,t,n){super(e,t,n)}};up.prototype.ValueTypeName=`bool`,up.prototype.ValueBufferType=Array,up.prototype.DefaultInterpolation=dr,up.prototype.InterpolantFactoryMethodLinear=void 0,up.prototype.InterpolantFactoryMethodSmooth=void 0;var dp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}};dp.prototype.ValueTypeName=`color`;var fp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}};fp.prototype.ValueTypeName=`number`;var pp=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bi.slerpFlat(i,0,a,c-o,a,c,s);return i}},mp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}};mp.prototype.ValueTypeName=`quaternion`,mp.prototype.InterpolantFactoryMethodSmooth=void 0;var hp=class extends sp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`string`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=dr,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`vector`;var _p=class{constructor(e=``,t=-1,n=[],r=vr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(vp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(sp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=wf(o);o=Tf(o,1,c),s=Tf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new fp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function vp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return fp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return gp;case`color`:return dp;case`quaternion`:return mp;case`bool`:case`boolean`:return up;case`string`:return hp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Cf(e.settings)&&(n.settings={inTangents:Sf(e.settings.inTangents,Float32Array),outTangents:Sf(e.settings.outTangents,Float32Array)}),n}var yp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(bp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!bp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function bp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var xp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Sp=class{constructor(e){this.manager=e===void 0?xp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Cp={},wp=class extends Error{constructor(e,t){super(e),this.response=t}},Tp=class extends Sp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=yp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Cp[e]!==void 0){Cp[e].push({onLoad:t,onProgress:n,onError:r});return}Cp[e]=[],Cp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Cp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new wp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{yp.add(`file:${e}`,t);let n=Cp[e];delete Cp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Cp[e];if(n===void 0)throw this.manager.itemError(e),t;delete Cp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ep=new WeakMap,em=class extends Sp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=yp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ep.get(a);e===void 0&&(e=[],Ep.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ti(`img`);function s(){l(),t&&t(this);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ep.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),yp.remove(`image:${e}`);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ep.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},tm=class extends Sp{constructor(e){super(e)}load(e,t,n,r){let i=new la,a=new em(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nm=class extends _o{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=new q,im=new G,am=new G,om=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=at,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ad,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new ua(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;im.setFromMatrixPosition(e.matrixWorld),t.position.copy(im),am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sm=new G,cm=new bi,lm=new G,um=class extends _o{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sm,cm,lm),lm.x===1&&lm.y===1&&lm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sm,cm,lm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sm,cm,lm),lm.x===1&&lm.y===1&&lm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sm,cm,lm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dm=new G,fm=new W,pm=new W,mm=class extends um{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ui*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return di*2*Math.atan(Math.tan(ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dm.x,dm.y).multiplyScalar(-e/dm.z),dm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dm.x,dm.y).multiplyScalar(-e/dm.z)}getViewSize(e,t){return this.getViewBounds(e,fm,pm),t.subVectors(pm,fm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ui*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hm=class extends om{constructor(){super(new mm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=di*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gm=class extends nm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(_o.DEFAULT_UP),this.updateMatrix(),this.target=new _o,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new hm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_m=class extends om{constructor(){super(new mm(90,1,.5,500)),this.isPointLightShadow=!0}},vm=class extends nm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _m}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ym=class extends um{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bm=class extends om{constructor(){super(new ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_o.DEFAULT_UP),this.updateMatrix(),this.target=new _o,this.shadow=new bm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Cm=class extends Cc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},wm=new WeakMap,Tm=class extends Sp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=yp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{wm.has(a)===!0?(r&&r(wm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return yp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),wm.set(s,t),yp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});yp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Em=-90,eh=1,th=class extends _o{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mm(Em,eh,e,t);r.layers=this.layers,this.add(r);let i=new mm(Em,eh,e,t);i.layers=this.layers,this.add(i);let a=new mm(Em,eh,e,t);a.layers=this.layers,this.add(a);let o=new mm(Em,eh,e,t);o.layers=this.layers,this.add(o);let s=new mm(Em,eh,e,t);s.layers=this.layers,this.add(s);let c=new mm(Em,eh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nh=class extends mm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rh=RegExp(`[\\[\\]\\.:\\/]`,`g`),ih=`[^\\[\\]\\.:\\/]`,ah=`((?:WC+[\\/:])*)`.replace(`WC`,ih),oh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ih),sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ih),ch=RegExp(`^`+ah+`([^\\[\\]:\\/]+)?`+oh+sh+`$`),lh=[`material`,`materials`,`bones`,`map`],uh=[`__proto__`,`constructor`,`prototype`],dh=class{constructor(e,t,n){let r=n||fh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rh,``)}static parseTrackName(e){let t=ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uh.includes(r)||uh.includes(n.objectIndex)||uh.includes(i)||uh.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ph(e,t,n,r){let i=function(e){switch(e){case at:case ot:return{byteLength:1,components:1};case ct:case st:case ft:return{byteLength:2,components:1};case pt:case mt:return{byteLength:2,components:4};case ut:case lt:case dt:return{byteLength:4,components:1};case gt:case _t:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case vt:return e*t;case Ct:case wt:return e*t/i.components*i.byteLength;case Tt:case Et:return e*t*2/i.components*i.byteLength;case yt:return e*t*3/i.components*i.byteLength;case bt:case en:return e*t*4/i.components*i.byteLength;case tn:case nn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rn:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sn:case ln:return Math.max(e,16)*Math.max(t,8)/4;case on:case cn:return Math.max(e,8)*Math.max(t,8)/2;case un:case dn:case pn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fn:case hn:case gn:case _n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Cn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case En:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ir:case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sr:case cr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lr:case ur:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}fh.Composite=dh,fh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fh.prototype.GetterByBindingType=[fh.prototype._getValue_direct,fh.prototype._getValue_array,fh.prototype._getValue_arrayElement,fh.prototype._getValue_toArray],fh.prototype.SetterByBindingTypeAndVersioning=[[fh.prototype._setValue_direct,fh.prototype._setValue_direct_setNeedsUpdate,fh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_array,fh.prototype._setValue_array_setNeedsUpdate,fh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_arrayElement,fh.prototype._setValue_arrayElement_setNeedsUpdate,fh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_fromArray,fh.prototype._setValue_fromArray_setNeedsUpdate,fh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},gh=class extends fa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sf(5,5,5),i=new gf({name:`CubemapFromEquirect`,uniforms:lf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ru(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=nt),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new th(1,10,null),this._boxMesh=new ru(new sf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(e,t,n){return new gh(e,{minFilter:it,generateMipmaps:t,type:ft,colorSpace:xr,depthBuffer:n})}function yh(e,t,n){return new gf({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bh(e){return yh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xh(e){return yh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sh=256,Ch=256,wh=512,Th=class{constructor(e){this._cubeMapGenerator=new _h(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hi(6/i),16),Sh),o=Math.min(2*a,Ch),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vh(a,!1,!1),n.texture.minFilter=nt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hi(n),Ch),wh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Eh={basic:{uniforms:uf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:uf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:uf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:uf([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:uf([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:uf([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:uf([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:uf([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:uf([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:uf([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:uf([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:uf([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:uf([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Eh.physical={uniforms:uf([Eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var eg={r:0,b:0,g:0},tg=new q,ng=new K;ng.set(-1,0,0,0,1,0,0,0,1);function rg(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Th(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(eg,ff(e)),n.buffers.color.setClear(eg.r,eg.g,eg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ru(new sf(1,1,1),new gf({name:`BackgroundCubeMaterial`,uniforms:lf(Eh.backgroundCube.uniforms),vertexShader:Eh.backgroundCube.vertexShader,fragmentShader:Eh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ng),l.material.toneMapped=Ei.getTransfer(i.colorSpace)!==Cr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ru(new cf(2,2),new gf({name:`BackgroundMaterial`,uniforms:lf(Eh.background.uniforms),vertexShader:Eh.background.vertexShader,fragmentShader:Eh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ei.getTransfer(i.colorSpace)!==Cr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ig(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ag(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function og(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new il,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cg=256,lg=3,ug=20,dg=256,fg=16,pg=3,mg=new G,hg=new J,gg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hg));let h=new th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cg,hi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-lg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dg}u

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
	`),this._integrationMaterial=yh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _g(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new gh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ai(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cc:sc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sg(e,t,n){let r=new WeakMap,i=new ua;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pa(h,p,m,u);g.type=dt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Cg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tg(e,t,n,r,i,a){let o=new fa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cc;u.setAttribute(`position`,new lc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lc([0,2,0,0,2,0],2));let d=new _f({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ru(u,d),p=new ym(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fa(t,n,{type:ft,depthBuffer:!1,stencilBuffer:!1}),c=new fa(t,n,{type:ft,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rf(t,n),a===!0&&(l.format=St,l.type=ht)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ei.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Eg=new la,e_=new rf(1,1),t_=new af(1),n_=new pa,r_=new n,i_=new nf,a_=[],o_=[],s_=new Float32Array(16),c_=new Float32Array(9),l_=new Float32Array(4);function u_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=a_[i];if(a===void 0&&(a=new Float32Array(i),a_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function d_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function f_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function p_(e,t){let n=o_[t];n===void 0&&(n=new Int32Array(t),o_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function m_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2fv(this.addr,t),f_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(d_(n,t))return;e.uniform3fv(this.addr,t),f_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4fv(this.addr,t),f_(n,t)}}function v_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;l_.set(r),e.uniformMatrix2fv(this.addr,!1,l_),f_(n,r)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;c_.set(r),e.uniformMatrix3fv(this.addr,!1,c_),f_(n,r)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;s_.set(r),e.uniformMatrix4fv(this.addr,!1,s_),f_(n,r)}}function x_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2iv(this.addr,t),f_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d_(n,t))return;e.uniform3iv(this.addr,t),f_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4iv(this.addr,t),f_(n,t)}}function T_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2uiv(this.addr,t),f_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d_(n,t))return;e.uniform3uiv(this.addr,t),f_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4uiv(this.addr,t),f_(n,t)}}function n1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n1(e_):Eg,n.setTexture2D(t||a,i)}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||r_,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n1(t_):i_,n.setTextureCube(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||n_,i)}function s1(e,t){e.uniform1fv(this.addr,t)}function c1(e,t){let n=u_(t,this.size,2);e.uniform2fv(this.addr,n)}function l1(e,t){let n=u_(t,this.size,3);e.uniform3fv(this.addr,n)}function u1(e,t){let n=u_(t,this.size,4);e.uniform4fv(this.addr,n)}function d1(e,t){let n=u_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f1(e,t){let n=u_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p1(e,t){let n=u_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m1(e,t){e.uniform1iv(this.addr,t)}function h1(e,t){e.uniform2iv(this.addr,t)}function g1(e,t){e.uniform3iv(this.addr,t)}function _1(e,t){e.uniform4iv(this.addr,t)}function v1(e,t){e.uniform1uiv(this.addr,t)}function y1(e,t){e.uniform2uiv(this.addr,t)}function b1(e,t){e.uniform3uiv(this.addr,t)}function x1(e,t){e.uniform4uiv(this.addr,t)}function S1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i),o;d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n1(e_):Eg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i);d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||r_,a[e])}function w1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i),o;d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n1(t_):i_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i);d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||n_,a[e])}var E1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return m_;case 35664:return h_;case 35665:return g_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return b_;case 5124:case 35670:return x_;case 35667:case 35671:return S_;case 35668:case 35672:return C_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return E_;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}(t.type)}},e0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return s1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return h1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}(t.type)}},t0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n0=/(\w+)(\])?(\[|\.)?/g;function r0(e,t){e.seq.push(t),e.map[t.id]=t}function i0(e,t,n){let r=e.name,i=r.length;for(n0.lastIndex=0;;){let a=n0.exec(r),o=n0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r0(n,l===void 0?new E1(s,e,t):new e0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t0(s),r0(n,e)),n=e}}}var a0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s0=37297,c0=0,l0=new K;function u0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var d0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},f0=new G;function p0(e){return e!==``}function m0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _0(e){return e.replace(g0,v0)}function v0(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _0(n)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(e){return e.replace(y0,x0)}function x0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var C0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},w0={302:`ENVMAP_MODE_REFRACTION`},T0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function E0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return C0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:w0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:T0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p0).join(`
`)).length>0&&(g+=`
`)):(h=[S0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p0).join(`
`),g=[S0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=d0[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){Ei._getMatrix(l0,Ei.workingColorSpace,e);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(Ei.getTransfer(e)){case Sr:return[t,`LinearTransferOETF`];case Cr:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Ei.getLuminanceCoefficients(f0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${f0.x.toFixed(4)}, ${f0.y.toFixed(4)}, ${f0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p0).join(`
`)),o=_0(o),o=m0(o,n),o=h0(o,n),s=_0(s),s=m0(s,n),s=h0(s,n),o=b0(o),s=b0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=o0(i,i.VERTEX_SHADER,v),x=o0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=u0(i,b,`vertex`),n=u0(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new a0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,s0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ev=0,tv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nv(e),t.set(e,n)),n}},nv=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function rv(e,t,n,r,i,a){let o=new Ta,s=new tv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Eh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,F=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=F&&!!i.anisotropyMap,I=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,L=pe&&!!i.diffuseRoughnessMap,Se=ge&&!!i.iridescenceMap,Ce=ge&&!!i.iridescenceThicknessMap,we=_e&&!!i.sheenColorMap,R=_e&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,z=!!i.specularIntensityMap,B=ve&&!!i.transmissionMap,et=ve&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ei.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?st.length-1:null,envMapSize:re?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:F,anisotropyMap:ye,clearcoat:fe,clearcoatMap:I,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:L,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:_e,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:Ee,specularIntensityMap:z,transmission:ve,transmissionMap:B,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:I&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:B&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||F),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Ei.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ei.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Eh[t];n=pf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new E0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function iv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function av(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ov(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||av),r.length>1&&r.sort(t||ov),i.length>1&&i.sort(t||ov)}}}function cv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sv,e.set(t,[i])):n>=r.length?(i=new sv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var uv=0;function dv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fv(e){let t=new lv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pv(e){let t=new fv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pv(e),t.set(n,[a])):r>=i.length?(a=new pv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,_v=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],vv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],yv=new q,bv=new G,xv=new G;function Sv(e,t,n){let r=new ad,i=new W,a=new W,o=new ua,s=new bf,c=new xf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:hv,fragmentShader:gv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cc;m.setAttribute(`position`,new oc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ru(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fa(i.x,i.y,{format:Tt,type:ft,minFilter:nt,magFilter:nt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rf(i.x,i.y,dt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=xt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=B,d.map.depthTexture.magFilter=B}else l.isPointLight?(d.map=new gh(i.x),d.map.depthTexture=new af(i.x,ut)):(d.map=new fa(i.x,i.y),d.map.depthTexture=new rf(i.x,i.y,ut)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=xt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=nt,d.map.depthTexture.magFilter=nt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=B,d.map.depthTexture.magFilter=B);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bv.setFromMatrixPosition(l.matrixWorld),e.position.copy(bv),xv.copy(e.position),xv.add(_v[t]),e.up.copy(vv[t]),e.lookAt(xv),e.updateMatrixWorld(),n.makeTranslation(-bv.x,-bv.y,-bv.z),yv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fa(i.x,i.y,{format:Tt,type:ft}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cv(e,t){let n=new function(){let t=!1,n=new ua,r=null,i=new ua(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=oi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new ua().fromArray(P),re=new ua().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),F(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function F(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:F,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ti(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Sr:Ei.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ei.getPrimaries(Ei.workingColorSpace),r=o.colorSpace===``?null:Ei.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===St,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[Te]:e.REPEAT,[Ee]:e.CLAMP_TO_EDGE,[z]:e.MIRRORED_REPEAT},te={[B]:e.NEAREST,[et]:e.NEAREST_MIPMAP_NEAREST,[tt]:e.NEAREST_MIPMAP_LINEAR,[nt]:e.LINEAR,[rt]:e.LINEAR_MIPMAP_NEAREST,[it]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ai(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=B,s=s!==1003&&s!==1006&&a.mipmaps.length>0?et:B),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ei.getPrimaries(Ei.workingColorSpace),r=o.colorSpace===``?null:Ei.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===St,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ph(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ph(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,F(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,F(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,F(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=F(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function F(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ei.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=F(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Tv(e,t){return{convert:function(n,r=``){let i,a=Ei.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,ty=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new of(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gf({vertexShader:Ev,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ru(new cf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ny=class extends si{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ty,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new mm;T.viewport=new ua;let E=new mm;E.viewport=new ua;let D=[T,E],O=new nh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?St:xt,a=_.stencil?ht:ut);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fa(d.textureWidth,d.textureHeight,{format:bt,type:at,depthTexture:new rf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fa(f.framebufferWidth,f.framebufferHeight,{format:bt,type:at,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=di*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new mh;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mm,o.layers.enable(n),o.viewport=new ua,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new of,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},ry=new q,iy=new K;iy.set(-1,0,0,0,1,0,0,0,1);function ay(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(iy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ff(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function oy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cy=null,ly=class{constructor(e={}){let{canvas:t=function(){let e=ti(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=at}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([en,Et,wt]),g=new Set([at,ut,ct,ht,pt,mt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=br;let j=0,ee=0,M=null,N=-1,P=null,te=new ua,ne=new ua,re=null,ie=new J(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new ua(0,0,oe,se),F=new ua(0,0,oe,se),fe=!1,pe=new ad,me=new sd,he=!1,ge=!1,_e=new q,ve=new G,ye=new ua,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return M===null?ce:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,et,tt,rt,ot,st,lt,dt,gt,_t,vt,yt,bt,xt,St,Ct,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),H(`WebGLRenderer: `+e.message),e}function rn(){Ce=new vg(L),Ce.init(),Ct=new Tv(L,Ce),we=new og(L,Ce,e,Ct),R=new Cv(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new xg(L),z=new iv,B=new wv(L,Ce,R,z,we,Ct,Te),et=new _g(T),tt=new hh(L),tn=new ig(L,tt),rt=new yg(L,tt,Te,tn),ot=new Cg(L,rt,tt,tn,Te),bt=new Sg(L,we,B),_t=new sg(z),st=new rv(T,et,Ce,we,tn,_t),lt=new ay(T,z),dt=new cv,gt=new mv(Ce),yt=new rg(T,et,R,ot,p,s),vt=new Sv(T,ot,we),nn=new oy(L,Te,we,R),xt=new ag(L,Ce,Te),St=new bg(L,Ce,Te),Te.programs=st.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=dt,T.shadowMap=vt,T.state=R,T.info=Te}m!==1009&&(w=new Tg(m,t.width,t.height,o,r,i));let an=new ny(T,L);function on(e){e.preventDefault(),ri(`WebGLRenderer: Context Lost.`),E=!0}function sn(){ri(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;rn(),Te.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function cn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&st.releaseShaderCache(e)})(e),z.remove(e)}(t)}function un(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=an,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){an.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),R.viewport(te.copy(de).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(F)},this.setScissor=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),R.scissor(ne.copy(F).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){R.setScissorTest(fe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),w!==null&&w.dispose(),yt.dispose(),dt.dispose(),gt.dispose(),B.dispose(),z.dispose(),et.dispose(),ot.dispose(),rt.dispose(),tn.dispose(),nn.dispose(),st.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=I);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=I),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ei.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==P)){let t=e===P&&r.id===N;_t.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):xn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,ve.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&bt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(cy===null&&(cy=new gu(sy,16,16,Tt,ft),cy.name=`DFG_LUT`,cy.minFilter=nt,cy.magFilter=nt,cy.wrapS=Ee,cy.wrapT=Ee,cy.generateMipmaps=!1,cy.needsUpdate=!0),cy)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}a0.upload(L,Sn(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a0.upload(L,Sn(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,w),nn.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=tt.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=gt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=_t.init(this.clippingPlanes,ge))===!0&&_t.setGlobalState(this.clippingPlanes,t),D!==null&&vt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new mh;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&_t.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new fa(1,1,{generateMipmaps:!0,type:e?ft:at,minFilter:it,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ei.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&yt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&_t.setGlobalState(T.clippingPlanes,r),vn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=I);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=st.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=gt.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,ei,t.reversedDepth),ge=this.localClippingEnabled,he=_t.init(this.clippingPlanes,ge),b=dt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,T.sortObjects)}hn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(be=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&yt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&_t.beginShadows();let i=x.state.shadowsArray;if(vt.render(i,e,t),he===!0&&_t.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);be&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(b,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),be&&yt.render(e),gn(b,e,t)}M!==null&&ee===0&&(B.updateMultisampleRenderTarget(M),B.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tn.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),he===!0&&_t.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),N=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(de).multiplyScalar(ce).round(),ne.copy(F).multiplyScalar(ce).round(),re=fe;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}N=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Ct.convert(u),Ct.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,R.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ei._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ei._getUnpackColorSpace()}},uy=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm3(vec2 p){ float s=0.,a=.5; for(int i=0;i<3;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.875; }
float fbm5(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.97; }`,dy=`
uniform sampler2D uEnv; uniform float uEnvGain; uniform vec3 uSunDir, uSunCol, uBack;
vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.0-min(c,vec3(.975))); }
vec3 envAt(vec3 d,float lod){ vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5, asin(clamp(d.y,-1.,1.))/3.14159265+.5); return dec(textureLod(uEnv,uv,lod).rgb)*uEnvGain; }`,fy=`
vec3 agxCurve(vec3 x){ vec3 x2=x*x, x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 agx(vec3 v){ const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
 v=M*max(v,0.); v=clamp((log2(max(v,1e-6))+12.47393)/(4.026069+12.47393),0.,1.); v=agxCurve(v); float l=dot(v,vec3(.2126,.7152,.0722)); v=l+1.34*(pow(v,vec3(1.24))*1.04-l); return clamp(I*v,0.,1.); }`,py={ultra:{name:`4K`,msaa:4,max:2160,plate:`4k`,shells:12,snow:2200,bloom:6,fur:!0},high:{name:`1440p`,msaa:4,max:1440,plate:`4k`,shells:9,snow:1500,bloom:6,fur:!0},medium:{name:`1080p`,msaa:2,max:1080,plate:`2k`,shells:6,snow:900,bloom:5,fur:!0},low:{name:`Laptop`,msaa:0,max:720,plate:`2k`,shells:0,snow:350,bloom:4,fur:!1}},my=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,hy=class{constructor(e){let t=this.r=new ly({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});t.toneMapping=0,t.outputColorSpace=xr,t.autoClear=!1,t.info.autoReset=!1,t.setPixelRatio(1),this.scene=new Eo,this.cam=new mm(40,1,1,200),this.cam.matrixAutoUpdate=!0,this.scale=1,this.avg=14,this.calm=0,this.auto=!0,this.q=py.high,this.bright=1,this.fs=new ru(new cf(2,2)),this.fs.frustumCulled=!1,this.fsScene=new Eo,this.fsScene.add(this.fs),this.fsCam=new ym(-1,1,1,-1,0,1);let n=(e,t)=>new gf({uniforms:e,vertexShader:my,fragmentShader:t,depthTest:!1,depthWrite:!1});this.down=n({t:{value:null},px:{value:new W},first:{value:0}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ return min(texture2D(t,vUv+o*px).rgb,vec3(24.)); } void main(){ vec3 a=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); vec3 b=s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)); vec3 c=s(vec2(0,-2))+s(vec2(0,2))+s(vec2(-2,0))+s(vec2(2,0)); vec3 m=a*.125+b*.03125+c*.0625+s(vec2(0))*.125; if(first>.5){ float l=max(m.r,max(m.g,m.b)); m*=smoothstep(.95,2.6,l); } gl_FragColor=vec4(m,1.); }`),this.up=new gf({uniforms:{t:{value:null},px:{value:new W},k:{value:1}},vertexShader:my,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,fragmentShader:`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ float w=(x==0?2.:1.)*(y==0?2.:1.)/16.; c+=w*texture2D(t,vUv+vec2(x,y)*px*1.2).rgb; } gl_FragColor=vec4(c*k,1.); }`}),this.fin=n({t:{value:null},b:{value:null},uT:{value:0},uHurt:{value:0},uBright:{value:1},uFade:{value:0},uAsp:{value:1.7},uGrain:{value:1},px:{value:new W},uFx:{value:0},uSat:{value:1},uWhite:{value:0}},`varying vec2 vUv; uniform sampler2D t,b; uniform float uT,uHurt,uBright,uFade,uAsp,uGrain,uFx,uSat,uWhite; uniform vec2 px; ${fy} ${uy}
      vec3 smp(vec2 u){ return texture2D(t,u).rgb; } float lu(vec3 c){ c=c/(1.+c); return dot(c,vec3(.3,.6,.1)); }
      void main(){ vec2 d=(vUv-.5)*vec2(uAsp,1.); float r=dot(d,d)/(uAsp*uAsp*.25+.25); vec2 ca=(vUv-.5)*(.0008+.006*uHurt)*r; vec3 c;
        if(uFx>.5){ vec3 m=smp(vUv); float lm=lu(m),l1=lu(smp(vUv+vec2(-1,-1)*px)),l2=lu(smp(vUv+vec2(1,-1)*px)),l3=lu(smp(vUv+vec2(-1,1)*px)),l4=lu(smp(vUv+vec2(1,1)*px)); float mn=min(lm,min(min(l1,l2),min(l3,l4))),mx=max(lm,max(max(l1,l2),max(l3,l4))); vec2 D=vec2(-((l1+l2)-(l3+l4)),(l1+l3)-(l2+l4)); float rd=max((l1+l2+l3+l4)*.03125,.0078); D=clamp(D/(min(abs(D.x),abs(D.y))+rd),-8.,8.)*px; vec3 A=.5*(smp(vUv+D*(-1./6.))+smp(vUv+D*(1./6.))); vec3 B=A*.5+.25*(smp(vUv-D*.5)+smp(vUv+D*.5)); float lb=lu(B); c=(lb<mn||lb>mx)?A:B; }
        else c=vec3(smp(vUv+ca).r,smp(vUv).g,smp(vUv-ca).b);
        c+=texture2D(b,vUv).rgb*.055; c*=1.-.42*r*r*1.15; c=mix(c,c*vec3(1.35,.45,.32)+vec3(.10,.012,.0)*r,uHurt*smoothstep(.1,.9,r)); c+=uWhite*vec3(1.,.93,.78)*3.; c=agx(c*uBright*1.02); float g=h21(gl_FragCoord.xy+fract(uT)*vec2(311.,173.))-.5; c+=g*.014*uGrain*(1.-dot(c,vec3(.33))); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,uSat); c*=1.-uFade; gl_FragColor=vec4(c,1.); }`)}setQuality(e){this.qk=e,this.q=py[e],this.scale=1,this.resize(this.w,this.h,!0)}resize(e,t,n){if(!e||!t)return;let r=Math.min(window.devicePixelRatio||1,3),i=[e,t,r,this.scale,this.qk].join();if(i===this.key&&!n)return;this.key=i,this.w=e,this.h=t;let a=Math.min(Math.min(e,t)*r,this.q.max)*this.scale/Math.min(e,t),o=Math.max(2,Math.round(e*a)),s=Math.max(2,Math.round(t*a));this.W=o,this.H=s,this.r.setSize(o,s,!1),this.rt?.dispose(),this.rt=new fa(o,s,{type:ft,samples:this.q.msaa,depthBuffer:!0}),this.mips?.forEach(e=>e.dispose()),this.mips=[];let c=o,l=s;for(let e=0;e<this.q.bloom;e++){c=Math.max(2,c>>1),l=Math.max(2,l>>1);let e=new fa(c,l,{type:ft,depthBuffer:!1});this.mips.push(e)}this.fin.uniforms.uAsp.value=e/t,this.fin.uniforms.px.value.set(1/o,1/s),this.fin.uniforms.uFx.value=+!this.q.msaa,this.project()}project(e=this.vh||14.4,t=this.camx||0){this.vh=e,this.camx=t;let n=this.w/this.h,r=e*.38,i=this.cam;i.position.set(t,r,20),i.rotation.set(0,0,0);let a=e*n;i.projectionMatrix.makePerspective((-a/2-t)/20,(a/2-t)/20,(e-r)*1/20,-r/20,1,200),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld()}tune(e){if(!this.auto)return;this.avg+=(Math.min(e,60)-this.avg)*.04;let t=this.scale;this.avg>18.4?(this.slow=(this.slow||0)+1,this.slow>40&&(t-=.08,this.slow=0)):(this.slow=0,this.avg<17.2&&++this.calm>900&&(t+=.05)),(t=Math.min(1,Math.max(.55,t)))!==this.scale&&(this.scale=t,this.calm=0,this.avg=16,this.resize(this.w,this.h))}pass(e,t,n){this.fs.material=e,this.r.setRenderTarget(t),this.r.render(this.fsScene,this.fsCam)}render(e){let t=this.r;t.info.reset(),t.setRenderTarget(this.rt),t.clear(!0,!0,!1),t.render(this.scene,this.cam);let n=this.rt,r=this.down.uniforms;this.mips.forEach((e,t)=>{r.t.value=n.texture,r.px.value.set(1/n.width,1/n.height),r.first.value=+(t===0),this.pass(this.down,e),n=e});let i=this.up.uniforms;for(let e=this.mips.length-1;e>0;e--){let t=this.mips[e];i.t.value=t.texture,i.px.value.set(1/t.width,1/t.height),i.k.value=1.05,this.pass(this.up,this.mips[e-1])}let a=this.fin.uniforms;a.t.value=this.rt.texture,a.b.value=this.mips[0].texture,a.uT.value=e,a.uBright.value=this.bright,this.pass(this.fin,null)}},gy={title:{sun:[-.62,.1,-1],sunCol:[1.6,.75,.45],back:[.42,.36,.55],fog:[.3,.27,.42],fogK:9e-4,haze:[.9,.5,.4],sunUv:[.1,.42],shafts:.25,water:1,exp:.92,env:1.3,snow:.55,wind:.25,key:[2.2,1.6,1.5],fill:.8},quay:{sun:[-.5,.3,-1],sunCol:[3.4,1.9,1],back:[.95,.72,.6],fog:[.46,.42,.48],fogK:.0011,haze:[1.4,.78,.42],sunUv:[.134,.567],shafts:.6,water:.6,exp:.95,env:1.25,snow:.5,wind:.3,key:[3.2,2.2,1.5],fill:1},chapel:{sun:[-1,.75,-.42],sunCol:[3.4,2.5,1.6],back:[.8,.82,.9],fog:[.55,.5,.44],fogK:.0012,haze:[1.1,.85,.55],sunUv:[-.1,1.1],shafts:.35,water:0,exp:.88,env:.95,snow:.22,wind:.08,key:[3.4,2.7,1.9],fill:.8},icearch:{sun:[.35,.55,-1],sunCol:[1.6,1.6,1.6],back:[.85,.95,1.05],fog:[.8,.86,.92],fogK:.0045,haze:[.9,.95,1],sunUv:[.62,.86],shafts:.2,water:0,exp:.8,env:.85,snow:1.35,wind:1,key:[2.2,2.4,2.6],fill:.9},blacksea:{sun:[.1,.2,-1],sunCol:[3,3,2.9],back:[.85,.9,.95],fog:[.42,.46,.5],fogK:.0012,haze:[1.2,1.2,1.15],sunUv:[.54,.5],shafts:.75,water:1.6,exp:.86,env:.95,snow:.6,wind:.7,key:[2.4,2.5,2.6],fill:.7},lantern:{sun:[.05,.35,-1],sunCol:[2.2,1.1,.6],back:[.85,.5,.38],fog:[.16,.09,.07],fogK:.0016,haze:[1,.55,.28],sunUv:[.5,.56],shafts:.3,water:0,exp:1.12,env:1.5,snow:.16,wind:.04,key:[3.4,2.1,1.1],fill:1}},_y=12,vy=class{constructor(){let e=()=>new G;this.u={tA:{value:null},tB:{value:null},gA:{value:null},gB:{value:null},uMix:{value:0},uCrack:{value:new ua(.5,.5,0,0)},uScale:{value:new W(1,1)},uOff:{value:new W},uCam:{value:0},uT:{value:0},uFog:{value:e()},uFogK:{value:.003},uHaze:{value:e()},uSunUv:{value:new W(.5,.5)},uShaft:{value:0},uWater:{value:0},uDim:{value:0},uNight:{value:0},uStorm:{value:0},uFlash:{value:0},uFlashX:{value:.5},uLP:{value:Array.from({length:_y},e)},uLC:{value:Array.from({length:_y},e)},uBeam:{value:Array.from({length:4},()=>new ua(0,0,0,0))},uWorld:{value:new ua(27.3,14.4,0,0)},uWarm:{value:1},uExp:{value:1},uHeal:{value:0},uShake:{value:new W}},this.mat=new gf({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 vUv; uniform sampler2D tA,tB,gA,gB; uniform float uMix,uCam,uT,uFogK,uShaft,uWater,uDim,uNight,uStorm,uFlash,uFlashX,uWarm,uExp,uHeal; uniform vec4 uCrack,uWorld,uBeam[4]; uniform vec2 uScale,uOff,uSunUv,uShake; uniform vec3 uFog,uHaze,uLP[${_y}],uLC[${_y}];
      ${uy}
      vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.0-min(c,vec3(.982))); }
      void main(){
        vec2 sc=vUv+uShake, uv=(sc-.5)*uScale+.5+uOff; vec2 g=vec2((uv.x-.5)*27.3,uv.y*14.4);
        float br=0.; if(uMix>.001){ float d=length((uv-uCrack.xy)*vec2(1.9,1.)); br=smoothstep(uMix*1.7,uMix*1.7-.22,d+.16*fbm3(uv*9.)); }
        vec3 q=mix(texture2D(gA,uv).xyz,texture2D(gB,uv).xyz,br); vec2 pu=uv+vec2(uCam*q.z/27.3,0.);
        q=mix(texture2D(gA,pu).xyz,texture2D(gB,pu).xyz,br); float inv=q.z, sky=smoothstep(.0045,.0015,inv), z=20./max(inv,.004); vec3 n=vec3(q.xy*2.-1.,0.); n.z=sqrt(max(0.,1.-dot(n.xy,n.xy)));
        vec2 su=pu;
        // water and slush never sit still
        float wat=uWater*smoothstep(.55,.95,n.y)*(1.-sky)*smoothstep(.40,.30,uv.y)*smoothstep(.10,.16,uv.y);
        if(wat>.001){ vec2 w=vec2(g.x*inv*2.2,1./max(.38-uv.y,.012)); float a=vn(vec2(w.x*3.+uT*.25,w.y*2.2-uT*1.1)), b=vn(vec2(w.x*5.-uT*.3,w.y*4.1-uT*.8)); su+=wat*vec2(a-.5,(b-.5)*.8)*.0045*(.4+inv*2.); }
        vec3 c;
        if(sky>.5){ // clouds drift: two copies sliding and cross-fading
          vec2 dir=vec2(.010,.0012); float p1=fract(uT*.021), p2=fract(p1+.5), k=abs(p1*2.-1.); vec2 a=su+dir*(p1-.5), b=su+dir*(p2-.5);
          float ga=mix(texture2D(gA,a).z,texture2D(gB,a).z,br), gb=mix(texture2D(gA,b).z,texture2D(gB,b).z,br); if(ga>.003) a=su; if(gb>.003) b=su;
          c=mix(mix(dec(texture2D(tA,a).rgb),dec(texture2D(tB,a).rgb),br),mix(dec(texture2D(tA,b).rgb),dec(texture2D(tB,b).rgb),br),k); }
        else { c=dec(texture2D(tA,su).rgb); if(br>.001) c=mix(c,dec(texture2D(tB,su).rgb),br); }
        float l=dot(c,vec3(.25,.6,.15)); vec3 alb=c/(l+.30);
        // lamps breathe
        float warm=smoothstep(.25,.9,(c.r-c.b)/(c.r+.02))*smoothstep(1.2,3.5,l)*(1.-sky); float fl=.86+.22*vn(vec2(uT*5.,floor(pu.x*40.)))+.06*sin(uT*17.+pu.x*90.);
        vec3 cn=c; if(uNight>0.){ vec3 moon=l*vec3(.13,.21,.42)*(.55+.9*max(0.,dot(n,normalize(vec3(.4,.8,.35))))); if(sky>.5){ float st=step(.9985,h21(floor(pu*vec2(900.,470.))))*smoothstep(.45,.75,uv.y); moon=l*vec3(.045,.075,.17)+st*(.5+.5*sin(uT*2.+pu.x*400.))*vec3(.6,.7,.9)*smoothstep(.8,.1,l); } cn=mix(cn,mix(moon,c*1.15,warm),uNight); }
        if(uStorm>0.){ vec3 s=mix(vec3(l),cn,.35)*vec3(.42,.48,.58); cn=mix(cn,mix(s,c,warm),uStorm); } c=cn; c*=1.+(warm*uWarm)*(fl-1.)*1.2;
        if(wat>.001){ float gl=pow(vn(vec2(g.x*7.*(inv+.05)+uT*.3,uv.y*330.-uT*2.)),14.)*smoothstep(.36,.0,abs(uv.x-uSunUv.x)); c+=gl*wat*uHaze*2.6*(1.-.7*uNight); }
        // gunfire, bursts and beams light the place
        vec3 P=vec3(g.x*z/20.*.55+g.x*.45, 5.47+(g.y-5.47)*(z/20.*.55+.45), -(z-20.)*.42); vec3 add=vec3(0.);
        if(sky<.5) for(int i=0;i<${_y};i++){ vec3 cL=uLC[i]; if(cL.r+cL.g+cL.b<.001) continue; vec3 L=uLP[i]-P; float d2=dot(L,L); add+=cL*max(0.,dot(n,L)/sqrt(d2)*.8+.2)/(1.+d2*.045); } c+=alb*add*.55;
        if(uFlash>.001){ vec3 L=normalize(vec3((uFlashX-.5)*3.,.9,.25)); c+=alb*uFlash*vec3(.75,.85,1.1)*(.25+max(0.,dot(n,L)))*(1.-sky)+sky*uFlash*vec3(.5,.6,.85)*smoothstep(.9,.0,length((uv-vec2(uFlashX,.95))*vec2(1.6,1.)))*(.4+fbm3(uv*7.)); }
        // air
        float sd=length((uv-uSunUv)*vec2(1.7,1.)); vec3 fogc=mix(uFog,uHaze,.75*exp(-sd*sd*5.)); fogc=mix(fogc,fogc*vec3(.12,.18,.36),uNight); fogc=mix(fogc,vec3(.16,.19,.24),uStorm*.8);
        float roll=fbm5(vec2(uv.x*3.2+uT*.02+z*.013,uv.y*5.5-uT*.008)); float fz=min(z,420.); float f=1.-exp(-fz*uFogK*(.45+1.1*roll)*(1.+uStorm)); f*=mix(1.,.0,sky)*smoothstep(1.05,.2,uv.y); c=mix(c,fogc,clamp(f,0.,.92));
        float low=exp(-max(0.,g.y-1.2)*.55)*(.5+.8*fbm3(vec2(g.x*.22+uT*.10,g.y*.8-uT*.03))); c=mix(c,fogc,.16*low);
        // light streaming from the sun
        vec2 r=uv-uSunUv; float an=atan(r.y,r.x*1.9); float ray=fbm3(vec2(an*3.+7.,uT*.05))*fbm3(vec2(an*8.+3.,-uT*.07)); float open_=mix(clamp((z-60.)/420.,0.,.55),1.,sky); c+=uHaze*uShaft*(1.-.85*uNight)*(1.-uStorm*.7)*(.30+ray)*exp(-sd*3.4)*.55*open_;
        for(int i=0;i<4;i++){ vec4 b=uBeam[i]; if(b.w<=0.) continue; float cx=b.x-(g.y-b.z)*.62, e=abs(g.x-cx)/b.y; float k=smoothstep(1.12,.72,e)*(.62+.38*vn(vec2((g.x+g.y*.62)*3.5,uT*.05))); c+=vec3(1.5,1.05,.60)*k*b.w*(.21+.12*fbm3(g*.8+vec2(uT*.12,0.)))*smoothstep(0.,1.6,g.y-b.z+1.2); }
        c*=1.-.42*uDim; c*=uExp; if(uHeal>0.) c+=uHeal*vec3(1.,.85,.6)*.4; gl_FragColor=vec4(c,1.);
      }`}),this.mesh=new ru(new cf(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.L=0}look(e){let t=gy[e];this.k=t;let n=this.u;return n.uFog.value.fromArray(t.fog),n.uFogK.value=t.fogK,n.uHaze.value.fromArray(t.haze),n.uSunUv.value.fromArray(t.sunUv),n.uShaft.value=t.shafts,n.uWater.value=t.water,n.uExp.value=t.exp,t}size(e){let t=4096/2160,n=this.u;e<t?(n.uScale.value.set(e/t,1),n.uOff.value.set(0,0)):(n.uScale.value.set(1,t/e),n.uOff.value.set(0,-(1-t/e)*.38))}begin(){this.L=0;for(let e of this.u.uLC.value)e.set(0,0,0)}light(e,t,n,r,i){if(this.L>=_y)return;let a=this.L++;this.u.uLP.value[a].set(e,t,1.5),this.u.uLC.value[a].set(n,r,i)}},yy={uEnv:{value:null},uEnvGain:{value:1},uSunDir:{value:new G(0,.3,-1)},uSunCol:{value:new G(1,1,1)},uBack:{value:new G(1,1,1)},uTime:{value:0},uFlashG:{value:0}},by=`
vec3 glassLit(vec3 tint,float lead,vec3 N,vec3 V,float pulse,float metal){
  float nv=clamp(dot(N,V),0.,1.); vec3 T=refract(-V,N,.90); vec3 R=reflect(-V,N); float F=.045+.955*pow(1.-nv,5.);
  vec3 t2=tint*tint; vec3 back=envAt(normalize(T+vec3(0.,.12,0.)),4.6)*.8+uBack*.75; float ss=pow(max(0.,dot(-N,uSunDir)*-1.),2.)*.0+max(0.,dot(normalize(uSunDir),-V))*.9+.25;
  vec3 g=mix(tint,t2,.55)*(back*1.25+uSunCol*ss*.55)*(1.-F); g+=tint*(.22+1.9*pulse)*mix(vec3(1.),tint,.3);
  vec3 H=normalize(V+uSunDir*vec3(1.,1.,-1.)); float sp=pow(max(0.,dot(N,H)),90.)*5.+pow(max(0.,dot(N,normalize(V+vec3(.4,.7,.5)))),60.)*.8; g+=envAt(R,2.2)*F*1.6+uSunCol*sp*.35;
  vec3 m=tint*(envAt(R,3.6)*.85+envAt(N,5.6)*.5+uSunCol*sp*.25)+uSunCol*tint*.12;
  g=mix(g,(envAt(R,1.6)*1.7+uBack*.30+uSunCol*sp*.5)*mix(tint,vec3(1.),.45)+tint*pulse,metal);
  return mix(g,m*1.15,lead); }`;function xy(e,t,n={}){return new gf({side:2,alphaToCoverage:!0,transparent:!1,uniforms:{...yy,tex:{value:e},nrm:{value:t},uCells:{value:n.cells||1}},vertexShader:`attribute vec4 iA,iB,iC,iD; varying vec2 vUv,vG; varying vec4 vFx,vTint; varying vec3 vN,vT,vB,vP; uniform float uCells,uTime;
    // iA: x y z size | iB: rot pitch flap side | iC: cell, flash, pulse, damage | iD: tint rgb, metal
    void main(){ float s=iB.w; vec2 q=position.xy; float fl=iB.z*(.55+.45*q.x); float w=q.x*iA.w*.5, y=q.y*iA.w*.5; float bend=sin(q.x*1.6)*.10*iB.z; vec3 p=vec3(cos(fl)*w*s, y, sin(fl)*w+bend*w); vec3 t=vec3(cos(fl)*s,0.,sin(fl)); vec3 b=vec3(0.,1.,0.);
      float cp=cos(iB.y),sp=sin(iB.y); mat3 P=mat3(1.,0.,0., 0.,cp,sp, 0.,-sp,cp); float cr=cos(iB.x),sr=sin(iB.x); mat3 Rz=mat3(cr,sr,0., -sr,cr,0., 0.,0.,1.); mat3 M=Rz*P; p=M*p; vT=M*t; vB=M*b; vN=normalize(cross(vT,vB))*s; vP=p+iA.xyz;
      vG=q; float c=iC.x; vec2 cell=vec2(mod(c,uCells),floor(c/uCells)); vUv=vec2((cell.x+q.x)/uCells,1.-(cell.y+.5-q.y)/uCells); vFx=vec4(iC.yzw,iD.w); vTint=vec4(iD.rgb,1.); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`uniform sampler2D tex,nrm; uniform float uTime,uFlashG; varying vec2 vUv,vG; varying vec4 vFx,vTint; varying vec3 vN,vT,vB,vP; ${uy} ${dy} ${by}
    void main(){ vec4 c=texture2D(tex,vUv); float a=c.a; float aa=fwidth(a); a=clamp((a-.5)/max(aa,1e-3)+.5,0.,1.); if(a<.02) discard; vec3 n=texture2D(nrm,vUv).rgb; float lead=smoothstep(.35,.65,n.b); vec3 nt=vec3(n.xy*2.-1.,0.); nt.z=sqrt(max(.05,1.-dot(nt.xy,nt.xy))); vec3 V=normalize(cameraPosition-vP); vec3 N0=normalize(vN); float sd=sign(dot(N0,V)); vec3 N=normalize(normalize(vT)*nt.x*1.0+normalize(vB)*nt.y+N0*sd*nt.z);
      vec3 tint=pow(c.rgb,vec3(2.2))*vTint.rgb; tint=mix(tint,tint*1.5,1.-lead);
      if(vFx.z>.001&&lead<.5){ vec2 q=vG*7.; vec2 i=floor(q); float m1=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g),h21(i+g+7.3)); float d=length(g+o-fract(q)); if(d<m1){ m2=m1; m1=d; } else m2=min(m2,d); } float ck=smoothstep(.05,.0,(m2-m1))*step(h21(i*1.7+floor(q.yx*.5)),vFx.z*1.15); tint=mix(tint,vec3(1.6),ck*.75); }
      vec3 col=glassLit(tint,lead,N,V,vFx.y,vFx.w); col+=vFx.x*vec3(1.6,1.5,1.3)*(1.-.5*lead)+uFlashG*tint; gl_FragColor=vec4(col,a); }`})}var Sy=class{constructor(e,t,n=10){let r=new Cm,i=[],a=[];for(let e=0;e<=n;e++)for(let t=0;t<=n;t++)i.push(t/n,e/n-.5,0);for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t;a.push(r,r+1,r+n+2,r,r+n+2,r+n+1)}r.setAttribute(`position`,new lc(i,3)),r.setIndex(a),this.a=[`iA`,`iB`,`iC`,`iD`].map(e=>{let n=new bu(new Float32Array(t*4),4);return n.setUsage(Er),r.setAttribute(e,n),n}),this.mesh=new ru(r,e),this.mesh.frustumCulled=!1,this.max=t,this.n=0,r.instanceCount=0}begin(){this.n=0}add(e,t,n,r,i,a,o,s,c,l,u,d,f=1,p=1,m=1,h=0){if(this.n>=this.max)return;let g=this.n++*4,[_,v,y,b]=this.a.map(e=>e.array);_[g]=e,_[g+1]=t,_[g+2]=n,_[g+3]=r,v[g]=i,v[g+1]=a,v[g+2]=o,v[g+3]=s,y[g]=c,y[g+1]=l,y[g+2]=u,y[g+3]=d,b[g]=f,b[g+1]=p,b[g+2]=m,b[g+3]=h}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},Cy=class{constructor(e,t,n,r){let i=new Cm,a=r||new cf(2,2);i.setAttribute(`position`,a.attributes.position),i.setIndex(a.index),this.a=t.map(t=>{let n=new bu(new Float32Array(e*4),4);return n.setUsage(Er),i.setAttribute(t,n),n}),this.mesh=new ru(i,n),this.mesh.frustumCulled=!1,this.max=e,this.n=0}begin(){this.n=0}put(...e){if(this.n>=this.max)return;let t=this.n++*4;for(let n=0;n<this.a.length;n++){let r=this.a[n].array;r[t]=e[n*4]||0,r[t+1]=e[n*4+1]||0,r[t+2]=e[n*4+2]||0,r[t+3]=e[n*4+3]||0}}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},wy={transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205},Ty=class{constructor(){this.u={uT:{value:0},uSafe:{value:0}},this.p=new Cy(720,[`iA`,`iB`],new gf({...wy,uniforms:this.u,vertexShader:`attribute vec4 iA,iB; varying vec2 q; varying vec4 vB; varying float vS; void main(){ q=position.xy*2.2; vB=iB; float c=cos(iA.z),s=sin(iA.z); vec2 r=q*vec2(1.,iB.y)*iA.w; r=vec2(c*r.x+s*r.y,-s*r.x+c*r.y); vS=iA.w; gl_Position=projectionMatrix*viewMatrix*vec4(iA.xy+r,.35,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB; varying float vS; uniform float uT,uSafe; ${uy}
      // vB: kind, stretch, hue, power
      void main(){ int k=int(vB.x+.5); vec2 p=q*vec2(1.,vB.y); float d=9.; vec3 rim=vec3(1.,.16,.045), core=vec3(1.,.93,.78); 
        if(k<6){ // enemy glass: white core, ember body, dark outline so it reads on anything
          if(k==0) d=length(p)-1.; else if(k==1){ vec2 a=abs(p); d=(a.x*2.6+a.y*.62-1.)*.36; rim=vec3(1.,.07,.16); } else if(k==2){ d=abs(length(p)-.82)-.30; rim=vec3(1.,.34,.03); } else if(k==3){ float t=clamp((p.y+1.5)/2.8,0.,1.); d=length(vec2(p.x,p.y-clamp(p.y,-.5,.9)*.6))-.95*sqrt(t*(1.05-t)*2.6)*.9; rim=vec3(1.,.10,.42); } else if(k==4){ vec2 a=abs(p); d=max(a.x*1.35+max(p.y,0.)*.45,abs(p.y)*.62)-.72+.18*step(0.,-p.y)*0.; d=max(d,(a.x*1.9-p.y*.45)-1.25); rim=vec3(.12,.55,1.); core=vec3(.93,.99,1.); } else { float s=abs(fract(atan(p.x,p.y)/6.2831853*4.+.5)-.5); d=length(p)*(1.+.9*s)-1.15; rim=vec3(1.,.52,.10); }
          if(uSafe>.5&&k!=4) rim=vec3(1.,.40,.0); float e=fwidth(d); float body=smoothstep(e,-e,d), dark=smoothstep(.52,.10,d), in1=smoothstep(-.12,-.46,d); if(k==2) in1=smoothstep(-.10,-.24,d); float glow=exp(-max(d,0.)*2.1)*.55*(.85+.15*sin(uT*14.)); vec3 c=rim*(1.9*body)+core*in1*3.4+rim*glow*(1.-body); float a=max(dark*.80,body); a=max(a,glow*.18); gl_FragColor=vec4(c,a)*vB.w; }
        else { // our light
          float y=clamp(p.y,-vB.y*.62,vB.y*.62); d=length(vec2(p.x,p.y-y)); float t=.5+.5*p.y/vB.y; vec3 c=vB.z<.5?vec3(1.,.70,.16):vB.z<1.5?vec3(1.,.22,.16):vB.z<2.5?vec3(.35,1.,.45):vB.z<3.5?vec3(.25,.50,1.):vB.z<4.5?vec3(.35,.80,1.):vB.z<5.5?vec3(1.,.42,.16):vec3(.45,1.,.62); float cr=exp(-d*d*30.), g=exp(-d*d*4.2)*(.45+.55*t); g=max(0.,g-.02); gl_FragColor=vec4((c*g*2.3+mix(c,vec3(1.),.55)*cr*2.6*(.4+.6*t))*vB.w,cr*.55*vB.w); }
      }`})),this.mesh=this.p.mesh,this.mesh.renderOrder=20}},Ey=class{constructor(e,t=900){this.max=t,this.d=Array.from({length:t},()=>({l:0})),this.i=0,this.live=0,this.p=new Cy(t,[`iA`,`iB`,`iC`],new gf({side:2,uniforms:{...yy,tex:{value:e}},vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q,vUv; varying vec3 vN,vP; varying vec4 vC; varying float vK; void main(){ q=position.xy; vec3 p=vec3(q,0.)*iA.w; vec3 ax=normalize(vec3(sin(iB.w*7.),cos(iB.w*11.),sin(iB.w*5.)+.2)); float a=iB.z,c=cos(a),s=sin(a); p=p*c+cross(ax,p)*s+ax*dot(ax,p)*(1.-c); vN=vec3(0.,0.,1.)*c+cross(ax,vec3(0.,0.,1.))*s+ax*ax.z*(1.-c); vUv=iB.xy+q*.022; vC=iC; vK=iB.w; vP=p+iA.xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`uniform sampler2D tex; varying vec2 q,vUv; varying vec3 vN,vP; varying vec4 vC; varying float vK; ${uy} ${dy} ${by} void main(){ float m=9.; for(int i=0;i<4;i++){ float a=vK*13.+float(i)*(1.25+.5*fract(vK*(3.+float(i)))); vec2 n=vec2(cos(a),sin(a)); m=min(m,(.35+.5*fract(vK*(7.+float(i)*3.)))-dot(q,n)); } if(m<0.||length(q)>1.) discard; vec3 t=vC.a>.5?vC.rgb:pow(texture2D(tex,vUv).rgb,vec3(2.2))*vC.rgb*1.6; vec3 V=normalize(cameraPosition-vP),N=normalize(vN); N*=sign(dot(N,V)); float edge=smoothstep(.10,.0,m); vec3 c; if(vC.a>.5){ float ice=step(1.8,vC.r+vC.g+vC.b); c=t*(envAt(N,5.)*1.0+uSunCol*(.10+.45*max(0.,dot(N,normalize(vec3(-.4,.8,.5))))))*(.75+.5*vn(q*4.+vK*9.)); c=mix(c,glassLit(t,0.,N,V,.05,0.),ice*.7); c*=1.-.35*edge*(1.-ice); } else { c=glassLit(t,0.,N,V,.10,0.); c+=edge*(t+.25)*.9; } gl_FragColor=vec4(c,1.); }`})),this.mesh=this.p.mesh}add(e,t,n,r,i,a,o,s,c,l=1,u=1,d=1,f=0,p=1.6,m=9,h=null){let g=this.d[this.i];this.i=(this.i+1)%this.max,g.x=e,g.y=t,g.z=n,g.vx=r,g.vy=i,g.vz=a,g.s=o,g.u=s,g.v=c,g.r=l,g.g=u,g.b=d,g.o=f,g.l=p,g.L=p,g.gr=m,g.a=Math.random()*6,g.w=(Math.random()-.5)*16,g.k=Math.random(),g.home=h}step(e,t){this.p.begin();for(let n of this.d)if(n.l>0){if(n.l-=e,n.home){let t=Math.min(1,(n.L-n.l)/n.L),r=t*t;n.vx*=1-e*1.2,n.vy*=1-e*1.2,n.x+=n.vx*e*(1-r),n.y+=n.vy*e*(1-r),n.x+=(n.home[0]-n.x)*r*e*7,n.y+=(n.home[1]-n.y)*r*e*7,n.z+=(n.home[2]-n.z)*r*e*7}else n.vy-=n.gr*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<t&&n.vy<0&&n.z>-1&&n.z<1&&(n.vy*=-.32,n.vx*=.6,n.w*=.5,n.y=t);n.a+=n.w*e;let r=Math.min(1,n.l*3);this.p.put(n.x,n.y,n.z,n.s*r,n.u,n.v,n.a,n.k,n.r,n.g,n.b,n.o)}this.p.end()}},e2=class{constructor(e=1300){this.max=e,this.d=Array.from({length:e},()=>({l:0})),this.i=0;let t=(t,n)=>new Cy(e,[`iA`,`iB`,`iC`],new gf({...wy,uniforms:{uT:{value:0}},vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q; varying vec4 vB,vC; void main(){ q=position.xy; vB=iB; vC=iC; float c=cos(iB.x),s=sin(iB.x); vec2 r=q*vec2(1.,iB.y)*iA.w; r=vec2(c*r.x+s*r.y,-s*r.x+c*r.y); gl_Position=projectionMatrix*viewMatrix*vec4(iA.xyz+vec3(r,0.),1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB,vC; ${uy} void main(){ ${t} }`,...n}));this.g=t(`float d=dot(q,q); float a=exp(-d*4.5)-.011; if(a<=0.) discard; gl_FragColor=vec4(vC.rgb*a*vC.a,0.);`),this.s=t(`float r=length(q); float n=fbm5(q*1.7+vB.z*17.)*.9+fbm3(q*4.+vB.z*9.)*.35; float a=smoothstep(1.,.15,r+(n-.55)*.9)*vC.a; if(a<.003) discard; float lit=.62+.55*(n-.4)+q.y*.18; gl_FragColor=vec4(vC.rgb*lit*a,a);`),this.r=t(`float r=length(q); float w=vB.z; float a=smoothstep(w,.0,abs(r-.86+w*.5))*vC.a; if(a<.003) discard; gl_FragColor=vec4(vC.rgb*a,0.);`),this.g.mesh.renderOrder=12,this.s.mesh.renderOrder=10,this.r.mesh.renderOrder=13,this.meshes=[this.g.mesh,this.s.mesh,this.r.mesh]}add(e,t,n,r,i,a,o,s,c,l,u,d=1,f={}){let p=this.d[this.i];this.i=(this.i+1)%this.max,p.k=e,p.x=t,p.y=n,p.z=r,p.vx=i,p.vy=a,p.s=o,p.l=p.L=s,p.r=c,p.g=l,p.b=u,p.a=d,p.gr=f.grav||0,p.dr=f.drag??1,p.gw=f.grow||0,p.st=f.stretch||0,p.rot=f.rot??Math.random()*6,p.sd=Math.random(),p.w=f.width||.2}step(e){this.g.begin(),this.s.begin(),this.r.begin();for(let t of this.d)if(t.l>0){t.l-=e,t.vy-=t.gr*e;let n=Math.exp(-t.dr*e);t.vx*=n,t.vy*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.s+=t.gw*e;let r=t.l/t.L;if(r<=0)continue;if(t.k===0){let e=Math.hypot(t.vx,t.vy);this.g.put(t.x,t.y,t.z,t.s,t.st?Math.atan2(t.vx,t.vy):0,1+t.st*e,0,0,t.r,t.g,t.b,t.a*r)}else t.k===1?this.s.put(t.x,t.y,t.z,t.s,t.rot,1,t.sd,0,t.r,t.g,t.b,t.a*r*Math.min(1,(1-r)*6)):this.r.put(t.x,t.y,t.z,t.s,0,1,t.w*r,0,t.r,t.g,t.b,t.a*r*r)}this.g.end(),this.s.end(),this.r.end()}},t2=class{constructor(e){let t=new Cm,n=new cf(1,1);t.setAttribute(`position`,n.attributes.position),t.setIndex(n.index);let r=new Float32Array(e*4);for(let t=0;t<e*4;t++)r[t]=Math.random();t.setAttribute(`iA`,new bu(r,4)),this.max=e,t.instanceCount=e,this.u={uT:{value:0},uWind:{value:.3},uW:{value:new ua(30,16,0,0)},uCol:{value:new G(1,1,1)},uRain:{value:0},uAmt:{value:1}},this.mesh=new ru(t,new gf({...wy,uniforms:this.u,vertexShader:`attribute vec4 iA; uniform float uT,uWind,uRain,uAmt; uniform vec4 uW; varying vec2 q; varying float vA; void main(){ q=position.xy*2.; float dep=iA.z*iA.z; float z=mix(6.,-34.,iA.z); float per=(20.-z)/20.; vec2 W=uW.xy*per*1.1; float sp=mix(1.3,2.6,iA.w)*(1.+uRain*7.); vec2 p=vec2(iA.x*W.x+uT*uWind*(3.+3.*iA.w)*(1.+uRain)+sin(uT*(.6+iA.w)+iA.y*40.)*.5*(1.-uRain),iA.y*W.y-uT*sp); p=mod(p,W)-W*vec2(.5,0.); float cy=5.47; p.y=cy+(p.y-cy*per); float s=mix(.028,.055,iA.w)*(1.+dep*.8); vec2 r=position.xy*s*2.; if(uRain>.5){ r=vec2(position.x*.012,position.y*.75); float a=-uWind*.45; r=vec2(cos(a)*r.x+sin(a)*r.y,-sin(a)*r.x+cos(a)*r.y); } vA=step(iA.x*.37+iA.w*.63,uAmt)*mix(.75,.35,iA.z)*(iA.z<.12?.35:1.); if(iA.z<.12) r*=2.4; gl_Position=projectionMatrix*viewMatrix*vec4(p+r,z,1.); }`,fragmentShader:`varying vec2 q; varying float vA; uniform vec3 uCol; void main(){ float a=smoothstep(1.,.2,length(q))*vA; if(a<.01) discard; gl_FragColor=vec4(uCol*a,a*.75); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}};new Int32Array(new Float64Array(1).buffer);function n2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function r2(e){let t=new Map,n=new Map,r=e.clone();return i2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function i2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)i2(e.children[r],t.children[r],n)}var a2=class extends Sp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new d2(e)}),this.register(function(e){return new f2(e)}),this.register(function(e){return new p2(e)}),this.register(function(e){return new S2(e)}),this.register(function(e){return new C2(e)}),this.register(function(e){return new w2(e)}),this.register(function(e){return new h2(e)}),this.register(function(e){return new g2(e)}),this.register(function(e){return new _2(e)}),this.register(function(e){return new v2(e)}),this.register(function(e){return new u2(e)}),this.register(function(e){return new y2(e)}),this.register(function(e){return new m2(e)}),this.register(function(e){return new x2(e)}),this.register(function(e){return new b2(e)}),this.register(function(e){return new c2(e)}),this.register(function(e){return new T2(e,Z.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new T2(e,Z.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new E2(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Sm.extractUrlBase(e);a=Sm.resolveURL(t,this.path)}else a=Sm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Tp(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===e4){try{a[Z.KHR_BINARY_GLTF]=new r4(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new e3(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Z.KHR_MATERIALS_UNLIT:a[t]=new l2;break;case Z.KHR_DRACO_MESH_COMPRESSION:a[t]=new i4(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:a[t]=new a4;break;case Z.KHR_MESH_QUANTIZATION:a[t]=new o4;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function o2(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function s2(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Z={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},c2=class{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],xr);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new xm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new vm(s),o.distance=c;break;case`spot`:o=new gm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),x4(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},l2=class{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return fl}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],xr),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,br))}return Promise.all(r)}},u2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},d2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},f2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},p2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},m2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},h2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],xr)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,br)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},g2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},_2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],xr),Promise.all(r)}},v2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},y2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],xr),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,br)),Promise.all(r)}},b2=class{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},x2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return s2(this.parser,e,this.name)===null?null:yf}extendMaterialParams(e,t){let n=s2(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},S2=class{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},C2=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},w2=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},T2=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},E2=class{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==u4.TRIANGLES&&e.mode!==u4.TRIANGLE_STRIP&&e.mode!==u4.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new bi,s=new G(1,1,1),c=new td(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new bu(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Cc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new bu(t.array,t.itemSize,t.normalized))}_o.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},e4=`glTF`,t4=12,n4={JSON:0x4e4f534a,BIN:5130562},r4=class{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,t4),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==e4)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-t4,i=new DataView(e,t4),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===n4.JSON){let r=new Uint8Array(e,t4+a,t);this.content=n.decode(r)}else if(r===n4.BIN){let n=t4+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},i4=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=h4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=h4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=d4[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,xr,n)})})}},a4=class{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},o4=class{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}},s4=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},c4=new bi,l4=class extends s4{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return c4.fromArray(i).normalize().toArray(i),i}},u4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},d4={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},f4={9728:B,9729:nt,9984:et,9985:rt,9986:tt,9987:it},p4={33071:Ee,33648:z,10497:Te},m4={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},h4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},g4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},_4={CUBICSPLINE:void 0,LINEAR:fr,STEP:dr},v4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function y4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new vf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function b4(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function x4(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function S4(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function C4(e){let t,n=e.extensions&&e.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+w4(n.attributes):e.indices+`:`+w4(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+w4(e.targets[n]);return t}function w4(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function T4(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var E4=new q,e3=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new o2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new tm(this.options.manager):new Tm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return b4(i,a,r),x4(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Sm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=m4[r.type],t=d4[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new oc(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=m4[r.type],o=d4[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new wc(f,u/s),t.cache.add(n,c)),p=new el(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new oc(f,a,d);if(r.sparse!==void 0){let t=m4.SCALAR,n=d4[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new oc(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=f4[n.magFilter]||1006,t.minFilter=f4[n.minFilter]||1008,t.wrapS=p4[n.wrapS]||1e3,t.wrapT=p4[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new la(e);t.needsUpdate=!0,n(t)}),t.load(Sm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),x4(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Z.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Sd,ol.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new cd,ol.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return vf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Z.KHR_MATERIALS_UNLIT]){let e=r[Z.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],xr),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,br)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||v4.OPAQUE;if(l===v4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===v4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==fl&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==fl&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==fl){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],xr)}return i.emissiveTexture!==void 0&&a!==fl&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,br)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),x4(n,i),t.associations.set(n,{materials:e}),i.extensions&&b4(r,n,i),n})}createUniqueName(e){let t=fh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return t3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=C4(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?i(o):t3(new Cc,o,t),o.mode===u4.TRIANGLE_STRIP?e=e.then(e=>n2(e,1)):o.mode===u4.TRIANGLE_FAN&&(e=e.then(e=>n2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?y4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===u4.TRIANGLES||u.mode===u4.TRIANGLE_STRIP||u.mode===u4.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new mu(l,f):new ru(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===u4.LINES)d=new bd(l,f);else if(u.mode===u4.LINE_STRIP)d=new gd(l,f);else if(u.mode===u4.LINE_LOOP)d=new xd(l,f);else if(u.mode===u4.POINTS)d=new ef(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&S4(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),x4(d,i),u.extensions&&b4(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&b4(r,c[0],i),c[0];let l=new vo;i.extensions&&b4(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new mm(yi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ym(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),x4(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new q;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new yu(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new _p(i,void 0,l);return x4(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,E4)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new hu:t.length>1?new vo:t.length===1?t[0]:new _o)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),x4(o,i),i.extensions&&b4(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new vo;n.name&&(i.name=r.createUniqueName(n.name)),x4(i,n),n.extensions&&b4(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(r2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ol||e instanceof la)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(g4[i.path]===g4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),g4[i.path]){case g4.weights:c=fp;break;case g4.rotation:c=mp;break;case g4.translation:case g4.scale:c=gp;break;default:c=n.itemSize===1?fp:gp}let u=r.interpolation===void 0?fr:_4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+g4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=T4(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof mp?l4:s4)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=h4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Ei.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ei.workingColorSpace}" not supported.`),x4(e,t),function(e,t,n){let r=t.attributes,i=new ms;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=T4(d4[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=T4(d4[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new pc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var n3=new tm,r3={n:0,d:0};function i3(e,t={}){return r3.n++,new Promise((n,r)=>n3.load(`./`+e,e=>{r3.d++,e.colorSpace=t.srgb?br:``,t.repeat&&(e.wrapS=e.wrapT=Te),e.anisotropy=t.an||4,e.generateMipmaps=t.mips!==!1,e.minFilter=t.mips===!1?nt:it,n(e)},void 0,()=>{r3.d++,r(Error(`missing `+e))}))}async function a3(){r3.n++;let e=await new a2().loadAsync(`./models/kit.glb`);r3.d++;let t={};for(let n of e.scene.children){let e=[];n.traverse(t=>{t.isMesh&&e.push({geo:t.geometry,mat:t.material.name})}),t[n.name]=e}let n={};await Promise.all([`brass`,`iron`,`steel`,`lead`,`oak`,`oakdark`,`granite`,`limestone`,`snow`,`ice`,`hullplate`,`rope`,`plush`,`knit`,`oilskin`].map(async e=>{let[t,r,i]=await Promise.all([i3(`tex/t_${e}_c.webp`,{srgb:!0,repeat:!0}),i3(`tex/t_${e}_n.webp`,{repeat:!0}),i3(`tex/t_${e}_r.webp`,{repeat:!0})]);n[e]={c:t,m:r,r:i}}));let r=(e,t={})=>{let r=n[e],i=new vf({map:r.c,normalMap:r.m,roughnessMap:r.r,roughness:1,metalness:0,...t});return i.name=e,i},i={brass:r(`brass`,{metalness:1}),iron:r(`iron`,{metalness:.85}),steel:r(`steel`,{metalness:1}),lead:r(`lead`,{metalness:.9}),oak:r(`oak`),oakdark:r(`oakdark`),granite:r(`granite`),limestone:r(`limestone`),snow:r(`snow`),ice:new yf({map:n.ice.c,normalMap:n.ice.m,roughnessMap:n.ice.r,roughness:.8,metalness:0,clearcoat:.7,clearcoatRoughness:.1,emissive:2781071,emissiveIntensity:.22,emissiveMap:n.ice.c}),hullplate:r(`hullplate`,{metalness:.5}),rope:r(`rope`),rubber:new vf({color:1184274,roughness:.7}),lampglass:new vf({color:3348998,emissive:0xffa546,emissiveIntensity:7,roughness:.2}),flame:new vf({color:0,emissive:0xffc060,emissiveIntensity:16}),secretglass:new vf({color:2109498,emissive:0xffb050,emissiveIntensity:.3,roughness:.1}),lens:new yf({color:0xe8fff2,roughness:.04,metalness:0,clearcoat:1,transparent:!0,opacity:.62,emissive:0xffc870,emissiveIntensity:.55,side:2,depthWrite:!1}),pick:new yf({color:0xffffff,roughness:.05,clearcoat:1,transparent:!0,opacity:.85,emissive:0xffffff,emissiveIntensity:1.2}),gogglass:new yf({color:4026246,roughness:.04,clearcoat:1}),eye:new yf({color:525832,roughness:.05,clearcoat:1,emissive:0xff6a20,emissiveIntensity:.25}),button:new yf({vertexColors:!0,roughness:.08,clearcoat:1}),bead:new yf({color:0xffffff,roughness:.06,clearcoat:1,emissive:0xffffff,emissiveIntensity:0}),segglass:new yf({color:9431232,roughness:.08,clearcoat:1,emissive:3130762,emissiveIntensity:.7,flatShading:!0}),oil:new yf({vertexColors:!0,normalMap:n.oilskin.m,roughnessMap:n.oilskin.r,roughness:1,clearcoat:.55,clearcoatRoughness:.25}),velvet:new yf({vertexColors:!0,normalMap:n.plush.m,roughness:.9,sheen:1,sheenRoughness:.4,sheenColor:new J(.5,.3,.7)}),boot:new yf({vertexColors:!0,roughness:.35,clearcoat:.4}),felt:new yf({vertexColors:!0,map:n.plush.c,normalMap:n.plush.m,roughness:.95,sheen:.6,sheenColor:new J(.5,.5,.5)}),knit:new yf({vertexColors:!0,map:n.knit.c,normalMap:n.knit.m,roughness:.95,sheen:.6,sheenColor:new J(.4,.4,.4)}),fur:new yf({vertexColors:!0,map:n.plush.c,normalMap:n.plush.m,roughness:.95,sheen:1,sheenRoughness:.5,sheenColor:new J(.55,.45,.4)}),strap:new vf({color:3875864,roughness:.6})};return i.ice.normalScale.set(1.4,1.4),i.bead.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
#ifdef USE_INSTANCING_COLOR
 totalEmissiveRadiance = vColor.rgb*vColor.rgb*1.5; diffuseColor.rgb*=.4;
#endif`)},{K:t,M:i,T:n}}function o3(e,t,n={}){let r=new vo;r.name=t;for(let i of e.K[t]){let t=new ru(i.geo,n[i.mat]||e.M[i.mat]||e.M.iron);t.name=i.mat,r.add(t)}return r}function s3(e,t,n,r,i=1){let a=new Cm;a.index=t.index;for(let e of[`position`,`normal`,`uv`,`color`])a.setAttribute(e,t.attributes[e]);let o=new Float32Array(n);for(let e=0;e<n;e++)o[e]=(e+1)/n;a.setAttribute(`aS`,new bu(o,1)),a.instanceCount=n;let s=new yf({vertexColors:!0,roughness:.85,sheen:1,sheenColor:new J(.6,.5,.45),sheenRoughness:.4});s.onBeforeCompile=t=>{t.uniforms.uL={value:r},t.uniforms.uTm=e.time,t.vertexShader=`attribute float aS; varying float vS; varying vec2 vU; uniform float uL,uTm;
`+t.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed=position+normal*aS*uL+vec3(sin(uTm*3.+position.y*9.)*.12,-.55,cos(uTm*2.3+position.x*8.)*.10)*aS*aS*uL; vS=aS; vU=uv*${i.toFixed(1)};`),t.fragmentShader=`varying float vS; varying vec2 vU; float hh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 vec2 c=vU*52.,i=floor(c),f=fract(c)-.5; float h=hh(i); if(length(f+(vec2(hh(i+3.),hh(i+9.))-.5)*.4)>.62*(1.-vS*.85)*(.5+h)||h<vS*.55) discard; diffuseColor.rgb*=.50+.72*vS+.25*(h-.5);`)};let c=new ru(a,s);return c.frustumCulled=!1,c}var c3=class{constructor(e,t,n){this.max=n,this.m=e.K[t].map(t=>{let r=new td(t.geo,t.mat===`bead`?e.M.bead:e.M[t.mat],n);return r.frustumCulled=!1,r.instanceMatrix.setUsage(Er),t.mat===`bead`&&(r.setColorAt(0,new J(1,1,1)),r.instanceColor.setUsage(Er)),r}),this.n=0}begin(){this.n=0}add(e,t){if(!(this.n>=this.max)){for(let n of this.m)n.setMatrixAt(this.n,e),n.instanceColor&&n.setColorAt(this.n,t);this.n++}}end(){for(let e of this.m)e.count=this.n,e.visible=this.n>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};async function l3(e,t){let n=await i3(t,{});n.wrapS=Te;let r=n.image,i=document.createElement(`canvas`);i.width=r.width,i.height=r.height;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(r,0,0);let o=a.getImageData(0,0,i.width,i.height).data,s=i.width,c=i.height,l=new Float32Array(s*c*4),u=new Float32Array(256);for(let e=0;e<256;e++){let t=(e/255)**2.2;u[e]=t/(1-Math.min(t,.975))}for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=((c-1-e)*s+((t+s/4)%s|0))*4,r=(e*s+t)*4;l[r]=u[o[n]],l[r+1]=u[o[n+1]],l[r+2]=u[o[n+2]],l[r+3]=1}let d=new gu(l,s,c,bt,dt);d.mapping=303,d.minFilter=d.magFilter=nt,d.needsUpdate=!0;let f=new gg(e),p=f.fromEquirectangular(d);return f.dispose(),d.dispose(),{flat:n,pm:p.texture}}var u3=[`pane`,`lancet`,`shutter`,`censer`,`diptych`,`rime`,`prism`,`gleaner`,`mirror`,`cinder`,`mote`,`foreman`,`oldrime`,`sister`],d3=JSON.parse(`[{"c":"#D8281C","p":[[-0.0458,-0.1481],[-0.0602,-0.1691],[-0.0713,-0.1911],[-0.0803,-0.2139],[-0.0863,-0.2378],[-0.0883,-0.2631],[-0.0856,-0.2896],[-0.0772,-0.3173],[-0.0621,-0.3455],[-0.039,-0.3735],[0.0,-0.415],[0.039,-0.3735],[0.0621,-0.3455],[0.0772,-0.3173],[0.0856,-0.2896],[0.0883,-0.2631],[0.0863,-0.2378],[0.0803,-0.2139],[0.0713,-0.1911],[0.0602,-0.1691],[0.0458,-0.1481]]},{"c":"#F2A71B","p":[[0.0723,-0.1371],[0.077,-0.1622],[0.0847,-0.1856],[0.0945,-0.2081],[0.1072,-0.2292],[0.1236,-0.2485],[0.1443,-0.2653],[0.1698,-0.2789],[0.2004,-0.2882],[0.2365,-0.2917],[0.2934,-0.2934],[0.2917,-0.2365],[0.2882,-0.2004],[0.2789,-0.1698],[0.2653,-0.1443],[0.2485,-0.1236],[0.2292,-0.1072],[0.2081,-0.0945],[0.1856,-0.0847],[0.1622,-0.077],[0.1371,-0.0723]]},{"c":"#D8281C","p":[[0.1481,-0.0458],[0.1691,-0.0602],[0.1911,-0.0713],[0.2139,-0.0803],[0.2378,-0.0863],[0.2631,-0.0883],[0.2896,-0.0856],[0.3173,-0.0772],[0.3455,-0.0621],[0.3735,-0.039],[0.415,0.0],[0.3735,0.039],[0.3455,0.0621],[0.3173,0.0772],[0.2896,0.0856],[0.2631,0.0883],[0.2378,0.0863],[0.2139,0.0803],[0.1911,0.0713],[0.1691,0.0602],[0.1481,0.0458]]},{"c":"#F2A71B","p":[[0.1371,0.0723],[0.1622,0.077],[0.1856,0.0847],[0.2081,0.0945],[0.2292,0.1072],[0.2485,0.1236],[0.2653,0.1443],[0.2789,0.1698],[0.2882,0.2004],[0.2917,0.2365],[0.2934,0.2934],[0.2365,0.2917],[0.2004,0.2882],[0.1698,0.2789],[0.1443,0.2653],[0.1236,0.2485],[0.1072,0.2292],[0.0945,0.2081],[0.0847,0.1856],[0.077,0.1622],[0.0723,0.1371]]},{"c":"#D8281C","p":[[0.0458,0.1481],[0.0602,0.1691],[0.0713,0.1911],[0.0803,0.2139],[0.0863,0.2378],[0.0883,0.2631],[0.0856,0.2896],[0.0772,0.3173],[0.0621,0.3455],[0.039,0.3735],[0.0,0.415],[-0.039,0.3735],[-0.0621,0.3455],[-0.0772,0.3173],[-0.0856,0.2896],[-0.0883,0.2631],[-0.0863,0.2378],[-0.0803,0.2139],[-0.0713,0.1911],[-0.0602,0.1691],[-0.0458,0.1481]]},{"c":"#F2A71B","p":[[-0.0723,0.1371],[-0.077,0.1622],[-0.0847,0.1856],[-0.0945,0.2081],[-0.1072,0.2292],[-0.1236,0.2485],[-0.1443,0.2653],[-0.1698,0.2789],[-0.2004,0.2882],[-0.2365,0.2917],[-0.2934,0.2934],[-0.2917,0.2365],[-0.2882,0.2004],[-0.2789,0.1698],[-0.2653,0.1443],[-0.2485,0.1236],[-0.2292,0.1072],[-0.2081,0.0945],[-0.1856,0.0847],[-0.1622,0.077],[-0.1371,0.0723]]},{"c":"#D8281C","p":[[-0.1481,0.0458],[-0.1691,0.0602],[-0.1911,0.0713],[-0.2139,0.0803],[-0.2378,0.0863],[-0.2631,0.0883],[-0.2896,0.0856],[-0.3173,0.0772],[-0.3455,0.0621],[-0.3735,0.039],[-0.415,0.0],[-0.3735,-0.039],[-0.3455,-0.0621],[-0.3173,-0.0772],[-0.2896,-0.0856],[-0.2631,-0.0883],[-0.2378,-0.0863],[-0.2139,-0.0803],[-0.1911,-0.0713],[-0.1691,-0.0602],[-0.1481,-0.0458]]},{"c":"#F2A71B","p":[[-0.1371,-0.0723],[-0.1622,-0.077],[-0.1856,-0.0847],[-0.2081,-0.0945],[-0.2292,-0.1072],[-0.2485,-0.1236],[-0.2653,-0.1443],[-0.2789,-0.1698],[-0.2882,-0.2004],[-0.2917,-0.2365],[-0.2934,-0.2934],[-0.2365,-0.2917],[-0.2004,-0.2882],[-0.1698,-0.2789],[-0.1443,-0.2653],[-0.1236,-0.2485],[-0.1072,-0.2292],[-0.0945,-0.2081],[-0.0847,-0.1856],[-0.077,-0.1622],[-0.0723,-0.1371]]},{"c":"#7A35C8","p":[[0.1014,-0.2448],[0.083,-0.3503],[0.0412,-0.4431],[0.1818,-0.4388],[0.2842,-0.3424],[0.189,-0.3064]]},{"c":"#1C5FD6","p":[[0.2448,-0.1014],[0.3064,-0.189],[0.3424,-0.2842],[0.4388,-0.1818],[0.4431,-0.0412],[0.3503,-0.083]]},{"c":"#7A35C8","p":[[0.2448,0.1014],[0.3503,0.083],[0.4431,0.0412],[0.4388,0.1818],[0.3424,0.2842],[0.3064,0.189]]},{"c":"#1C5FD6","p":[[0.1014,0.2448],[0.189,0.3064],[0.2842,0.3424],[0.1818,0.4388],[0.0412,0.4431],[0.083,0.3503]]},{"c":"#7A35C8","p":[[-0.1014,0.2448],[-0.083,0.3503],[-0.0412,0.4431],[-0.1818,0.4388],[-0.2842,0.3424],[-0.189,0.3064]]},{"c":"#1C5FD6","p":[[-0.2448,0.1014],[-0.3064,0.189],[-0.3424,0.2842],[-0.4388,0.1818],[-0.4431,0.0412],[-0.3503,0.083]]},{"c":"#7A35C8","p":[[-0.2448,-0.1014],[-0.3503,-0.083],[-0.4431,-0.0412],[-0.4388,-0.1818],[-0.3424,-0.2842],[-0.3064,-0.189]]},{"c":"#1C5FD6","p":[[-0.1014,-0.2448],[-0.189,-0.3064],[-0.2842,-0.3424],[-0.1818,-0.4388],[-0.0412,-0.4431],[-0.083,-0.3503]]},{"c":"#4FB6F0","p":[[0.118,-0.585],[0.1109,-0.5446],[0.0904,-0.5092],[0.059,-0.4828],[0.0205,-0.4688],[-0.0205,-0.4688],[-0.059,-0.4828],[-0.0904,-0.5092],[-0.1109,-0.5446],[-0.118,-0.585],[-0.1109,-0.6254],[-0.0904,-0.6608],[-0.059,-0.6872],[-0.0205,-0.7012],[0.0205,-0.7012],[0.059,-0.6872],[0.0904,-0.6608],[0.1109,-0.6254]]},{"c":"#0FA58C","p":[[0.5317,-0.4137],[0.5245,-0.3733],[0.5041,-0.3378],[0.4727,-0.3115],[0.4341,-0.2975],[0.3932,-0.2975],[0.3547,-0.3115],[0.3233,-0.3378],[0.3028,-0.3733],[0.2957,-0.4137],[0.3028,-0.454],[0.3233,-0.4895],[0.3547,-0.5158],[0.3932,-0.5299],[0.4341,-0.5299],[0.4727,-0.5158],[0.5041,-0.4895],[0.5245,-0.454]]},{"c":"#4FB6F0","p":[[0.703,0.0],[0.6959,0.0404],[0.6754,0.0758],[0.644,0.1022],[0.6055,0.1162],[0.5645,0.1162],[0.526,0.1022],[0.4946,0.0758],[0.4741,0.0404],[0.467,0.0],[0.4741,-0.0404],[0.4946,-0.0758],[0.526,-0.1022],[0.5645,-0.1162],[0.6055,-0.1162],[0.644,-0.1022],[0.6754,-0.0758],[0.6959,-0.0404]]},{"c":"#0FA58C","p":[[0.5317,0.4137],[0.5245,0.454],[0.5041,0.4895],[0.4727,0.5158],[0.4341,0.5299],[0.3932,0.5299],[0.3547,0.5158],[0.3233,0.4895],[0.3028,0.454],[0.2957,0.4137],[0.3028,0.3733],[0.3233,0.3378],[0.3547,0.3115],[0.3932,0.2975],[0.4341,0.2975],[0.4727,0.3115],[0.5041,0.3378],[0.5245,0.3733]]},{"c":"#4FB6F0","p":[[0.118,0.585],[0.1109,0.6254],[0.0904,0.6608],[0.059,0.6872],[0.0205,0.7012],[-0.0205,0.7012],[-0.059,0.6872],[-0.0904,0.6608],[-0.1109,0.6254],[-0.118,0.585],[-0.1109,0.5446],[-0.0904,0.5092],[-0.059,0.4828],[-0.0205,0.4688],[0.0205,0.4688],[0.059,0.4828],[0.0904,0.5092],[0.1109,0.5446]]},{"c":"#0FA58C","p":[[-0.2957,0.4137],[-0.3028,0.454],[-0.3233,0.4895],[-0.3547,0.5158],[-0.3932,0.5299],[-0.4341,0.5299],[-0.4727,0.5158],[-0.5041,0.4895],[-0.5245,0.454],[-0.5317,0.4137],[-0.5245,0.3733],[-0.5041,0.3378],[-0.4727,0.3115],[-0.4341,0.2975],[-0.3932,0.2975],[-0.3547,0.3115],[-0.3233,0.3378],[-0.3028,0.3733]]},{"c":"#4FB6F0","p":[[-0.467,0.0],[-0.4741,0.0404],[-0.4946,0.0758],[-0.526,0.1022],[-0.5645,0.1162],[-0.6055,0.1162],[-0.644,0.1022],[-0.6754,0.0758],[-0.6959,0.0404],[-0.703,0.0],[-0.6959,-0.0404],[-0.6754,-0.0758],[-0.644,-0.1022],[-0.6055,-0.1162],[-0.5645,-0.1162],[-0.526,-0.1022],[-0.4946,-0.0758],[-0.4741,-0.0404]]},{"c":"#0FA58C","p":[[-0.2957,-0.4137],[-0.3028,-0.3733],[-0.3233,-0.3378],[-0.3547,-0.3115],[-0.3932,-0.2975],[-0.4341,-0.2975],[-0.4727,-0.3115],[-0.5041,-0.3378],[-0.5245,-0.3733],[-0.5317,-0.4137],[-0.5245,-0.454],[-0.5041,-0.4895],[-0.4727,-0.5158],[-0.4341,-0.5299],[-0.3932,-0.5299],[-0.3547,-0.5158],[-0.3233,-0.4895],[-0.3028,-0.454]]},{"c":"#F0643C","p":[[0.1051,-0.6637],[0.0407,-0.7389],[0.0223,-0.9447],[0.063,-0.9429],[0.1037,-0.9393],[0.1442,-0.9339],[0.1844,-0.9268],[0.2242,-0.918],[0.2636,-0.9075],[0.3026,-0.8952],[0.341,-0.8813],[0.2452,-0.6982],[0.1569,-0.6534]]},{"c":"#FFE14D","p":[[0.3511,-0.573],[0.3203,-0.6671],[0.3821,-0.8643],[0.4191,-0.847],[0.4553,-0.8281],[0.4906,-0.8077],[0.525,-0.7857],[0.5585,-0.7623],[0.5909,-0.7375],[0.6222,-0.7113],[0.6523,-0.6838],[0.4937,-0.5512],[0.395,-0.5437]]},{"c":"#E2487F","p":[[0.5437,-0.395],[0.5512,-0.4937],[0.6838,-0.6523],[0.7113,-0.6222],[0.7375,-0.5909],[0.7623,-0.5585],[0.7857,-0.525],[0.8077,-0.4906],[0.8281,-0.4553],[0.847,-0.4191],[0.8643,-0.3821],[0.6671,-0.3203],[0.573,-0.3511]]},{"c":"#1C5FD6","p":[[0.6534,-0.1569],[0.6982,-0.2452],[0.8813,-0.341],[0.8952,-0.3026],[0.9075,-0.2636],[0.918,-0.2242],[0.9268,-0.1844],[0.9339,-0.1442],[0.9393,-0.1037],[0.9429,-0.063],[0.9447,-0.0223],[0.7389,-0.0407],[0.6637,-0.1051]]},{"c":"#F0643C","p":[[0.6637,0.1051],[0.7389,0.0407],[0.9447,0.0223],[0.9429,0.063],[0.9393,0.1037],[0.9339,0.1442],[0.9268,0.1844],[0.918,0.2242],[0.9075,0.2636],[0.8952,0.3026],[0.8813,0.341],[0.6982,0.2452],[0.6534,0.1569]]},{"c":"#FFE14D","p":[[0.573,0.3511],[0.6671,0.3203],[0.8643,0.3821],[0.847,0.4191],[0.8281,0.4553],[0.8077,0.4906],[0.7857,0.525],[0.7623,0.5585],[0.7375,0.5909],[0.7113,0.6222],[0.6838,0.6523],[0.5512,0.4937],[0.5437,0.395]]},{"c":"#E2487F","p":[[0.395,0.5437],[0.4937,0.5512],[0.6523,0.6838],[0.6222,0.7113],[0.5909,0.7375],[0.5585,0.7623],[0.525,0.7857],[0.4906,0.8077],[0.4553,0.8281],[0.4191,0.847],[0.3821,0.8643],[0.3203,0.6671],[0.3511,0.573]]},{"c":"#1C5FD6","p":[[0.1569,0.6534],[0.2452,0.6982],[0.341,0.8813],[0.3026,0.8952],[0.2636,0.9075],[0.2242,0.918],[0.1844,0.9268],[0.1442,0.9339],[0.1037,0.9393],[0.063,0.9429],[0.0223,0.9447],[0.0407,0.7389],[0.1051,0.6637]]},{"c":"#F0643C","p":[[-0.1051,0.6637],[-0.0407,0.7389],[-0.0223,0.9447],[-0.063,0.9429],[-0.1037,0.9393],[-0.1442,0.9339],[-0.1844,0.9268],[-0.2242,0.918],[-0.2636,0.9075],[-0.3026,0.8952],[-0.341,0.8813],[-0.2452,0.6982],[-0.1569,0.6534]]},{"c":"#FFE14D","p":[[-0.3511,0.573],[-0.3203,0.6671],[-0.3821,0.8643],[-0.4191,0.847],[-0.4553,0.8281],[-0.4906,0.8077],[-0.525,0.7857],[-0.5585,0.7623],[-0.5909,0.7375],[-0.6222,0.7113],[-0.6523,0.6838],[-0.4937,0.5512],[-0.395,0.5437]]},{"c":"#E2487F","p":[[-0.5437,0.395],[-0.5512,0.4937],[-0.6838,0.6523],[-0.7113,0.6222],[-0.7375,0.5909],[-0.7623,0.5585],[-0.7857,0.525],[-0.8077,0.4906],[-0.8281,0.4553],[-0.847,0.4191],[-0.8643,0.3821],[-0.6671,0.3203],[-0.573,0.3511]]},{"c":"#1C5FD6","p":[[-0.6534,0.1569],[-0.6982,0.2452],[-0.8813,0.341],[-0.8952,0.3026],[-0.9075,0.2636],[-0.918,0.2242],[-0.9268,0.1844],[-0.9339,0.1442],[-0.9393,0.1037],[-0.9429,0.063],[-0.9447,0.0223],[-0.7389,0.0407],[-0.6637,0.1051]]},{"c":"#F0643C","p":[[-0.6637,-0.1051],[-0.7389,-0.0407],[-0.9447,-0.0223],[-0.9429,-0.063],[-0.9393,-0.1037],[-0.9339,-0.1442],[-0.9268,-0.1844],[-0.918,-0.2242],[-0.9075,-0.2636],[-0.8952,-0.3026],[-0.8813,-0.341],[-0.6982,-0.2452],[-0.6534,-0.1569]]},{"c":"#FFE14D","p":[[-0.573,-0.3511],[-0.6671,-0.3203],[-0.8643,-0.3821],[-0.847,-0.4191],[-0.8281,-0.4553],[-0.8077,-0.4906],[-0.7857,-0.525],[-0.7623,-0.5585],[-0.7375,-0.5909],[-0.7113,-0.6222],[-0.6838,-0.6523],[-0.5512,-0.4937],[-0.5437,-0.395]]},{"c":"#E2487F","p":[[-0.395,-0.5437],[-0.4937,-0.5512],[-0.6523,-0.6838],[-0.6222,-0.7113],[-0.5909,-0.7375],[-0.5585,-0.7623],[-0.525,-0.7857],[-0.4906,-0.8077],[-0.4553,-0.8281],[-0.4191,-0.847],[-0.3821,-0.8643],[-0.3203,-0.6671],[-0.3511,-0.573]]},{"c":"#1C5FD6","p":[[-0.1569,-0.6534],[-0.2452,-0.6982],[-0.341,-0.8813],[-0.3026,-0.8952],[-0.2636,-0.9075],[-0.2242,-0.918],[-0.1844,-0.9268],[-0.1442,-0.9339],[-0.1037,-0.9393],[-0.063,-0.9429],[-0.0223,-0.9447],[-0.0407,-0.7389],[-0.1051,-0.6637]]}]`),f3=I.cartScale,{sin:Q,cos:p3,PI:m3,min:h3,max:g3,abs:_3,floor:v3,hypot:y3,random:b3}=Math,x3=m3*2,S3=(e,t,n)=>e<t?t:e>n?n:e,C3=(e,t,n)=>e+(t-e)*n,w3=e=>(e=S3(e,0,1))*e*(3-2*e),$=(e,t)=>e+(t-e)*b3(),T3=Object.fromEntries(u3.map((e,t)=>[e,t])),E3=new G,e6=new bi,t6=new q,n6=new G,r6=new wa,i6=new J,a6={quay:[.66,.42],chapel:[.5,.62],icearch:[.5,.84],blacksea:[.66,.32],lantern:[.5,.92]},o6={quay:`wall_quay`,chapel:`wall_chapel`,icearch:`wall_icearch`,blacksea:`wall_blacksea`,lantern:`wall_lantern`,title:`wall_quay`},s6={quay:`granite`,chapel:`limestone`,icearch:`granite`,blacksea:`hullplate`,lantern:`oak`,title:`granite`},c6=class{constructor(e){this.stage=new hy(e),this.t=0,this.bd=new vy,this.plates={},this.shake=0,this.hurt=0,this.flash=0,this.white=0,this.opt={shake:1,flash:1,safe:0,core:1,dim:1},this.zone=null,this.mix=0,this.crashT=-1,this.camx=0,this.home=null,this.heal=0}async load(e,t){this.q=e;let n=this.stage;n.setQuality(e);let r=setInterval(()=>t&&t(r3.d/g3(r3.n,60)),80),i=e===`low`?`_half`:``,a=a3(),[o,s,c,l,u,d,...f]=await Promise.all([i3(`tex/wings${i}.webp`,{an:8}),i3(`tex/wings_n.webp`,{an:4}),i3(`tex/rose.webp`,{an:8}),i3(`tex/rose_n.webp`),i3(`tex/panes.webp`,{an:8}),i3(`tex/panes_n.webp`),...[`saltwing`,`choir`,`emperor`,`kite`].flatMap(e=>[i3(`tex/b_${e}.webp`,{an:8}),i3(`tex/b_${e}_n.webp`)])]),p=this.kit=await a;p.time={value:0},clearInterval(r);let m=n.scene;m.add(this.bd.mesh),this.sun=new xm(0xffffff,2),m.add(this.sun,this.sun.target),this.sun.castShadow=e!==`low`,this.sun.shadow.mapSize.set(1024,1024);let h=this.sun.shadow.camera;h.left=-4,h.right=4,h.top=4,h.bottom=-4,h.near=1,h.far=40,this.sun.shadow.bias=-.002,this.sun.shadow.normalBias=.02,n.r.shadowMap.enabled=e!==`low`,n.r.shadowMap.type=1,this.key=new xm(0xffffff,1.2),this.key.position.set(-4,9,12),m.add(this.key),this.gunL=new vm(0xffd070,0,9,1.6),this.boomL=new vm(0xffa050,0,14,1.4),m.add(this.gunL,this.boomL),this.wm=xy(o,s,{cells:4}),n.q.msaa||(this.wm.alphaToCoverage=!1),this.wings=new Sy(this.wm,260),m.add(this.wings.mesh),this.bw={},[`saltwing`,`choir`,`emperor`,`kite`].forEach((e,t)=>{let n=xy(f[t*2],f[t*2+1]);this.bw[e]=new Sy(n,8,20),m.add(this.bw[e].mesh)}),this.rose=function(e,t,n){let r=[],i=[],a=[],o=[],s=(e,t)=>{let n=r.length/3,s=e.reduce((e,t)=>e+t[0],0)/e.length,c=e.reduce((e,t)=>e+t[1],0)/e.length,l=(e,n)=>{let o=s+(e-s)*1.045,l=c+(n-c)*1.045;r.push(o-s,-(l-c),0),i.push(o*.5+.5,1-(l*.5+.5)),a.push(t)};l(s,c),e.forEach(e=>l(e[0],e[1]));for(let t=0;t<e.length;t++)o.push(n,n+1+t,n+1+(t+1)%e.length);return[s,-c]},c=e.map((e,t)=>s(e.p,t));c.push(s(Array.from({length:24},(e,t)=>[.165*Math.cos(t*Math.PI/12),.165*Math.sin(t*Math.PI/12)]),40));let l=new Cc;l.setAttribute(`position`,new lc(r,3)),l.setAttribute(`uv`,new lc(i,2)),l.setAttribute(`aK`,new lc(a,1)),l.setIndex(o);let u={...yy,tex:{value:t},nrm:{value:n},uM:{value:Array.from({length:41},()=>new ua)},uX:{value:Array.from({length:41},()=>new ua)}},d=new ru(l,new gf({uniforms:u,side:2,vertexShader:`attribute float aK; uniform vec4 uM[41],uX[41]; varying vec2 vUv; varying vec3 vN,vP,vT; varying vec4 vF; void main(){ int k=int(aK+.5); vec4 M=uM[k],X=uX[k]; float c=cos(M.w),s=sin(M.w); float ct=cos(X.y),st=sin(X.y); vec3 p=position*X.x; p=vec3(p.x,p.y*ct,p.y*st); p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z); vN=vec3(s*st,-c*st,ct); vT=vec3(c,s,0.); vUv=uv; vF=X; vP=p+M.xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`uniform sampler2D tex,nrm; varying vec2 vUv; varying vec3 vN,vP,vT; varying vec4 vF; ${uy} ${dy} ${by} void main(){ if(vF.x<=0.) discard; vec4 c=texture2D(tex,vUv); vec3 n=texture2D(nrm,vUv).rgb; float lead=smoothstep(.35,.65,n.b); vec3 V=normalize(cameraPosition-vP),N0=normalize(vN); N0*=sign(dot(N0,V)); vec3 nt=vec3(n.xy*2.-1.,0.); nt.z=sqrt(max(.05,1.-dot(nt.xy,nt.xy))); vec3 T=normalize(vT),B=cross(N0,T); vec3 N=normalize(T*nt.x+B*nt.y+N0*nt.z); vec3 col=glassLit(pow(c.rgb,vec3(2.2))*1.5,lead,N,V,vF.w,0.); col+=vF.z*vec3(1.5,1.4,1.2); gl_FragColor=vec4(col,1.); }`}));return d.frustumCulled=!1,{mesh:d,c,M:u.uM.value,X:u.uX.value}}(d3,c,l),this.R=this.rose,this.rose.mesh.visible=!1,m.add(this.rose.mesh),this.bodies={};for(let e of[`body_a`,`body_b`,`body_c`,`body_d`])this.bodies[e]=new c3(p,e,100),this.bodies[e].m.forEach(e=>m.add(e));this.shots=new Ty,m.add(this.shots.mesh),this.shards=new Ey(o,e===`low`?420:900),m.add(this.shards.mesh),this.sparks=new e2(e===`low`?600:1300),this.sparks.meshes.forEach(e=>m.add(e)),this.snow=new t2(2200),m.add(this.snow.mesh),this.buildColumns(),this.buildPanes(u,d),this.buildCarts(),this.buildProps(),this.wallG=new vo,m.add(this.wallG),t&&t(1)}buildColumns(){let e=new Cm,t=new cf(1,1);e.setAttribute(`position`,t.attributes.position),e.setIndex(t.index),this.ca=[`iA`,`iB`,`iC`].map(t=>{let n=new bu(new Float32Array(192),4);return n.setUsage(Er),e.setAttribute(t,n),n}),this.cu={uT:{value:0}},this.cols=new ru(e,new gf({transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205,uniforms:this.cu,vertexShader:`attribute vec4 iA,iB,iC; varying vec2 q; varying vec4 vB,vC; varying float vL; void main(){ q=position.xy*2.; vB=iB; vC=iC; vec2 a=iA.xy,b=iA.zw,d=b-a; float L=length(d); vL=L; vec2 t=d/max(L,.001),n=vec2(t.y,-t.x); vec2 p=mix(a,b,position.y+.5)+n*position.x*iB.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,iB.w,1.); }`,fragmentShader:`varying vec2 q; varying vec4 vB,vC; varying float vL; uniform float uT; ${uy} void main(){ int k=int(vB.y+.5); float x=q.x,y=(q.y*.5+.5)*vL; float a=0.,al=0.; vec3 c=vC.rgb; if(k==0){ float n=.75+.35*fbm3(vec2(x*3.,y*.5-uT*3.)); float core=exp(-x*x*7.); a=(smoothstep(1.,.80,abs(x))*.42+core*.9)*n; al=.25*smoothstep(1.,.8,abs(x)); c=mix(c,vec3(1.,.96,.85),core*.8); a*=2.; }
        else if(k==1){ float e=smoothstep(1.,.88,abs(x))*smoothstep(.80,.92,abs(x)); float st=step(.5,fract(y*1.4-uT*1.6)); a=(e*1.2+.10+.10*st)*smoothstep(0.,1.5,y); al=a*.25; }
        else if(k==2){ float p=0.; for(int i=0;i<3;i++){ float f=float(i); float o=(fbm3(vec2(y*(.6+f*.5)+floor(uT*24.)*7.3+f*9.,f))-.5)*1.5/(1.+f*.4); p+=exp(-abs(x-o)*(26.-f*4.))*(1.6-f*.4); } a=p*2.6+exp(-x*x*4.)*.3; al=.1; }
        else if(k==3){ float n=.7+.5*fbm3(vec2(x*2.,y*.25-uT*1.2)); float core=exp(-x*x*5.); a=(exp(-x*x*1.6)-.2)*n*1.3+core*1.8; a=max(a,0.)*smoothstep(vL,vL-2.2,y); al=.2*core*smoothstep(vL,vL-2.2,y); }
        else if(k==4){ a=exp(-x*x*8.)*1.6+exp(-x*x*1.5)*.35; a*=.75+.4*vn(vec2(y*5.-uT*22.,1.)); }
        else { a=smoothstep(1.,.2,abs(x)); al=a*.9; } gl_FragColor=vec4(c*a*vB.z,al*vB.z); }`})),this.cols.frustumCulled=!1,this.cols.renderOrder=15,this.stage.scene.add(this.cols),this.cn=0}col(e,t,n,r,i,a,o,s,c,l,u=.2){if(this.cn>=48)return;let d=this.cn++*4,[f,p,m]=this.ca.map(e=>e.array);f[d]=e,f[d+1]=t,f[d+2]=n,f[d+3]=r,p[d]=i,p[d+1]=a,p[d+2]=o,p[d+3]=u,m[d]=s,m[d+1]=c,m[d+2]=l,m[d+3]=1}buildPanes(e,t){let n=new Cm,r=new cf(1,1);for(let e of[`position`,`uv`])n.setAttribute(e,r.attributes[e]);n.setIndex(r.index),this.pa=[`iA`,`iB`].map(e=>{let t=new bu(new Float32Array(256),4);return t.setUsage(Er),n.setAttribute(e,t),t}),this.panes=new ru(n,new gf({uniforms:{...yy,t:{value:e},nm:{value:t}},vertexShader:`attribute vec4 iA,iB; varying vec2 vUv,q; varying vec4 vB; varying vec3 vP; void main(){ q=uv; float c=iB.x; vec2 cell=vec2(mod(c,5.),floor(c/5.)); vUv=vec2((cell.x+uv.x)/5.,1.-(cell.y+1.-uv.y)/2.); vB=iB; vP=vec3(iA.xy+position.xy*iA.w,iA.z); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`varying vec2 vUv,q; varying vec4 vB; varying vec3 vP; uniform sampler2D t,nm; uniform float uTime; uniform sampler2D uEnv; uniform float uEnvGain; ${uy} void main(){ // cell, glow, crack, flash
        vec4 c=texture2D(t,vUv); vec3 n=texture2D(nm,vUv).rgb; float lead=smoothstep(.35,.65,n.b); vec3 col=pow(c.rgb,vec3(2.2)); vec2 p=q*4.2; vec2 i=floor(p); float m1=9.,m2=9.; vec2 id=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(h21(i+g+vB.x*3.),h21(i+g+7.3+vB.x)); float d=length(g+o-fract(p)); if(d<m1){ m2=m1; m1=d; id=i+g; } else m2=min(m2,d); }
        float hole=step(.36,h21(id+vB.x*5.))*step(.5,vB.z); float ck=smoothstep(.07,.0,m2-m1)*step(.01,vB.z); float fl=.88+.12*sin(uTime*7.+vB.x*4.)*vn(vec2(uTime*3.,vB.x)); vec3 warm=mix(vec3(1.),vec3(1.25,1.05,.8),.6); vec3 g=col*(.12+vB.y*2.1*fl*(1.2-.7*length(q-.5)))*warm; vec3 nn=normalize(vec3(n.xy*2.-1.,1.)); float sp=pow(max(0.,dot(nn,normalize(vec3(-.3,.55,.8)))),40.); g+=sp*.25; vec3 m=vec3(.05,.052,.058)*(.6+1.6*max(0.,dot(nn,normalize(vec3(-.2,.7,.5)))))+sp*.35; g=mix(g,vec3(.9),ck*(1.-lead)*.7); g=mix(g,vec3(.006,.008,.012),hole*(1.-lead)); g=mix(g,m,lead); g+=vB.w*vec3(2.5,2.2,1.6); gl_FragColor=vec4(g,1.); }`})),this.panes.frustumCulled=!1,this.stage.scene.add(this.panes),this.pstate=Array.from({length:9},()=>({f:0}))}buildCarts(){this.carts=[];let e=py[this.q];for(let t=0;t<2;t++){let n=t?`puffin`:`fox`,r=new vo,i=new vo;r.add(i);let a=o3(this.kit,`cart`),o=o3(this.kit,`gun`);o.position.set(0,1.3,-.16),i.add(a,o);let s=new vo;s.position.set(t?.54:-.54,.535,.24),s.scale.setScalar(1.06),s.rotation.y=t?.38:-.38,i.add(s);let c=o3(this.kit,n+`_body`);s.add(c);let l=new vo;l.position.set(0,t?1.02:1,-.02),l.rotation.order=`YXZ`;let u=o3(this.kit,n+`_head`);l.add(u),s.add(l);let d=null;if(t||(d=new vo,d.position.set(0,.3,.2),d.add(o3(this.kit,`fox_tail`)),s.add(d)),e.shells)for(let[r,i,a]of[[n+`_head`,l,t?.02:.034],[n+`_body`,c,.022],...d?[[`fox_tail`,d,.05]]:[]])for(let t of this.kit.K[r])t.mat===`fur`&&i.add(s3(this.kit,t.geo,e.shells,a));let f=[];for(let e=0;e<2;e++){let n=new Cc;n.setAttribute(`position`,new oc(new Float32Array(54),3));let r=[],i=[],a=[],o=t?[.8,.52,.05]:[.45,.02,.012];for(let e=0;e<9;e++)r.push(0,e*.32,.5,e*.32),a.push(...o,...o),e<8&&i.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);n.setAttribute(`uv`,new lc(r,2)),n.setAttribute(`color`,new lc(a,3)),n.setIndex(i);let s=this.kit.M.knit.clone();s.side=2;let c=new ru(n,s);c.frustumCulled=!1,this.stage.scene.add(c),f.push({m:c,p:Array.from({length:9},()=>[0,0,0,0,0,0]),w:e?.085:.1})}r.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),r.visible=!1,this.stage.scene.add(r),this.carts.push({g:r,tilt:i,gun:o,who:s,body:c,head:l,tail:d,scarf:f,wheels:0,look:0,face:0,hop:0,x:0})}}buildProps(){let e=this.kit,t=this.stage.scene,n=this.props={},r=(r,i,a)=>{n[r]=Array.from({length:i},()=>{let n=o3(e,r,a);return n.visible=!1,t.add(n),n})};r(`iceblock`,8),n.icewall=Array.from({length:10},()=>{let n=new vo;for(let t of e.K.iceblock)t.mat===`ice`&&n.add(new ru(t.geo,e.M.ice));for(let[t,r,i,a]of[[-.5,.5,.5,.8],[.6,-.5,.4,.7],[.2,.1,.7,1]])for(let o of e.K.icicle){let s=new ru(o.geo,e.M.ice);s.rotation.z=m3+t,s.position.set(r,i,.1),s.scale.setScalar(a),n.add(s)}return n.visible=!1,t.add(n),n}),r(`icicle`,8),r(`chain`,6),r(`hook`,2),r(`biglens`,1),r(`wheel`,1),r(`pipes`,3),r(`larva_seg`,12),r(`larva_head`,7),r(`shipback`,1),r(`kite`,1),r(`beaconlens`,1),r(`dockbell`,1),r(`secretlamp`,1),n.pick=Array.from({length:10},()=>{let n=new vo,r=e.M.pick.clone();return n.add(o3(e,`lensring`),o3(e,`glassdisc`,{pick:r})),n.userData.m=r,n.visible=!1,t.add(n),n}),n.segm=n.larva_seg.map(t=>{let n=e.M.segglass.clone();return t.traverse(e=>{e.name===`segglass`&&(e.material=n)}),n});let i=this.vesper=new vo;i.add(o3(e,`raccoon_body`));let a=new vo;a.position.y=1,a.add(o3(e,`raccoon_head`)),i.add(a);let o=new vo;if(o.position.set(0,.3,.2),o.add(o3(e,`raccoon_tail`)),i.add(o),py[this.q].shells)for(let[t,n]of[[`raccoon_head`,a],[`raccoon_tail`,o]])for(let r of e.K[t])r.mat===`fur`&&n.add(s3(e,r.geo,py[this.q].shells,.03));i.userData={h:a,tl:o},i.visible=!1,t.add(i)}async plate(e){let t=py[this.q].plate;if(this.plates[e])return this.plates[e];let n=(e,t)=>i3(`plates/${e}_${t}.webp`,{mips:!1}),r=(async()=>{let[r,i,a,o,s]=await Promise.all([n(e,`a_`+t),n(e,`a_g`),e===`title`?null:n(e,`b_`+t),e===`title`?null:n(e,`b_g`),l3(this.stage.r,`plates/${e}_env.webp`)]),c={a:r,ag:i,b:a||r,bg:o||i,e:s};return e===`lantern`&&([c.c,c.cg]=await Promise.all([n(`lantern`,`c_`+t),n(`lantern`,`c_g`)])),c})();return this.plates[e]=r,r}drop(e){for(let t in this.plates)e.includes(t)||(this.plates[t].then(e=>{for(let t of new Set([e.a,e.ag,e.b,e.bg,e.c,e.cg,e.e.flat,e.e.pm]))t&&t.dispose()}),delete this.plates[t])}async setZone(e,t={}){let n=await this.plate(e),r=this.bd.u,i=this.bd.look(e);this.look=i,this.zone=e,r.tA.value=n.a,r.gA.value=n.ag,r.tB.value=n.b,r.gB.value=n.bg,this.p=n,this.mix=0,r.uMix.value=0,this.heal=0,r.uHeal.value=0,this.crashT=-1;let a=a6[e]||[.5,.5];r.uCrack.value.set(a[0],a[1],0,0),this.stage.scene.environment=n.e.pm,this.stage.scene.environmentIntensity=i.env,yy.uEnv.value=n.e.flat,yy.uEnvGain.value=1,yy.uSunDir.value.set(...i.sun).normalize(),yy.uSunCol.value.fromArray(i.sunCol),yy.uBack.value.fromArray(i.back),this.baseBack=i.back,this.sun.color.setRGB(...i.sunCol).multiplyScalar(.5),this.key.color.setRGB(...i.key).multiplyScalar(.36),this.loop=t.loop||0,this.setWall(e),this.home=null,this.rose.mesh.visible=!1;let o={quay:`chapel`,chapel:`icearch`,icearch:`blacksea`,blacksea:`lantern`,lantern:`quay`}[e];this.drop([e,o,`title`]),this.next=o}prewarm(){this.next&&this.plate(this.next).then(e=>{for(let t of[e.a,e.ag,e.b,e.bg])this.stage.r.initTexture(t)})}setWall(e){let t=o6[e];if(this.wallK===t)return;this.wallK=t,this.wallG.clear();for(let e of this.kit.K[t]){let t=new td(e.geo,this.kit.M[e.mat],16);t.receiveShadow=!0,t.frustumCulled=!1,this.wallG.add(t)}let n=this.kit.M[s6[e]].clone(),r=new sf(60,6,1.4),i=r.attributes.uv,a=r.attributes.position;for(let e=0;e<i.count;e++)i.setXY(e,a.getX(e),a.getY(e));this.base=new ru(r,n),this.wallG.add(this.base)}layout(e,t,n){let r=e/t,i=14.4,a,o=1,s=1.75;if(r<1.3){let e=C3(10.6,18.7,S3((r-.46)/.84,0,1));i=e/r,a=e-.5,o=C3(.8,1,S3((r-.46)/.84,0,1)),s=i*C3(.155,.125,S3((r-.46)/.84,0,1))}else a=h3(20,14.4*r-1.2);return this.F={W:a,H:i,railY:s,scale:o},this.stage.resize(e,t,n),this.stage.project(i),this.bd.size(r),this.a=r,this.F}glassAt(e,t){let n=e%4,r=v3(e/4);return[(n+$(.25,.8))/4,1-(r+$(.2,.75))/4]}burst(e,t,n,r,i,a,o,s){let c=o?i6.set(o):null;for(let o=0;o<i;o++){let i=b3()*x3,l=a*$(.3,1),[u,d]=this.glassAt(n),f=o<5;this.shards.add(e+p3(i)*r*.2,t+Q(i)*r*.14,$(-.3,.3),p3(i)*l,Q(i)*l+1.5,$(-3,5),(f?$(.15,.24):$(.04,.1))*r/1.8*1.2,u,d,c?c.r:1,c?c.g:1,c?c.b:1,0,$(.8,1.7),s?0:9,s)}}spark(e,t,n,r,i,a,o,s=.07,c=.5){for(let l=0;l<n;l++){let n=b3()*x3,l=r*$(.2,1);this.sparks.add(0,e,t,.3,p3(n)*l,Q(n)*l,s*$(.6,1.4),c*$(.5,1.2),i,a,o,1,{grav:5,drag:1.6,stretch:.12})}}glow(e,t,n,r,i,a,o,s=1){this.sparks.add(0,e,t,.2,0,0,n,r,i,a,o,s,{drag:0})}ring(e,t,n,r,i,a,o,s,c=.18){this.sparks.add(2,e,t,.2,0,0,n,i,a,o,s,1,{grow:r,drag:0,width:c})}smoke(e,t,n,r,i,a,o,s=.5,c=1.2,l=-.8,u=1.6){for(let d=0;d<n;d++)this.sparks.add(1,e+$(-r,r)*.5,t+$(-r,r)*.4,l,$(-c,c),$(-.2,c),r*$(.7,1.3),u*$(.7,1.3),i,a,o,s,{grow:r*.7,drag:1.2})}quake(e){this.shake=h3(1.4,this.shake+e*this.opt.shake)}event(e,t,n){let r=this.F.scale;if(this.zone,e===`fire`){let e={clear:[1,.75,.3],wide:[.4,.8,1],strong:[1,.5,.2],homing:[.5,1,.7]}[t.lens];this.glow(t.x,t.y,.55*r,.07,e[0]*2.4,e[1]*2.4,e[2]*2.4),this.gun=.9,this.gunC=e,this.gunX=t.x}if(e===`hit`&&(this.spark(t.x,t.y,4,5,2.4,2,1.4,.05,.25),this.glow(t.x,t.y,.35,.1,1.6,1.4,1)),e===`bossHit`&&(b3()<.7&&this.spark(t.x,t.y,3,6,2.6,2,1.2,.06,.28),b3()<.25&&this.burst(t.x,t.y,v3(b3()*10),1.1,1,4)),(e===`clank`||e===`ping`)&&(this.spark(t.x,t.y,5,6,1.6,1.8,2.2,.05,.22),this.ring(t.x,t.y,.15,2.5,.2,1.4,1.6,2)),e===`split`){let e=T3[t.type]??11;this.burst(t.x,t.y,e,t.size,9,6),this.ring(t.x,t.y,.2,4.5,.24,1.3,1.2,.9,.12),this.glow(t.x,t.y,1.6,.16,2.4,2.1,1.5),this.lamp(t.x,t.y,3,2.4,1.4,.25),t.size>3&&this.quake(.4)}if(e===`kill`){let e=T3[t.type]??0,n=t.side?9:16;this.burst(t.x,t.y,e,t.size,n,6.5,t.tint&&typeof t.tint==`string`?t.tint:null);let i=i6.set(a[t.type]?.glass||`#ffcc88`);this.glow(t.x,t.y,1.3*r,.18,i.r*3,i.g*3,i.b*3),this.lamp(t.x,t.y,i.r*3.2,i.g*3.2,i.b*3.2,.3),this.spark(t.x,t.y,7,7,i.r*3+.5,i.g*3+.5,i.b*3+.5,.06,.5),t.type===`rime`&&this.smoke(t.x,t.y,3,.8,.8,.9,1,.3)}if(e===`boom`&&(this.glow(t.x,t.y,3.2,.3,4,1.6,.5),this.ring(t.x,t.y,.4,9,.35,3,1.2,.4,.22),this.smoke(t.x,t.y,5,.9,.22,.16,.14,.55),this.spark(t.x,t.y,18,10,4,1.8,.5,.08,.7),this.lamp(t.x,t.y,6,3,1,.45),this.quake(.35)),e===`fuse`&&(this.ring(t.x,t.y,2.4,-5,.4,2.4,.8,.4,.2),this.glow(t.x,t.y,2,.3,3,1.2,.6),this.lamp(t.x,t.y,4,1.6,.8,.4)),e===`clean`&&(this.ring(t.x,t.y,.2,4,.32,.7,1.3,1,.1),this.spark(t.x,t.y,14,8,1.4,2.4,1.8,.07,.6)),e===`hurt`){this.quake(1),this.hurt=1,this.glow(t.x,t.y,3,.3,4,1.4,.8),this.burst(t.x,t.y,0,2.4,16,8),this.smoke(t.x,t.y,4,1,.3,.26,.25,.5);let e=this.carts[t.p];e.hop=1,e.face=1.4;let n=this.slotX(g3(0,t.panes));this.burst(n,this.F.railY-.85*f3*r,13,1.6,12,5,`#8fb8ff`),this.pstate[g3(0,t.panes)]&&(this.pstate[g3(0,t.panes)].f=1)}if(e===`pane`){let e=this.pstate[t.panes-1];e&&(e.f=1);let n=this.slotX(t.panes-1),i=this.F.railY-.85*f3*r;this.ring(n,i,.2,3,.5,1.4,1.8,2.2),this.spark(n,i,14,5,1.5,2,2.4,.07,.7)}if(e===`lens`){let e=i6.set({clear:`#FFE14D`,wide:`#58C4F2`,strong:`#F0643C`,homing:`#7FE0A0`}[t.lens]);this.ring(t.x,t.y+.4,.3,8,.5,e.r*3,e.g*3,e.b*3),this.spark(t.x,t.y+.4,20,8,e.r*4,e.g*4,e.b*4,.08,.7),this.lamp(t.x,t.y,e.r*5,e.g*5,e.b*5,.5)}if(e===`icebreak`||e===`blockbreak`){let n=e===`blockbreak`?34:14;for(let r=0;r<n;r++){let n=b3()*x3,r=$(2,e===`blockbreak`?11:6);this.shards.add(t.x,t.y,0,p3(n)*r,Q(n)*r+1,$(-3,5),$(.05,.22),0,0,.55,.82,.95,1,$(.6,1.4))}this.smoke(t.x,t.y,5,.7,.75,.85,.95,.4),e===`blockbreak`&&(this.ring(t.x,t.y,.4,11,.35,1.4,2,2.6,.16),this.quake(.4))}if(e===`tink`&&this.spark(t.x,t.y,4,3,1,1.6,2,.04,.3),e===`icewarn`&&this.smoke(t.x,this.F.H-.2,3,.5,.85,.92,1,.4,.5),e===`roar`&&(this.quake(.9),this.ring(n.boss?n.boss.x:0,n.boss?n.boss.y:8,1,22,.6,1.4,1.1,.8,.1),this.smoke(0,this.F.H*.7,6,2,.5,.5,.55,.25)),e===`phase`&&(this.quake(1),this.white=.28*this.opt.flash,this.burst(t.x,t.y,11,5,40,11),this.ring(t.x,t.y,.6,20,.6,3,2.2,1.4,.14),this.lamp(t.x,t.y,9,7,4,.7)),e===`crash`&&this.crash(),e===`bossDie`){if(this.quake(1.4),t.home)this.goHome(t);else{this.white=.5*this.opt.flash;let e={saltwing:0,choir:2,larva:2,emperor:5,foreman:11,oldrime:12,sisters:13,vesper1:6,vesper2:6}[t.id];for(let n=0;n<5;n++)this.burst(t.x+$(-3,3)*r,t.y+$(-1.6,1.6)*r,e,4.5,24,12,null,n>2?[$(-1,1),this.F.H*.45,-30]:null);this.ring(t.x,t.y,.8,26,.9,3.5,2.6,1.6,.12),this.ring(t.x,t.y,.3,14,.7,2,2,2.6,.2),this.spark(t.x,t.y,50,14,4,3,1.6,.1,1.2),this.smoke(t.x,t.y,8,1.8,.4,.4,.45,.4),this.lamp(t.x,t.y,14,10,6,1.4)}}if(e===`segbreak`&&(this.burst(t.x,t.y,2,2.6,18,8,`#7fe8b8`),this.glow(t.x,t.y,2,.22,1,3,2),this.lamp(t.x,t.y,1.5,4,2.6,.4),this.quake(.15)),e===`panefree`){let e=d3[{0:24,1:16,2:0}[t.ring]+t.i].c;this.burst(t.x,t.y,10,2.2,14,7,e,[$(-2,2),8.3,-34]);let n=i6.set(e);this.glow(t.x,t.y,1.8,.22,n.r*3,n.g*3,n.b*3),this.lamp(t.x,t.y,n.r*5,n.g*5,n.b*5,.4),this.quake(.12)}if(e===`beam`&&(this.quake(.8),this.white=.3*this.opt.flash),e===`thunder`&&(this.flash=+this.opt.flash,this.fx=t.x,this.quake(.4)),e===`column`&&this.quake(.25),e===`secret`&&(this.ring(t.x,t.y,.3,9,.8,3,2.2,1),this.spark(t.x,t.y,26,7,4,2.6,1,.08,1),this.lamp(t.x,t.y,8,5,2,1)),e===`bell`&&this.spark(t.x,t.y,6,5,2.4,1.8,1,.05,.3),e===`puff`&&this.glow(t.x,t.y,.3,.16,1.6,1,.6),e===`graze`&&this.spark(t.x,t.y,3,4,2,2,2.4,.04,.2),e===`prism`&&this.glow(t.x,t.y,.5,.1,1.2,1.6,1.6),e===`tele`&&this.glow(t.x,t.y,1.6,.5,2.4,.7,.3,.7),e===`waveClear`)for(let e of this.carts)e.hop=g3(e.hop,.6);e===`steal`&&this.spark(t.x,t.y,10,5,2,1.8,.6,.06,.4)}lamp(e,t,n,r,i,a){(this.lampsL||=[]).push({x:e,y:t,r:n,g:r,b:i,l:a,L:a}),this.lampsL.length>9&&this.lampsL.shift(),this.boomL.position.set(e,t,1.5),this.boomL.color.setRGB(n,r,i).multiplyScalar(.25),this.boomI=1,this.boomLf=a}crash(){this.crashT=0,this.quake(1.4),this.white=.22*this.opt.flash}crashFx(e){this.crashT+=e;let t=this.crashT;this.mix=w3(t/1.5);let n=this.zone,r=a6[n],i=(r[0]-.5)*27.3,a=r[1]*14.4;if(t<2.4){this.quake(e*1.6);let r=t<1.3?3:1,o={quay:[[.1,.09,.09],[.28,.1,.05]],chapel:[[.42,.38,.32],[.3,.27,.22]],icearch:[[.45,.75,.9],[.8,.92,.98]],blacksea:[[.1,.08,.06],[.3,.55,.66]],lantern:[[.16,.08,.04],[.28,.16,.08]]}[n];for(let e=0;e<r;e++){let e=o[b3()*2|0];this.shards.add(i+$(-5,5),a+$(-1,2.5),$(-9,-2),$(-4,4),$(-2,6),$(1,7),$(.1,.75),0,0,...e,1,$(1.2,2.2),11)}if(b3()<.6){let e={quay:[.5,.45,.45],chapel:[.6,.55,.48],icearch:[.85,.92,.98],blacksea:[.55,.62,.66],lantern:[.22,.14,.1]}[n];this.sparks.add(1,i+$(-6,6),a+$(-4,1),-6,$(-1.5,1.5),$(-.3,1),$(1.2,2.6),$(2,3.4),...e,.55,{grow:1.3,drag:.6})}n===`lantern`&&b3()<.5&&this.shards.add($(-10,10),13,-4,$(-2,2),0,$(1,4),$(.1,.3),...this.glassAt(v3(b3()*12)),1,1,1,0,2)}}goHome(e){let t=this.R;this.home={t:0,from:t.M.map((e,n)=>[e.x,e.y,e.z,e.w,t.X[n].x]),done:!1};for(let t=0;t<6;t++)this.burst(e.x+$(-4,4),e.y+$(-3,3),v3($(0,14)),4,26,9,null,[$(-2,2),8.3,-34]);this.ring(e.x,e.y,.8,24,1,3.5,2.6,1.6,.12),this.lamp(e.x,e.y,12,9,6,2.4)}slotX(e){let t=f3*this.F.scale;return(e-((this.pmax||5)-1)/2)*t}draw(e,t,n=0,r={}){t=h3(t,.1),this.t+=t;let i=this.t,a=this.F,o=this.stage,s=this.bd.u,c=a.scale;yy.uTime.value=i,this.kit.time.value=i,this.shots.u.uT.value=i,this.shots.u.uSafe.value=this.opt.safe,this.cu.uT.value=i,this.cn=0;let l=e?e.players.reduce((e,t)=>e+t.x,0)/e.players.length:r.camx??Q(i*.11)*5;this.camx+=(l*.05-this.camx)*h3(1,t*4),this.shake=g3(0,this.shake-t*2.6);let u=this.shake**2*.22,d=(l6(i*31)-.5)*u,f=(l6(i*37+9)-.5)*u;o.project(a.H,this.camx),o.cam.position.x+=d,o.cam.position.y+=f,o.cam.updateMatrixWorld(),s.uShake.value.set(d/27,f/14.4),s.uCam.value=this.camx,s.uT.value=i;let p=e?e.loop%3==1?1:e.loop%3==2?.35:0:0,m=e?+(e.loop%3==2):0;s.uNight.value=this.zone===`title`?0:p,s.uStorm.value=m,s.uDim.value+=((e?e.dim*.8*this.opt.dim+(e.boss?.2:.05):0)-s.uDim.value)*h3(1,t*2),this.crashT>=0&&this.crashT<4&&this.crashFx(t),s.uMix.value=this.mix,e&&e.broken&&this.crashT<0&&(this.mix=1),(this.zone===`blacksea`&&e&&e.phase===`boss`||m)&&b3()<t*.22&&(this.flash=.8*this.opt.flash,this.fx=$(-10,10)),this.flash=g3(0,this.flash-t*2.8);let h=this.flash*(.6+.4*Q(i*70));s.uFlash.value=h*1.6,s.uFlashX.value=.5+(this.fx||0)/27,yy.uFlashG.value=h*.5;let g=this.look,_=1-.72*p-.35*m*(1-p);yy.uBack.value.setRGB||yy.uBack.value.set(g.back[0]*_,g.back[1]*_,g.back[2]*(_+.1*p)),yy.uEnvGain.value=1-.6*p-.25*m,yy.uSunCol.value.set(g.sunCol[0]*_,g.sunCol[1]*_,g.sunCol[2]*_),o.scene.environmentIntensity=g.env*(1-.5*p-.2*m),this.sun.intensity=2*_,this.key.intensity=g.fill*(1-.35*p);let v=this.snow.u;v.uT.value=i,v.uW.value.set(a.H*this.a*1.15,a.H*1.15,0,0),v.uWind.value=g.wind+m*.8,v.uRain.value=m&&this.zone!==`icearch`?1:0,v.uAmt.value=h3(1,g.snow*(1+m)),this.snow.mesh.geometry.instanceCount=v3(py[this.q].snow*h3(1.4,g.snow*1.2+m*.4)),v.uCol.value.set(g.back[0],g.back[1],g.back[2]).multiplyScalar(.8*(1-.5*p)),m&&this.zone!==`icearch`&&v.uCol.value.multiplyScalar(.45),this.bd.begin(),this.lampsL=(this.lampsL||[]).filter(e=>{if(e.l-=t,e.l<=0)return!1;let n=e.l/e.L;return this.bd.light(e.x,e.y,e.r*n,e.g*n,e.b*n),!0}),this.gun=g3(0,(this.gun||0)-t*9),this.gunC&&(this.gunL.intensity=this.gun*26,this.gunL.position.set(this.gunX,a.railY+2.1*c,.8),this.gunL.color.setRGB(...this.gunC),this.gun>.05&&this.bd.light(this.gunX,a.railY+3,this.gunC[0]*this.gun*1.1,this.gunC[1]*this.gun*1.1,this.gunC[2]*this.gun*1.1)),this.boomI=g3(0,(this.boomI||0)-t/(this.boomLf||.3)),this.boomL.intensity=(this.boomI||0)*60;for(let t=0;t<4;t++){let n=e&&e.beams&&e.beams[t];s.uBeam.value[t].set(n?n.x:0,n?n.w:1,a.railY,n&&this.zone===`chapel`?1-.75*p:0)}this.wallsDraw(e,t),this.wings.begin();for(let e in this.bodies)this.bodies[e].begin();for(let e in this.bw)this.bw[e].begin();for(let e in this.props)if(e!==`segm`)for(let t of this.props[e])t.visible=!1;if(this.vesper.visible=!1,this.shots.p.begin(),this.home||(this.rose.mesh.visible=!1),e){this.cartsDraw(e,t,n);for(let t of e.moths)t.on&&this.moth(t,e,n);for(let n of e.bosses)n.dead||this.boss(n,e,t);this.extras(e,t,n),this.shotsDraw(e,n)}else{for(let e of this.carts)e.g.visible=!1,e.scarf.forEach(e=>e.m.visible=!1);r.flock&&this.flock(i)}this.home&&this.homeDraw(t),this.wings.end();for(let e in this.bodies)this.bodies[e].end();for(let e in this.bw)this.bw[e].end();this.shots.p.end(),this.shards.step(t,a.railY-.1),this.sparks.step(t),this.cols.geometry.instanceCount=this.cn,this.cols.visible=this.cn>0;for(let e of this.ca)e.clearUpdateRanges(),e.addUpdateRange(0,this.cn*4),e.needsUpdate=!0;this.hurt=g3(0,this.hurt-t*1.8),this.white=g3(0,this.white-t*1.6);let y=o.fin.uniforms;y.uHurt.value=this.hurt*(.35+.65*this.opt.flash),y.uWhite.value=this.white*this.white,y.uFade.value=r.fade||0,y.uSat.value=e&&e.over&&!e.won?.35:1,s.uHeal.value=this.heal,o.render(i)}wallsDraw(e,t){let n=this.F,r=f3*n.scale,i=Math.ceil(n.H*this.a/(4*r))+2;this.pmax=e?e.panesMax:5;let a=this.pmax%2?.5*r:0,o=e?e.sway*.1:0;this.wallG.rotation.z=o*.1,this.wallG.position.set(0,n.railY+o,0);let s=0,c=h3(16,i);for(let e of this.wallG.children)if(e.isInstancedMesh){for(s=0;s<c;s++)t6.makeScale(r,r,r),t6.setPosition((s-(c-1)/2)*4*r+a,0,0),e.setMatrixAt(s,t6);e.count=c,e.instanceMatrix.needsUpdate=!0}this.base.scale.setScalar(r),this.base.position.set(0,-4.52*r,0);let[l,u]=this.pa.map(e=>e.array),d=0,f=e?e.panes:0,p=g3(this.pmax,f),m=-(this.pmax-1)/2,h=h3(40,c*4);for(let i=0;i<h;i++){let a=i-v3((h-this.pmax)/2),s=(m+a)*r,c=d++*4;l[c]=s,l[c+1]=n.railY+o-.85*r+s*Q(o*.1),l[c+2]=.71*r,l[c+3]=.8*r;let g=a>=0&&a<p,_=g?this.pstate[a]:null;_&&(_.f=g3(0,_.f-t*1.6));let v=g&&a<f;u[c]=g?a%8:8,u[c+1]=v?e&&f===1?.55+.45*Q(this.t*6):1:g?0:.16,u[c+2]=g&&!v?1:0,u[c+3]=_?_.f:0}this.panes.geometry.instanceCount=d;for(let e of this.pa)e.needsUpdate=!0;this.sway=o,this.sun.position.set(-yy.uSunDir.value.x*-14+(e?e.players[0].x:0),n.railY+g3(5,yy.uSunDir.value.y*14),9),this.sun.target.position.set(e?e.players[0].x:0,n.railY,0),this.sun.target.updateMatrixWorld()}cartsDraw(e,t,n){let r=this.F,i=f3*r.scale,a=this.t;this.carts.forEach((o,s)=>{let c=e.players[s];if(o.g.visible=!!c,o.scarf.forEach(e=>e.m.visible=!!c),!c)return;let l=c.x+(c.vx||0)*n,u=c.inv>0&&e.phase!==`intro`&&v3(a*14)%2&&e.phase!==`over`;o.hop=g3(0,o.hop-t*2.2);let d=_3(Q(o.hop*m3*2))*.16*o.hop,f=r.railY+this.sway+l*Q(this.sway*.1)+d*i;o.g.position.set(l,f,0),o.g.scale.setScalar(i),o.g.rotation.z=this.sway*.1;let p=h3(1,_3(c.vx)/9)*.012*Q(a*47+s);o.tilt.rotation.z=-c.lean*.16+p,o.tilt.position.y=_3(p),o.gun.rotation.z=-c.lean*.55,o.gun.position.y=1.3-c.recoil*.07,o.who.rotation.z=c.lean*.35,o.who.scale.set(1.06,1.06*(1+.015*Q(a*2.4)-.03*c.recoil),1.06),e.over&&!e.won&&(o.face=1);let m=0,h=.5,g=1e9;for(let t of e.moths)if(t.on){let e=y3(t.x-l,t.y-f);e<g&&(g=e,m=t.x,h=t.y)}e.boss&&!e.boss.dead&&(m=e.boss.x,h=e.boss.y,g=5),o.face=g3(0,o.face-t);let _=s?-.38:.38,v=_+S3(-(m-l)*.13,-.9,.9),y=S3((h-f)*.07,-.1,.62);g>1e8&&(v=_+Q(a*.7)*.5,y=.15),(o.face>0||e.phase===`bossdown`||e.phase===`rest`&&Q(a*.5)>.3)&&(v=_+m3*(s?-1:1)*.86,y=-.05+.08*Q(a*5));let b=h3(1,t*7);if(o.head.rotation.y+=(v-o.head.rotation.y)*b,o.head.rotation.x+=(y-o.head.rotation.x)*b,o.head.rotation.z=-c.lean*.4+Q(a*1.7+s)*.03,o.tail&&(o.tail.rotation.z=Q(a*2.6)*.16+c.lean*1.1,o.tail.rotation.x=Q(a*1.9)*.08),o.g.traverse(e=>{e.isMesh&&e.material.emissiveIntensity}),o.g.visible=!u,this.scarfs(o,t,i,u),this.opt.core){let e=r.railY+this.sway+.95*i,t=.75+.25*Q(a*9);this.shots.p.put(l,e,0,.115*r.scale,8,1,4,t*(c.lit?1.8:1),0,0,0,0),this.ringAt(l,e,c)}this.gunX=this.gunX??l,c.lit&&this.col(l,f+1.8*i,l,f+5*i,1.1,3,.35,1,.8,.4,.1),_3(c.vx)>3&&b3()<t*14&&this.sparks.add(1,l-Math.sign(c.vx)*.7*i,r.railY+.05,.5,-c.vx*.1,.4,.16,.5,.8,.85,.95,.35,{grow:.5})})}ringAt(){}scarfs(e,t,n,r){E3.set(0,.77,.13),e.who.updateWorldMatrix(!0,!1),E3.applyMatrix4(e.who.matrixWorld);let i=E3.x,a=E3.y,o=E3.z,s=.062*n,c=this.look?.wind||.3;e.scarf.forEach((e,l)=>{e.m.visible=!r;let u=e.p;(y3(u[0][0]-i,u[0][1]-a)>1.2||y3(u[8][0]-i,u[8][1]-a)>1.6)&&u.forEach((e,t)=>{e[0]=e[3]=i,e[1]=e[4]=a-t*s,e[2]=e[5]=o});let d=h3(t,.025);u[0][0]=i+(l?.05:-.05)*n,u[0][1]=a,u[0][2]=o;for(let e=1;e<u.length;e++){let t=u[e],n=(t[0]-t[3])*.955,r=(t[1]-t[4])*.955,i=(t[2]-t[5])*.95;t[3]=t[0],t[4]=t[1],t[5]=t[2];let a=l6(this.t*2.2+e*.35+l*5)-.5;t[0]+=S3(n,-.2,.2)+(c*2.2+a*5)*d*d*9,t[1]+=S3(r,-.2,.2)-9*d*d*4+a*d*d*26,t[2]+=S3(i,-.1,.1)+(.4+a*2)*d*d*5}for(let e=0;e<4;e++)for(let e=1;e<u.length;e++){let t=u[e-1],n=u[e],r=n[0]-t[0],i=n[1]-t[1],a=n[2]-t[2],c=y3(r,i,a)||1e-4,l=(c-s)/c*(e===1?1:.5);n[0]-=r*l,n[1]-=i*l,n[2]-=a*l,e>1&&(t[0]+=r*l,t[1]+=i*l,t[2]+=a*l),n[2]<o-.02&&(n[2]=o)}let f=e.m.geometry.attributes.position;for(let t=0;t<u.length;t++){let r=u[g3(0,t-1)],i=u[h3(u.length-1,t+1)],a=-(i[1]-r[1]),o=i[0]-r[0],s=y3(a,o)||1;a/=s,o/=s;let c=e.w*n*(t?1:.6)*.8;f.setXYZ(t*2,u[t][0]-a*c,u[t][1]-o*c,u[t][2]+.02*l),f.setXYZ(t*2+1,u[t][0]+a*c,u[t][1]+o*c,u[t][2]+.02*l)}f.needsUpdate=!0,e.m.geometry.computeVertexNormals()})}moth(e,t,n){let r=e.x+(e.lvx||0)*n,i=e.y+(e.lvy||0)*n,o=a[e.type],s=T3[e.type],c=t.beat*e.tempo+e.off,l=e.size*e.scale,u=-.2+(e.i*7+e.side+e.type.length)%9*.07,d=.3+.62*Q(c*x3+1.2),f=-.3+e.bank*.1;e.st===`dive`&&(d=-.55+.1*Q(this.t*60+e.i),f=-.15),e.st===`tele`&&(d=1+.25*Q(this.t*70));let p=0,m=1,h=1,g=1;if(e.type===`shutter`&&!e.side&&(d=C3(1.34,d,e.open)),e.type===`mirror`&&!e.side&&(p=1-e.open*.9,d*=.6),e.tint&&e.type===`mote`&&(i6.set(e.tint),m=i6.r*2.2+.1,h=i6.g*2.2+.1,g=i6.b*2.2+.1),e.type===`diptych`){let t=e.tint?[1.5,.62,.25]:[.35,.75,1.6];[m,h,g]=t}e.angry&&(m*=1.5,h*=.55,g*=.55),t.loop%3==1&&(g*=1.25,m*=.85);let _=e.pulse*(e.side?1:.7)+(e.fusing||0)*.8*(.5+.5*Q(this.t*30))+(e.st===`tele`?.8:0)+(e.type===`mirror`&&e.open>.5&&!e.side?.7:0),v=e.side?.3:S3(1-e.hp/g3(1,Math.ceil(o.hp)),0,.7),y=e.flash*e.flash*.9,b=p3(e.rot),x=Q(e.rot);for(let t of e.side?[e.side]:[-1,1]){let n=e.side?0:t*l*.02;this.wings.add(r+n*b,i+n*x,u,l,e.rot,f,d,t,s,y,_,v,m,h,g,p)}i6.set(e.tint&&typeof e.tint==`string`?e.tint:e.type===`diptych`?e.tint?`#ff8a2a`:`#5aa8ff`:o.glass),e.angry&&i6.setRGB(1,.2,.1),i6.multiplyScalar(.7+_),r6.set(f,0,e.rot),e6.setFromEuler(r6);let S=l*(e.side?.34:.42);if(E3.set(r,i,u+.03),n6.setScalar(S),t6.compose(E3,e6,n6),this.bodies[o.body].add(t6,i6),e.link&&e.link.on&&e.tint){let t=e.link,n=e.st===`dive`;this.col(r,i,t.x,t.y,n?.3:.12,4,n?1.6:.55,1,n?.32:.75,n?.12:.45,.1)}e.fusing&&e.mate&&e.side<0&&this.col(r,i,e.mate.x,e.mate.y,.22,4,e.fusing*1.3,1,.45,.2,.1),e.stolen&&this.glow(e.x,e.y-.3,.5,.05,1.6,1.4,.5)}show(e,t,n,r,i,a,o=0,s=0,c=0){let l=this.props[e][t];return l?(l.visible=!0,l.position.set(n,r,i),l.scale.setScalar(a),l.rotation.set(o,s,c),l):null}boss(e,t,n){let r=this.t,i=t.k,a=e.z||0,o=e.id,s=t.beat;if(o===`foreman`){for(let t of e.units)if(t.p.on){let e=.22+.5*Q((s*(t.gen?2:1)+t.i*.5)*x3);for(let n of t.side?[t.side]:[-1,1])this.wings.add(t.x,t.y,a,t.size,t.rot,-.25,e,n,T3.foreman,t.p.flash**2*.5,t.pulse*.6,1-t.p.hp/t.p.max,1,1,1,0);i6.set(`#f2c14e`).multiplyScalar(.8+t.pulse),r6.set(-.25,0,t.rot),e6.setFromEuler(r6),E3.set(t.x,t.y,a+.04),n6.setScalar(t.size*.42),t6.compose(E3,e6,n6),this.bodies.body_c.add(t6,i6)}}if(o===`oldrime`){let t=.2+.42*Q(s*m3),n=4.4*i;for(let r of[-1,1])this.wings.add(e.x,e.y,a,n,e.rot,-.25,t,r,T3.oldrime,e.core.flash**2*.5,.3,1-e.frac,1,1,1,0);i6.set(`#a8dcf0`),r6.set(-.25,0,e.rot),e6.setFromEuler(r6),E3.set(e.x,e.y,a+.05),n6.setScalar(n*.44),t6.compose(E3,e6,n6),this.bodies.body_d.add(t6,i6);let o=0;for(let t of e.spikes)t.on&&this.show(`icicle`,o++,t.x,t.y,a+.4,.62*i*(t.grow??1),0,r*2,t.a+m3/2).position.set(t.x-p3(t.a)*-.4*i,t.y-Q(t.a)*-.4*i,a+.4)}if(o===`sisters`){for(let t of e.u)if(t.on){let e=.15+.5*Q(s*x3/1.5+t.i),n=3.1*i;for(let r of[-1,1])this.wings.add(t.x,t.y,a,n,t.rot,-.22,e,r,T3.sister,t.flash**2*.5,+t.open,1-t.hp/t.max,1,1-.15*t.open,1,.92*(1-t.open));i6.setRGB(1,.7,.9).multiplyScalar(.5+1.6*t.open),r6.set(-.22,0,t.rot),e6.setFromEuler(r6),E3.set(t.x,t.y,a+.04),n6.setScalar(n*.42),t6.compose(E3,e6,n6),this.bodies.body_b.add(t6,i6)}}if(o===`vesper1`||o===`vesper2`){let t=1.6*i;this.show(`kite`,0,e.x,e.y,a,t,-.35,0,e.rot);for(let t of[-1,1])this.bw.kite.add(e.x,e.y+.1,a-.05,6.4*i,e.rot,-.35,.16+.1*Q(r*3+t),t,0,e.body.flash**2*.4,.15+(e.mode===`warn`?.6*(.5+.5*Q(r*24)):0),1-e.frac,1,1,1,0);let n=this.vesper;n.visible=!0,n.position.set(e.x+Q(e.rot)*.5*i,e.y-.75*i,a+.55*i),n.scale.setScalar(1.25*i),n.rotation.set(0,m3,-e.rot*.6),n.rotation.order=`ZYX`,n.userData.h.rotation.set(-.12+.08*Q(r*3),.25*Q(r*1.1),0),n.userData.tl.rotation.z=Q(r*5)*.4}if(o===`saltwing`){let t=11*e.sz,n=.14+.3*Q(s*m3)+(e.swoop?-.15:0);for(let r of e.wings)this.bw.saltwing.add(e.x,e.y,a,t,e.rot,-.22,n,r.s,0,r.flash**2*.16,.1+.22*(1-s%1),(1-e.frac)*.7,1,1,1,0);i6.set(`#e8762a`),r6.set(-.22,0,e.rot),e6.setFromEuler(r6),E3.set(e.x,e.y+.2*e.sz,a+.1),n6.setScalar(3*e.sz),t6.compose(E3,e6,n6),this.bodies.body_c.add(t6,i6),this.show(`wheel`,0,e.wheel.x,e.wheel.y,a+.75*e.sz,1.25*e.sz,0,0,-e.spin*2),this.glow(e.wheel.x,e.wheel.y,.9*e.sz,.03,2.2+3*e.wheel.flash,1+2*e.wheel.flash,.3,.8)}if(o===`choir`)for(let t of e.u){let n=.12+.34*Q(s*m3+t.i*2),r=t.size;for(let i of[-1,1])this.bw.choir.add(t.x,t.y,a+t.i*.1,r,t.rot,-.22,n,i,0,t.flash**2*.3,.08+t.open*.75,(1-e.frac)*.7,...[[1,1,1],[1.15,.92,.8],[.8,.95,1.25]][t.i],0);i6.set([`#ffe89a`,`#ffb0a0`,`#a0c8ff`][t.i]).multiplyScalar(.5+1.4*t.open),r6.set(-.22,0,t.rot),e6.setFromEuler(r6),E3.set(t.x,t.y+.1,a+.05+t.i*.1),n6.setScalar(r*.36),t6.compose(E3,e6,n6),this.bodies.body_a.add(t6,i6),this.show(`pipes`,t.i,t.x,t.y-.42*r*.36,a+.3*i+t.i*.1,r*.24,-.1,0,t.rot+m3),t.open>.5&&b3()<.5&&this.sparks.add(2,t.x,t.y-.3,.3,0,0,.2,.5,1.6,1.4,.8,.6*t.open,{grow:5,drag:0,width:.1})}if(o===`larva`){let t=0,n=0;e.segs.forEach((e,r)=>{if(!e.on)return;let o=.5+.5*Q(s*x3-r*.8),c=this.props.segm;if(e.head)this.show(`larva_head`,n++,e.x,e.y,a+.1,1.02*i*(1+.1*e.flash),0,0,e.rot),this.glow(e.x,e.y,.9,.03,.6,2,1.4,.6);else{let n=t++;this.show(`larva_seg`,n,e.x,e.y,a,+i*(1+.06*o+.12*e.flash),0,Q(s*m3-r*.7)*.5,e.rot);let l=1-e.hp/e.max;c[n].emissive.setRGB(C3(.18,1,l),C3(.77,.25,l),C3(.54,.1,l)),c[n].emissiveIntensity=.5+.9*o+e.flash*3}})}if(o===`emperor`){let t=12.6*e.sz,n=.1+.3*Q(s*m3/2);if(e.y>-4){for(let r of e.wings)this.bw.emperor.add(e.x,e.y,a,t,e.rot,-.2,n,r.s,0,r.flash**2*.16,.12+.25*(1-s%1),(1-e.frac)*.7,1,1,1,0);i6.set(`#5fd0d0`),r6.set(-.2,0,e.rot),e6.setFromEuler(r6),E3.set(e.x,e.y,a+.2),n6.setScalar(3.3*e.sz),t6.compose(E3,e6,n6),this.bodies.body_c.add(t6,i6),this.show(`shipback`,0,e.x,e.y+.55*e.sz,a-.2,1.55*e.sz,.3,0,e.rot),this.glow(e.x,e.y+1.2*e.sz,1,.03,3+3*e.head.flash,1.6+2*e.head.flash,.5,.8)}if(e.sub>.05&&e.sub<.95||e.intro>.3)for(let t=0;t<2;t++)this.sparks.add(1,e.x+$(-5,5),this.F.railY+$(0,1.5),-1.5,$(-2,2),$(2,5),$(.6,1.4),1.2,.55,.62,.66,.5,{grow:1.2,grav:4})}if(o===`rosace`){let t=this.R=this.rose,n=e.R,i=this.rose.mesh;i.visible=!0;let o=1-e.frac,c=(e,n,r,i,o,s,c,l,u)=>{t.M[e].set(n,r,i+a,o),t.X[e].set(s,c,l,u)},l=(e,t,n)=>m3/2-(e+n)*x3/t,u=e=>.1+.5*g3(0,1-_3(((s*2-e)%16+16)%16));e.outer.forEach((e,t)=>c(24+t,e.x,e.y,0,e.a-l(t,16,.5),e.on?n:0,0,e.flash**2*.7,u(t)+(1-e.hp/e.max)*.5)),e.moons.forEach((t,i)=>c(16+i,t.x,t.y,.25,t.a-l(i,8,0)+(e.out>.5?r*1.5:0)*e.out,t.on?n*(1+.15*e.out):0,0,t.flash**2*.7,.12+.5*e.out)),e.petals.forEach((t,r)=>c(r,t.x,t.y,.4,t.a-l(r,8,0),t.on?n:0,e.open*.7,t.flash**2*.7,.15+.4*e.open));for(let t=0;t<8;t++){let r=-e.a*.8+(t+.5)*x3/8,i=n*.4;c(8+t,e.x+p3(r)*i,e.y+Q(r)*i,.1,r-l(t,8,.5),n,0,e.core.flash*.1,.12)}c(40,e.x,e.y,.5,r*.4,n*(1+.08*Q(s*x3)+.25*e.open),0,e.core.flash**2*.6,.4+1.4*e.open),this.glow(e.x,e.y,1.6+1.4*e.open,.03,2.4,1.9,.8,.5+.4*e.open);for(let t of[-1,1])this.wings.add(e.x,e.y,a-.4,n*3,0,-.1,.1+.12*Q(s*m3/2),t,T3.prism,0,.12,o*.6,.55,.55,.7,0)}}homeDraw(e){let t=this.home,n=this.R;t.t+=e,n.mesh.visible=!0;let r=2.74*this.F.H/14.4,i=8.29*this.F.H/14.4,a=t.t;for(let e=0;e<41;e++){let o=t.from[e],s=n.c[e],c=w3((a-.5-e%8*.12-v3(e/8)*.22)/1.9);b3()*0;let l=s[0]*r,u=i+s[1]*r,d=(1-c)*1.4,f=o[4]||3.5,p=o[4]?o[0]:p3(e*2.4)*9,m=o[4]?o[1]:7+Q(e*2.4)*5;n.M[e].set(C3(p,l,c)+Q(c*m3)*p3(e*1.7)*2.4,C3(m,u,c)+Q(c*m3)*Q(e*2.3)*1.8,C3(o[2],-1.2,c),C3(o[3],0,c)+d*Q(e)),n.X[e].set(C3(f,r,c)*(a>4.6?g3(0,1-(a-4.6)*1.2)*0+1:1),(1-c)*1.2,g3(0,.8-_3(a-.5-e*.03-1.9)*3),.3+.9*w3((a-3.2)/1.5))}if(a>3.6&&!t.done&&(t.done=!0,this.white=1.1*g3(.4,this.opt.flash),this.ring(0,i,1,30,1.2,4,3,2,.1)),a>3.75&&this.p.c&&this.bd.u.tA.value!==this.p.c){let e=this.bd.u;e.tA.value=this.p.c,e.gA.value=this.p.cg,this.mix=0,this.crashT=99,e.uMix.value=0,e.uFog.value.set(.5,.38,.3),e.uHaze.value.set(1.3,.8,.5),e.uFogK.value=6e-4,e.uSunUv.value.set(.5,.575),e.uShaft.value=.5,this.calmed=!0}a>3.75&&(this.mix=0,n.mesh.visible=!1,this.heal=g3(0,.45-(a-3.75)*.3),this.healed=!0)}extras(e,t,n){let r=this.F,i=r.scale,a=this.t,o=0,s=0;(e.boss&&!e.boss.dead?e.boss.id:``)===`oldrime`&&(s=6);for(let t of e.haz)if(t.on){if(t.kind===`block`&&(this.show(`iceblock`,o++,t.x,t.y,0,.92*i*(1+t.flash*.06),0,a*.2,t.rot),this.col(t.x,t.y+.8*i,t.x-t.rot*3,r.H+1,.06,5,1,.1,.08,.06,-.05)),t.kind===`icicle`&&(this.show(`icicle`,s++,t.x,t.y+.6*i,.1,.95*i),t.st===0&&this.col(t.x,r.railY+.3,t.x,r.H,.5*i,1,.8,.5,.8,1.2)),t.kind===`swing`&&(this.show(`hook`,0,t.x,t.y,.2,1.7*i,0,0,t.ang),this.show(`iceblock`,o++,t.x,t.y-.2,.15,.62*i,0,0,t.ang),this.col(t.x,t.y+1.2*i,t.ox,t.oy,.09,5,1,.07,.07,.08,0),t.warnK<1&&this.col(t.ox-Q(t.amp)*t.len,r.railY+.5,t.ox+Q(t.amp)*t.len,r.railY+.5,.7,1,1,1.3,.5,.2)),t.kind===`column`){let n=t.warn*e.d.warn;t.st===0?this.col(t.x,r.railY,t.x,r.H,t.w,1,.5+1.1*t.t/n,1.4,.8,.35):(this.col(t.x,r.railY-.3,t.x,r.H+.5,t.w*1.35*h3(1,t.t*14),0,h3(1,(t.hold-t.t)*9),1.3,.85,.4),b3()<.5&&this.bd.light(t.x,r.H*.5,3,2,1))}if(t.kind===`bolt`){let n=t.warn*e.d.warn;t.st===0?this.col(t.x,r.railY,t.x,r.H,t.w,1,.5+1.2*t.t/n,.6,.9,1.7):(this.col(t.x,r.railY,t.x,r.H+1,t.w*2.6,2,1.3*h3(1,(t.hold-t.t)*9),.7,.85,1.5),this.bd.light(t.x,r.H*.4,4,5,8))}}if(e.zone===`icearch`&&(e.walls[0]>.02||e.walls[1]>.02))for(let t of[-1,1]){let n=e.walls[t<0?0:1],a=t*(e.hw-n+1.05*i);for(let e=0;e<5;e++)this.show(`icewall`,(t<0?0:5)+e,a+t*(.1+e%2*.35+e*.22)*i,r.railY+(.2+e*.95)*i,-.25+e%2*.45,1,0,e*2.1+t,(e%2?.25:-.2)*t).scale.set((1.9-e*.22)*i,(1.5-e*.06)*i,(1.5-e*.15)*i)}if(e.bigLens&&!this.home){let t=e.bigLens;this.show(`biglens`,0,t.x,t.y,-.3,t.r*1.02,0,Q(a*.6)*.35,t.a),this.bd.light(t.x,t.y,.5,.4,.25)}let c=0;for(let t of e.picks)if(t.on){let e=Q(a*3+t.t)*.06;if(t.kind===`beacon`)this.show(`beaconlens`,0,t.x,t.y+.35*i+e,.4,1.35*i,0,a*2.2,0),this.glow(t.x,t.y+.35*i,1.8,.04,3,2.3,1,.7),this.col(t.x,t.y,t.x,r.H,1,3,.28+.1*Q(a*6),1.2,.9,.4,-.1);else{let n=c++,r=this.props.pick[n];if(!r)continue;r.visible=!0;let o=t.y+.3*i+e;r.position.set(t.x,o,.4),r.scale.setScalar(.95*i),r.rotation.set(0,Q(a*2.2+t.t)*.5,0);let s=i6.set(t.kind===`pane`?`#bcd8ff`:{wide:`#58C4F2`,strong:`#F0643C`,homing:`#7FE0A0`,clear:`#FFE14D`}[t.lens]);r.userData.m.color.copy(s),r.userData.m.emissive.copy(s),this.pickMark(t,t.x,o,i),this.glow(t.x,o,1.1*i,.04,s.r*1.6,s.g*1.6,s.b*1.6,.6),t.rest>3&&v3(a*10)%2&&(r.visible=!1)}}if(e.lamp&&e.lamp.hp>0){let t=e.lamp,n=e.zone===`quay`,o=t.y+Q(a*.9)*.05;this.show(n?`dockbell`:`secretlamp`,0,t.x,o,.1,(n?1.5:1.35)*i,0,0,Q(a*1.3)*.08+t.flash*.4*Q(a*30)),this.col(t.x,o+.5*i,t.x,r.H+1,.05,5,1,.05,.05,.06,0),Q(a*1.4)>.93&&this.glow(t.x+.1,o+.12,.28,.06,2.4,2,1.4),t.flash>.5&&this.glow(t.x,o,.9,.05,2,1.4,.6)}if(e.beam){let t=e.beam,n=t.w||.1;this.col(t.x*.15,r.H+6,t.x,r.railY-.5,n*3.4,3,1.5,1.35,1.1,.62,.3),this.bd.light(t.x,r.railY+3,9,7.5,4.5),this.bd.light(t.x*.6,r.H*.6,7,6,4),b3()<.8&&this.spark(t.x+$(-n,n),r.railY+$(0,8),2,4,4,3.2,1.6,.07,.5)}}pickMark(e,t,n,r){if(e.kind===`pane`||{wide:3,strong:1,homing:2,clear:1}[e.lens],e.lens===`wide`)for(let e=-1;e<=1;e++)this.shots.p.put(t+e*.11*r,n,e*.5,.04*r,6,2.6,4,1,0,0,0,0);else if(e.lens===`strong`)this.shots.p.put(t,n,0,.085*r,6,2,5,1,0,0,0,0);else if(e.lens===`homing`)for(let e=0;e<3;e++){let i=this.t*3+e*2.1;this.shots.p.put(t+p3(i)*.13*r,n+Q(i)*.13*r,-i,.036*r,6,2,6,1,0,0,0,0)}}shotsDraw(e,t){let n=this.shots.p,r=this.t;for(let r of e.bolts)if(r.on&&!e.over){let e=r.prism?r.hue:{clear:0,wide:4,strong:5,homing:6}[r.kind],i=r.kind===`strong`?2.2:r.kind===`homing`?1.8:2.3;n.put(r.x+r.vx*t,r.y+r.vy*t,r.a,r.r*(r.kind===`strong`?1.25:1.5),6,i,e,r.sun?1.5:1,0,0,0,0)}for(let i of e.shots)if(i.on){let e=h3(1,i.t*9),a=i.kind,o=a===0||a===2?0:a===5?r*5:i.a,s=a===1?1.35:a===3?1.15:a===4?1.4:1;n.put(i.x+i.vx*t,i.y+i.vy*t,o,i.r*(1.15+.1*Q(r*12+i.bx))*(.3+.7*e),a,s,0,1,0,0,0,0)}}flock(e){for(let t=0;t<16;t++){let n=t*1.7,r=e*(.22+t%5*.03)+n,i=3.6+p3(r)*(3.2+t%4*1.5),a=9.2+Q(r*1.3+n)*(1.6+t%3*.8),o=-6+Q(r)*7,s=1.1+t%3*.3,c=t%10,l=-Q(r)*.5,u=.3+.6*Q(e*(6+t%3)+n);for(let e of[-1,1])this.wings.add(i,a,o,s,l,-.2,u,e,c,0,.25,0,1,1,1,0);i6.set(`#ffcc88`),r6.set(-.2,0,l),e6.setFromEuler(r6),E3.set(i,a,o+.03),n6.setScalar(s*.42),t6.compose(E3,e6,n6),this.bodies.body_a.add(t6,i6)}}};function l6(e){let t=v3(e),n=e-t,r=e=>{let t=Q(e*127.1)*43758.5453;return t-v3(t)};return C3(r(t),r(t+1),n*n*(3-2*n))}var u6={quay:{bpm:96,bars:24,len:60},chapel:{bpm:104,bars:24,len:55.384625850340136},icearch:{bpm:112,bars:24,len:51.42857142857143},blacksea:{bpm:120,bars:24,len:48},lantern:{bpm:126,bars:24,len:45.714285714285715},menu:{bpm:76,bars:16,len:50.526326530612245},victory:{bpm:88,len:38.18181405895692}},d6={v_intro_0:2.75,v_intro_1:1.92,v_intro_2:2.91,v_intro_3:1.33,v_quay_0:3.52,v_quay_1:1.52,v_chapel_0:1.52,v_chapel_1:2.42,v_icearch_0:1.43,v_icearch_1:2.81,v_blacksea_0:2.46,v_blacksea_1:2.69,v_lantern_0:1.75,v_lantern_1:2.88,v_ending_0:1.92,v_ending_1:1.94,v_ending_2:1.26,v_ending_3:2.18,v_ending_4:1.94,v_ending_5:.87,v_night_0:2.94,v_storm_0:2.52,v_split_0:3.29,v_fuse_0:2.76,v_quay_rest_0:.97,v_quay_rest_1:2.41,v_quay_mini_0:2.49,v_quay_boss_0:2.11,v_quay_end_0:1.68,v_quay_end_1:2.36,v_chapel_rest_0:3.01,v_chapel_mini_0:2.06,v_chapel_mini_1:2.11,v_chapel_miniend_0:2.13,v_chapel_boss_0:2.28,v_chapel_end_0:2.69,v_chapel_end_1:1.79,v_icearch_rest_0:2.19,v_icearch_rest_1:1.45,v_icearch_rest_2:1.61,v_icearch_mini_0:2.87,v_icearch_boss_0:2.83,v_icearch_end_0:1.95,v_blacksea_rest_0:2.27,v_blacksea_rest_1:.94,v_blacksea_rest_2:2.16,v_blacksea_mini_0:2.41,v_blacksea_miniend_0:2.34,v_blacksea_miniend_1:1.39,v_blacksea_boss_0:2.67,v_blacksea_end_0:1.96,v_lantern_rest_0:1.87,v_lantern_mini_0:2.44,v_lantern_boss_0:1.54,v_lantern_last_0:1.58,v_lens_0:2.16,v_beacon_0:2.26,v_clean_0:2.17,v_crack_0:1.67,v_last_0:2.16,v_thief_0:2.32,v_mirror_0:2.4,v_shutter_0:2.32,v_secret_0:1.65,v_again_0:1.32},f6=.25,p6=(e,t,n)=>Math.max(t,Math.min(n,e)),m6=[`shot`,`wide`,`strong`,`homing`,`hit`,`break`,`burst`,`split`,`eshot`,`needle`,`ping`,`dive`,`flutter`,`entry`,`icefall`,`icebreak`,`bossHit`],h6=`fuse.shut.open.warn.heavy.hum.paneCrack.paneFix.lost.pickup.upgrade.beaconReady.beacon.chain0.chain1.chain2.chain3.chain4.chain5.chain6.chain7.chainBreak.clean.roar0.roar1.roar2.roar3.roar4.bossPhase.bossDie.crash_metal.crash_stone.crash_ice.crash_wood.bellBig.secret.goal.steal.uiMove.uiOk.uiBack.uiNo.uiSlide.uiOpen.tubeOn.start.thunder.wave.groan.whistle`.split(`.`),g6={shot:.05,wide:.05,strong:.05,homing:.05,hit:.035,bossHit:.05,eshot:.05,needle:.07,entry:.3,dive:.15,break:.03,flutter:.3,ping:.06,shut:.08},_6=class{constructor(e=`./audio/`){this.base=e,this.buf={},this.last={},this.vol={music:.8,effects:.85,voices:1,menus:.7},this.layers=null,this.theme=null,this.amb=null,this.level=0,this.on=!1}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=5,n.attack.value=.003,n.release.value=.18,this.out=t.createGain(),this.out.connect(n),n.connect(t.destination),this.bus={};for(let e of[`music`,`effects`,`voices`,`menus`])(this.bus[e]=t.createGain()).connect(this.out);this.duck=t.createGain(),this.duck.connect(this.bus.music),this.ambG=t.createGain(),this.ambG.connect(this.bus.effects),this.setVol(this.vol)}async unlock(){if(this.init(),this.ctx&&this.ctx.state!==`running`)try{await this.ctx.resume()}catch{}this.on=!0}setVol(e){if(this.vol={...this.vol,...e},!this.ctx)return;let t=this.ctx.currentTime;for(let e in this.bus)this.bus[e].gain.setTargetAtTime((this.vol[e]??1)**1.6*{music:.95,effects:.8,voices:1.25,menus:.55}[e],t,.03)}async get(e){return this.buf[e]?this.buf[e]:this.buf[e]=(async()=>{let t=await(await fetch(this.base+e+`.mp3`)).arrayBuffer();return new Promise((e,n)=>this.ctx.decodeAudioData(t,e,n))})().then(t=>this.buf[e]=t).catch(t=>(console.warn(`sound`,e,t),delete this.buf[e],null))}async preload(){if(this.init(),!this.ctx)return;let e=[...m6.flatMap(e=>[0,1,2,3].map(t=>`s_${e}_${t}`)),...h6.map(e=>`s_`+e)],t=0;await Promise.all(Array.from({length:6},async()=>{for(;t<e.length;)await this.get(e[t++])}))}play(e,t={}){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime;if(n-(this.last[e]||-9)<(t.gap??g6[e]??.02))return;this.last[e]=n;let r=m6.includes(e),i=this.buf[r?`s_${e}_${this.rr=((this.rr||0)+1+(Math.random()*2|0))%4}`:`s_`+e];if(!i||!i.duration)return;let a=this.ctx.createBufferSource();a.buffer=i,a.playbackRate.value=(t.rate||1)*(r?1+(Math.random()-.5)*.12:1);let o=this.ctx.createGain();o.gain.value=t.vol??1,a.connect(o);let s=o;if(t.x!==void 0&&this.ctx.createStereoPanner){let e=this.ctx.createStereoPanner();e.pan.value=p6(t.x/13,-.85,.85),o.connect(e),s=e}return s.connect(this.bus[t.bus||`effects`]),a.start(),a}async music(e,t=1){if(!this.ctx||this.theme===e&&this.rate===t)return;this.theme=e,this.rate=t;let n=u6[e]||{bpm:60},r=n.bars&&e!==`menu`?[`calm`,`tense`,`danger`].map(t=>`m_${e}_${t}`):[`m_`+e],i=await Promise.all(r.map(e=>this.get(e)));if(this.theme!==e||i.some(e=>!e))return;this.stopMusic(1.2);let a=this.ctx,o=a.currentTime+.08,s=i.map((e,r)=>{let i=a.createBufferSource();i.buffer=e,i.playbackRate.value=t,n.bars&&(i.loop=!0,i.loopStart=f6,i.loopEnd=f6+n.len);let s=a.createGain();return s.gain.value=0,i.connect(s),s.connect(this.duck),i.start(o,n.bars?f6:0),{s:i,g:s}});this.layers={L:s,t0:o,bpm:n.bpm*t,name:e},s[0].g.gain.setTargetAtTime(1,o,.4),this.setLevel(this.level,!0);for(let e in this.buf)e.startsWith(`m_`)&&!r.includes(e)&&delete this.buf[e]}stopMusic(e=.8){if(!this.layers)return;let t=this.ctx.currentTime;for(let n of this.layers.L)n.g.gain.cancelScheduledValues(t),n.g.gain.setTargetAtTime(0,t,e/3),n.s.stop(t+e*2);this.layers=null}silence(e=.6){this.theme=null,this.stopMusic(e)}setLevel(e,t){this.level=e;let n=this.layers;if(!n||n.L.length<3)return;let r=this.ctx,i=240/n.bpm,a=r.currentTime-n.t0,o=t?r.currentTime:n.t0+Math.ceil(a/i*2)*i/2;[1,p6(e,0,1),p6(e-1,0,1)].forEach((e,t)=>{t&&n.L[t].g.gain.setTargetAtTime(e,Math.max(o,r.currentTime),.25)})}beat(){let e=this.layers;if(!e||!this.ctx||this.ctx.state!==`running`)return null;let t=this.ctx.outputLatency||this.ctx.baseLatency||0;return(this.ctx.currentTime-e.t0-t)*e.bpm/60}async ambience(e,t=.5){if(!this.ctx||this.ambN===e)return;this.ambN=e;let n=e&&await this.get(`a_`+e);if(this.ambN!==e)return;let r=this.ctx.currentTime;if(this.amb&&=(this.amb.g.gain.setTargetAtTime(0,r,.5),this.amb.s.stop(r+3),null),!n)return;let i=this.ctx.createBufferSource();i.buffer=n,i.loop=!0,i.loopStart=f6,i.loopEnd=n.duration-f6;let a=this.ctx.createGain();a.gain.value=0,a.gain.setTargetAtTime(t,r,1),i.connect(a),a.connect(this.ambG),i.start(0,f6),this.amb={s:i,g:a}}async roll(e){if(!this.ctx)return;if(!this.rollS){if(this.rollL)return;this.rollL=1;let e=await this.get(`a_roll`);if(!e)return;let t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0,t.loopStart=f6,t.loopEnd=2.25;let n=this.ctx.createGain();n.gain.value=0,t.connect(n),n.connect(this.bus.effects),t.start(0,f6),this.rollS={s:t,g:n}}let t=this.ctx.currentTime;this.rollS.g.gain.setTargetAtTime(e*.5,t,.04),this.rollS.s.playbackRate.setTargetAtTime(.7+e*.6,t,.06)}async say(e){if(!this.ctx)return 0;let t=await this.get(`v_`+e);if(!t)return 0;let n=this.ctx,r=n.currentTime;if(this.voice)try{this.voice.stop()}catch{}let i=n.createBufferSource();i.buffer=t,i.connect(this.bus.voices),i.start(),this.voice=i;let a=this.duck.gain;return a.cancelScheduledValues(r),a.setTargetAtTime(.63,r,.06),a.setTargetAtTime(1,r+t.duration,.25),t.duration}hush(){if(this.voice)try{this.voice.stop()}catch{}}len(e){return d6[`v_`+e]||2}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}},v6={left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],fire:[`Space`,`KeyW`],slow:[`ShiftLeft`,`KeyS`],pause:[`Escape`,`KeyP`],left2:[`ArrowLeft`],right2:[`ArrowRight`],fire2:[`Enter`,`ArrowUp`],left1:[`KeyA`],right1:[`KeyD`],fire1:[`Space`,`KeyW`],slow1:[`ShiftLeft`,`KeyS`],slow2:[`ArrowDown`,`ShiftRight`]},y6={fire:[0,7,5],slow:[6,4],pause:[9]},b6=e=>({Space:`Space`,ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,ShiftLeft:`Left Shift`,ShiftRight:`Right Shift`,Escape:`Esc`,Enter:`Enter`,ControlLeft:`Left Ctrl`,ControlRight:`Right Ctrl`})[e]||e.replace(/^Key|^Digit/,``),x6=(e,t=``)=>(/054c|sony|dualshock|dualsense/i.test(t)?[`✕`,`○`,`□`,`△`,`L1`,`R1`,`L2`,`R2`,`Create`,`Options`]:[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`View`,`Menu`])[e]||`Button `+e,S6=class{constructor(e){this.el=e,this.down=new Set,this.dev=`keys`,this.keys=structuredClone(v6),this.pad=structuredClone(y6),this.mouse={x:null,fire:!1,live:!1},this.touch=null,this.menu=[],this.onDevice=()=>{},this.capture=null,this.padPrev={},this.auto=!0,this.sens=1.25,this.rep=0,this.playing=!1,this.buf=0,this.hold=!1,this.holdOn=!1,this.oneHand=!1,addEventListener(`keydown`,e=>{if(this.capture){e.preventDefault();let t=this.capture;this.capture=null,t(e.code===`Escape`?null:e.code,`key`)}else e.target.tagName!==`INPUT`&&(/^(Arrow|Space|Tab|Backspace|Enter)/.test(e.code)&&e.preventDefault(),(!e.repeat||/^Arrow/.test(e.code))&&this.nav(e.code,e.repeat),e.repeat||(this.down.add(e.code),this.setDev(`keys`),this.mouse.live=!1,this.keys.fire.includes(e.code)&&(this.buf=.12,this.holdOn=!this.holdOn)))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>{this.down.clear(),this.mouse.fire=!1,this.touch=null}),addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(Math.abs(e.movementX)+Math.abs(e.movementY)<1||(this.mouse.x=e.clientX,this.mouse.live=!0,this.dev!==`mouse`&&this.setDev(`mouse`)))}),e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`touch`){if(this.setDev(`touch`),!this.touch){this.touch={id:t.pointerId,x:t.clientX,dx:0};try{e.setPointerCapture(t.pointerId)}catch{}}}else this.setDev(`mouse`),this.mouse.x=t.clientX,this.mouse.live=!0,this.mouse.fire=!0;t.preventDefault()}),e.addEventListener(`pointermove`,e=>{this.touch&&e.pointerId===this.touch.id&&(this.touch.dx+=e.clientX-this.touch.x,this.touch.x=e.clientX)});let t=e=>{e.pointerType===`touch`?this.touch&&e.pointerId===this.touch.id&&(this.touch=null):this.mouse.fire=!1};addEventListener(`pointerup`,t),addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault())}setDev(e){this.dev!==e&&(this.dev=e,this.onDevice(e))}nav(e,t){let n={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,KeyW:`up`,KeyS:`down`,KeyA:`left`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`,KeyR:`retry`,KeyQ:`prev`,KeyE:`next`}[e];this.keys.pause.includes(e)?t||this.menu.push(this.playing||!n?`pause`:n):n&&(!t||n!==`ok`&&n!==`back`)&&this.menu.push(n)}pads(){return navigator.getGamepads?[...navigator.getGamepads()].filter(e=>e&&e.connected):[]}poll(e){this.buf=Math.max(0,this.buf-e);for(let t of this.pads()){let n=this.padPrev[t.index]||={b:[],t:0,d:null},r=t.buttons.map(e=>e.pressed);r.forEach((e,t)=>{if(e&&!n.b[t]){if(this.setDev(`pad`),this.capture){let e=this.capture;this.capture=null,e(t,`pad`);return}t===0&&this.menu.push(`ok`),t===1&&this.menu.push(`back`),this.pad.pause.includes(t)&&this.menu.push(`pause`),t===3&&this.menu.push(`retry`),t===4&&this.menu.push(`prev`),t===5&&this.menu.push(`next`),this.pad.fire.includes(t)&&(this.buf=.12,this.holdOn=!this.holdOn)}}),n.b=r;let i=t.axes[0]||0,a=t.axes[1]||0,o=r[12]||a<-.6?`up`:r[13]||a>.6?`down`:r[14]||i<-.6?`left`:r[15]||i>.6?`right`:null;o&&(o===n.d?(n.t-=e,n.t<=0&&(this.menu.push(o),n.t=.11)):(this.menu.push(o),n.t=.38,this.setDev(`pad`))),n.d=o}}padMove(e){let t=e.axes[0]||0,n=Math.abs(t)<.16?0:Math.sign(t)*Math.min(1,(Math.abs(t)-.16)/.72);return e.buttons[14]?.pressed&&(n=-1),e.buttons[15]?.pressed&&(n=1),n}any(e){return e.some(e=>this.down.has(e))}read(e,t,n,r,i=99){let a={x:0,slow:!1,fire:!1,tx:null},o=t>1,s=this.keys,c=o?e?`2`:`1`:``,l=s[`left`+c],u=s[`right`+c];a.x=+!!this.any(u)-!!this.any(l),a.slow=this.any(s[`slow`+c]),a.fire=this.any(s[`fire`+c]);let d=this.pads(),f=o?d.length>1?d[e]:e===1?d[0]:null:d[0];if(f){let e=this.padMove(f);e&&(a.x=e,this.setDev(`pad`)),this.pad.fire.some(e=>f.buttons[e]?.pressed)&&(a.fire=!0),this.pad.slow.some(e=>f.buttons[e]?.pressed)&&(a.slow=!0)}if(e===0){if(a.x&&(this.mouse.live=!1),!o&&this.mouse.live&&this.mouse.x!==null&&this.dev===`mouse`&&(a.tx=r(this.mouse.x)),this.mouse.fire&&(a.fire=!0),this.touch){let e=this.touch;e.tx=Math.max(-i,Math.min(i,(e.tx??n)+r(e.dx*this.sens,!0))),e.dx=0,a.tx=e.tx,this.auto&&(a.fire=!0),this.tap=!0}this.dev===`touch`&&!this.touch&&(a.fire=!1)}return e===1&&o&&this.touch&&this.dev,this.buf>0&&e===0&&(a.fire=!0),this.hold&&this.dev!==`touch`&&(a.fire=this.holdOn||a.fire),this.oneHand&&(a.fire=!0),a}rumble(e,t){for(let n of this.pads())n.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.7}).catch?.(()=>{});if(this.dev===`touch`&&navigator.vibrate)try{navigator.vibrate(Math.min(60,t*.3))}catch{}}},C6=1,w6=globalThis.mothglass,T6={},E6=async e=>{try{if(w6)return await w6.load(e);let t=localStorage.getItem(`mothglass.`+e)??null;if(t)return JSON.parse(t);let n=localStorage.getItem(`mothglass.`+e+`.bak`);return n?JSON.parse(n):null}catch{try{return JSON.parse(localStorage.getItem(`mothglass.`+e+`.bak`))}catch{return T6[e]||null}}},eb=async(e,t)=>{T6[e]=t;try{if(w6)return await w6.save(e,t);let n=`mothglass.`+e,r=localStorage.getItem(n);return r&&localStorage.setItem(n+`.bak`,r),localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}},tb=()=>({kills:0,clean:0,bestMult:1,lenses:0,beams:0,thieves:0,iceKills:0,sunKills:0,lensKills:0,fused:0,hits:0,max:{},secret:{},boss:{},perfectZones:0,noFuse:0,coopBoss:0,oneCredit:0,finish:{},rush:0,attack:0,loop:0,best:0,time:0,runs:0}),nb=()=>({v:C6,made:Date.now(),at:Date.now(),stats:tb(),goals:[],zones:[`quay`],check:null,load:{mode:`story`,diff:`normal`,lens:`clear`,charm:`none`,players:1,zone:`quay`},seenIntro:!1,done:!1}),rb={v:C6,quality:`auto`,music:.8,effects:.85,voices:1,menus:.7,shake:1,flash:1,safe:0,core:1,subs:1,subSize:1,auto:1,hints:1,speed:1,bright:1,dim:1,sens:1.25,hold:0,oneHand:0,display:`full`,uncap:0,keys:null,pad:null,slot:0,fps:0,scores:{story:[],endless:[],rush:[],attack:[]},name:`INE`};function ib(e,t){if(!e)return t();let n=t();for(let t in n)e[t]===void 0&&(e[t]=n[t]);if(e.stats){let t=tb();for(let n in t)e.stats[n]===void 0&&(e.stats[n]=t[n])}return e.v=C6,e}var ab=class{async load(){return this.set=ib(await E6(`settings`),()=>structuredClone(rb)),this.slots=await Promise.all([0,1,2].map(e=>E6(`slot`+(e+1)))),this.slots=this.slots.map(e=>e&&ib(e,nb)),this.slots[this.set.slot]||(this.slots[this.set.slot]=null),this}get slot(){return this.slots[this.set.slot]||=nb()}async put(){this.slot.at=Date.now(),await eb(`slot`+(this.set.slot+1),this.slot),await eb(`autosave`,this.slot)}async putSet(){await eb(`settings`,this.set)}async wipe(e){this.slots[e]=null,await eb(`slot`+(e+1),null)}merge(e,t={}){let n=this.slot.stats;for(let t of[`kills`,`clean`,`lenses`,`beams`,`thieves`,`iceKills`,`sunKills`,`lensKills`,`fused`,`hits`,`perfectZones`,`noFuse`,`coopBoss`])n[t]+=(e[t]||0)-(e[`_`+t]||0),e[`_`+t]=e[t]||0;n.bestMult=Math.max(n.bestMult,e.bestMult||1),Object.assign(n.max,e.max),Object.assign(n.secret,e.secret);for(let t in e.boss)n.boss[t]=(n.boss[t]||0)+e.boss[t]-((e._boss||={})[t]||0),e._boss[t]=e.boss[t];for(let e in t)typeof t[e]==`function`&&(n[e]=t[e](n[e]));let r=[];for(let e of f)!this.slot.goals.includes(e[0])&&e[3](n)&&(this.slot.goals.push(e[0]),r.push(e));return r}unlock(e){e&&!this.slot.zones.includes(e)&&this.slot.zones.push(e)}has(e){return!e||this.slot.stats.boss[{quay:`saltwing`,chapel:`choir`,icearch:`larva`,blacksea:`emperor`,lantern:`rosace`}[e]]>0}rank(e,t){let n=this.set.scores[e]||=[];return t>0?n.filter(n=>e===`rush`?n.t<t:n.s>=t).length:99}score(e,t){let n=this.set.scores[e]||=[];n.push(t),n.sort((t,n)=>e===`rush`?t.t-n.t:n.s-t.s),n.length=Math.min(n.length,10),this.putSet()}},ob=(e,t=document)=>t.querySelector(e),sb=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),cb=e=>Math.round(e).toLocaleString(`en-US`),lb=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,ub=[`moth`,`light`,`wave`,`star`,`fox`,`bell`,`boat`,`sun`],db={ines:`fox`,tam:`walrus`,vesper:`raccoon`,pim:`puffin`},fb=(e=0,t=24)=>`<div class="foot">${Array.from({length:t},(t,n)=>`<i class="${n<e?`l`:``}" style="background-image:url(./ui/pane_${ub[n%8]}.webp)"></i>`).join(``)}</div>`,pb=e=>`./plates/${e}_a_t.jpg`,mb=new Image;mb.src=`./tex/wings_half.webp`;function hb(e,t,n,r,i,a=1,o=0){let s=u3.indexOf(t);for(let t of o?[o]:[-1,1])e.save(),e.translate(n,r),e.scale(t*a,1),e.drawImage(mb,s%4*512,Math.floor(s/4)*512,512,512,0,-i/4,i/2,i/2),e.restore();o||(e.fillStyle=`#191a20`,e.beginPath(),e.ellipse(n,r,i*.028,i*.17,0,0,7),e.fill())}var gb={lens(e,t,n,r,i){let a={clear:`#FFE14D`,wide:`#58C4F2`,strong:`#F0643C`,homing:`#7FE0A0`}[i];_b(e,t,n);let o=n*.92,s=t/2,c=i===`homing`?[[t*.2,n*.22],[t*.8,n*.3]]:i===`wide`?[[t*.18,n*.25],[t*.5,n*.18],[t*.82,n*.25]]:[[t*.5,n*.2]];for(let[n,i]of c)hb(e,`pane`,n,i,t*.3,.75+.25*Math.sin(r*9+n));e.lineCap=`round`;let l=(l,u,d)=>{for(let f=0;f<4;f++){let p=(r*1.5+f/4)%1*n*.95,m=s+Math.sin(l)*p,h=o-Math.cos(l)*p,g=Math.sin(l),_=-Math.cos(l);if(i===`homing`){let e=p/(n*.95);l<0?c[0]:c[1],m=s+(l<0?-1:1)*Math.sin(e*2.2)*t*.3,h=o-e*n*.72,g=(l<0?-1:1)*Math.cos(e*2.2)*.6,_=-.8}e.strokeStyle=a,e.globalAlpha=.4,e.lineWidth=u*2.4,vb(e,m,h,m+g*d,h+_*d),e.globalAlpha=1,e.strokeStyle=`#fffbe6`,e.lineWidth=u,vb(e,m,h,m+g*d,h+_*d)}};if(i===`clear`&&l(0,n*.022,n*.1),i===`wide`)for(let e of[-.45,-.22,0,.22,.45])l(e,n*.016,n*.07);i===`strong`&&l(0,n*.05,n*.15),i===`homing`&&(l(-.3,n*.018,n*.06),l(.3,n*.018,n*.06)),e.fillStyle=`#c69a4c`,e.fillRect(s-t*.035,n*.86,t*.07,n*.14)},diff(e,t,n,r,i){_b(e,t,n,i===`brutal`?`#3a0f16`:`#16305c`);let a={easy:2,normal:4,hard:6,brutal:7}[i],o={easy:[`pane`],normal:[`pane`,`lancet`],hard:[`shutter`,`cinder`,`lancet`],brutal:[`cinder`,`mirror`,`censer`]}[i];for(let s=0;s<a;s++){let c=s/a*6.283+r*.4,l=i===`brutal`;hb(e,o[s%o.length],t*.5+Math.cos(c)*t*.31*(a>2?1:.7),n*.4+Math.sin(c)*n*.24,t*(l?.31:.27),.7+.3*Math.sin(r*(4+a)+s),l&&s%2?1:0)}let s=ma[i].panes,c=Math.min(t*.11,n*.15);for(let r=0;r<s;r++)e.fillStyle=[`#D8281C`,`#F2A71B`,`#FFE14D`,`#0FA58C`,`#1C5FD6`,`#7A35C8`][r],e.fillRect(t/2+(r-s/2)*c*1.15,n-c*1.25,c,c),e.lineWidth=2,e.strokeStyle=`#000`,e.strokeRect(t/2+(r-s/2)*c*1.15,n-c*1.25,c,c)},players(e,t,n,r,i){_b(e,t,n);let a=(t,r)=>{let i=(gb.c||={})[t]||(gb.c[t]=Object.assign(new Image,{src:`./ui/port_${t}.webp`}));if(i.complete&&i.width){let t=n*1.15;e.drawImage(i,r-t*i.width/i.height/2,n*.04,t*i.width/i.height,t)}};i===`1`?a(`fox`,t/2):(a(`fox`,t*.3),a(`puffin`,t*.7))}};function _b(e,t,n,r=`#16305c`){let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#0a1024`),i.addColorStop(1,r),e.fillStyle=i,e.fillRect(0,0,t,n)}function vb(e,t,n,r,i){e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()}var yb=class{constructor(e){this.app=e,this.el=ob(`#ui`),this.hud=ob(`#hud`),this.f=null,this.mem={},this.name=null,this.pops=[],this.radQ=[],this.t=0,this.el.addEventListener(`click`,e=>{let t=e.target.closest(`[data-f]`);if(!t)return;let n=e.target.closest(`[data-d]`);this.focus(t,!0),n?this.act(t,+n.dataset.d):this.act(t,+!!t.dataset.s)}),this.el.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let t=e.target.closest(`[data-f]`);t&&t!==this.f&&this.focus(t)}),this.hud.innerHTML=`<div class="top"><div class="sc">0</div><div class="mx"></div><div class="meter"><i></i></div><div class="bn"></div><div class="bar">${`<i class="l"></i>`.repeat(28)}</div></div><div class="ban"></div><div class="rad"><img alt=""><p></p></div><div class="rt"></div><div class="btn" role="button" aria-label="Pause"><i></i><i></i></div><div class="fps"></div>${`<div class="pop"></div>`.repeat(14)}`;let t=e=>ob(e,this.hud);this.h={sc:t(`.sc`),mx:t(`.mx`),bn:t(`.bn`),bar:t(`.bar`),ban:t(`.ban`),rad:t(`.rad`),radI:t(`.rad img`),radP:t(`.rad p`),rt:t(`.rt`),meter:t(`.meter`),mi:t(`.meter i`),fps:t(`.fps`)},this.popEl=[...this.hud.querySelectorAll(`.pop`)].map(e=>({e,t:0})),t(`.btn`).addEventListener(`click`,()=>e.pause(!0)),this.hud.style.display=`none`}lit(){return Math.ceil((this.app.save?.slot.goals.length||0)/40*24)}show(e,t,n=``,r={}){this.name=e,this.el.innerHTML=`<div class="scr ${n}" data-n="${e}">${t}</div>${r.nofoot?``:fb(this.lit())}${r.hint===!1?``:this.hint(r.hint)}`,this.back=r.back,this.up=r.up;let i=this.items(),a=this.mem[e];this.f=null;let o=r.focus&&ob(r.focus,this.el)||i.find(e=>e.dataset.id&&e.dataset.id===a)||i[0];o&&this.focus(o,!0,!0),this.pics=[...this.el.querySelectorAll(`canvas[data-p]`)];for(let e of this.pics)e.width=288,e.height=180;this.drawPics(!0)}hint(e){let t=this.app.input.dev,n=this.app.input.pads()[0]?.id||``,r=t===`pad`?[x6(0,n),x6(1,n)]:[`Enter`,`Esc`];return`<div class="hint"><span><kbd>${r[0]}</kbd>${e||`Choose`}</span>${this.app.canBack===!1?``:`<span><kbd>${r[1]}</kbd>Back</span>`}</div>`}hide(){this.el.innerHTML=``,this.name=null,this.f=null,this.pics=[]}items(){return[...this.el.querySelectorAll(`[data-f]`)].filter(e=>e.offsetParent!==null||e.ownerSVGElement)}focus(e,t,n){if(this.f===e)return;this.f?.classList.remove(`on`),this.f=e,e.classList.add(`on`),e.dataset.id&&(this.mem[this.name]=e.dataset.id),t||this.app.sound.play(`uiMove`,{bus:`menus`}),n||e.scrollIntoView?.({block:`nearest`,inline:`nearest`});let r=ob(`.prev img`,this.el);r&&e.dataset.pic&&(r.src=e.dataset.pic),this.up?.(e)}act(e,t){e.classList.contains(`off`)?this.app.sound.play(`uiNo`,{bus:`menus`}):(this.app.sound.play(e.dataset.s?`uiSlide`:`uiOk`,{bus:`menus`}),this.app.do(e.dataset.a,e,t))}nav(e){if(!this.name)return!1;if(e===`back`)return this.back?(this.app.sound.play(`uiBack`,{bus:`menus`}),this.back(),!0):!1;let t=this.f,n=this.items();if(e===`prev`||e===`next`){let t=[...this.el.querySelectorAll(`.tabs [data-f]`)];if(t.length){let n=t.findIndex(e=>e.classList.contains(`sel`));this.act(t[(n+(e===`next`?1:t.length-1))%t.length],0)}return!0}if(!t)return n[0]&&this.focus(n[0]),!0;if(e===`ok`)return this.act(t,+!!t.dataset.s),!0;if(t.dataset.s&&(e===`left`||e===`right`))return this.act(t,e===`left`?-1:1),!0;if(![`up`,`down`,`left`,`right`].includes(e))return!1;let r=t.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=null,s=1e9;for(let c of n)if(c!==t){let t=c.getBoundingClientRect(),n=t.left+t.width/2-i,l=t.top+t.height/2-a,[u,d]=e===`up`?[-l,n]:e===`down`?[l,n]:e===`left`?[-n,l]:[n,l];if(u<4)continue;let f=e===`up`||e===`down`?Math.max(0,Math.max(t.left-r.right,r.left-t.right)):Math.max(0,Math.max(t.top-r.bottom,r.top-t.bottom)),p=u+f*3+Math.abs(d)*.25;if((e===`left`||e===`right`)&&f>4)continue;p<s&&(s=p,o=c)}return o&&this.focus(o),!0}drawPics(e){for(let t of this.pics||[]){let[n,r]=t.dataset.p.split(`:`),i=t.getContext(`2d`);e&&(i.imageSmoothingQuality=`high`),gb[n](i,t.width,t.height,this.t,r)}}tick(e){this.t+=e,this.pics?.length&&(this.pf=(this.pf||0)+1)%2==0&&this.drawPics();for(let t of this.popEl)t.t>0&&(t.t-=e,t.e.style.transform=`translate(-50%,${-50-(1-t.t/.8)*130}%)`,t.e.style.opacity=Math.min(1,t.t*3))}loading(){this.el.innerHTML=`<div class="scr load"><div class="logo">Mothglass</div>${fb(0,10)}<p id="lt">Lighting the lamp</p></div>`}progress(e){this.el.querySelectorAll(`.foot i`).forEach((t,n)=>t.classList.toggle(`l`,n<e*10))}title(e){let t=this.app.save.slot,n=t.check,r=[[`play`,e?`Begin`:n?`Carry on`:`Play`,e?`Bring the light back`:n?`${d[n.zone].name}${n.loop?`, night watch`:``}`:`The story, five places`,pb(n?n.zone:`quay`)],[`watch`,`New watch`,`Pick a mode, lens and helpers`,`./ui/pane_light.webp`],[`goals`,`The great window`,`${t.goals.length} of 40 panes lit`,`./plates/lantern_c_t.jpg`],[`scores`,`High scores`,`Kept on this device`,`./ui/pane_star.webp`],[`settings`,`Settings`,`Picture, sound, keys, help`,`./ui/pane_sun.webp`],[`slots`,`Save slots`,`Using slot ${this.app.save.set.slot+1}`,`./ui/pane_boat.webp`],[`help`,`How to play`,`And who made it`,`./ui/pane_moth.webp`],...globalThis.mothglass?.quit?[[`quit`,`Leave`,`Close the game`,`./ui/pane_none.webp`]]:[]];this.app.canBack=!1,this.show(`title`,`<div class="logo">Mothglass</div><div class="titlepic"><div class="menu">${r.map(([e,t,n,r])=>`<button class="b" data-f data-id="${e}" data-a="${e}" data-pic="${r}"><img src="${r}" alt=""><span>${t}<small>${sb(n)}</small></span></button>`).join(``)}</div></div>`,`shade`,{back:null}),this.app.canBack=!0}watch(){let e=this.app.save.slot.load,t=this.app.save,n=[[`story`,`Story`,`Five places and an ending`,pb(`quay`)],[`endless`,`Endless`,`Day, night, storm, until the panes go`,`./ui/m_night.jpg`],[`rush`,`Boss rush`,`All ten bosses, against the clock`,`./ui/m_boss.jpg`],[`attack`,`Score attack`,`Three minutes, no last pane`,`./ui/m_attack.jpg`],[`practice`,`Practice`,`Any place you have reached`,pb(`chapel`)]],r=(e,t)=>e===t?`sel`:``,a=this.app.unlockAll,o=t.slot.goals.length;this.show(`watch`,`<div class="row" style="align-items:center"><h1>New watch</h1><span class="sp"></span><button class="b" data-f data-id="go" data-a="go"><img src="./ui/pane_light.webp" alt=""><span>Light the lamp</span></button></div><h3>Watch</h3><div class="cards">${n.map(([t,n,i,a])=>`<button class="card ${r(e.mode,t)}" data-f data-id="m${t}" data-a="mode:${t}"><img src="${a}" alt=""><b>${n}</b><small>${i}</small></button>`).join(``)}</div>${e.mode===`practice`||e.mode===`attack`?`<h3>Place</h3><div class="cards">${g.map(n=>`<button class="card ${r(e.zone,n)} ${t.slot.zones.includes(n)||a?``:`off`}" data-f data-id="z${n}" data-a="zone:${n}"><img src="${pb(n)}" alt=""><b>${d[n].name}</b><small>${t.slot.zones.includes(n)||a?d[n].sub:`Not reached yet`}</small></button>`).join(``)}</div>`:``}
      <h3>How hard</h3><div class="cards">${Object.entries(ma).map(([t,n])=>`<button class="card ${r(e.diff,t)}" data-f data-id="d${t}" data-a="diff:${t}"><canvas data-p="diff:${t}"></canvas><b>${n.name}</b><small>${n.note}</small></button>`).join(``)}</div><h3>First lens</h3><div class="cards">${Object.entries(dl).map(([n,i])=>{let o=a||t.has(i.unlock);return`<button class="card ${r(e.lens,n)} ${o?``:`off`}" data-f data-id="l${n}" data-a="lens:${n}"><canvas data-p="lens:${n}"></canvas><b>${i.name}</b><small>${o?i.note:`Free ${{quay:`Saltwing`,chapel:`the Choir`,icearch:`the Long Larva`}[i.unlock]} to use it`}</small></button>`}).join(``)}</div>
      <h3>On the hook</h3><div class="cards six">${Object.entries(i).map(([t,n])=>{let i=a||o>=n.unlock;return`<button class="card sq ${r(e.charm,t)} ${i?``:`off`}" data-f data-id="c${t}" data-a="charm:${t}"><img src="./ui/pane_${t}.webp" alt=""><b>${n.name}</b><small>${i?n.note:`Light ${n.unlock} panes`}</small></button>`}).join(``)}</div><h3>Who is at the rail</h3><div class="cards" style="grid-template-columns:repeat(2,minmax(0,20em))">${[[`1`,`Ines`,`One player`],[`2`,`Ines and Pim`,`Two players, shared panes`]].map(([t,n,i])=>`<button class="card ${r(String(e.players),t)}" data-f data-id="p${t}" data-a="players:${t}"><canvas data-p="players:${t}"></canvas><b>${n}</b><small>${i}</small></button>`).join(``)}</div>`,`full`,{back:()=>this.app.toTitle(),focus:this.mem.watch?null:`[data-id=go]`})}slots(){let e=this.app.save;this.show(`slots`,`<h1>Save slots</h1><div class="cards" style="max-width:60em">${[0,1,2].map(t=>{let n=e.slots[t],r=n?.check?.zone||n?.zones.at(-1)||`quay`;return`<button class="card ${e.set.slot===t?`sel`:``}" data-f data-id="s${t}" data-a="slot:${t}"><img src="${n?pb(r):`./ui/pane_plain.webp`}" alt=""><b>Slot ${t+1}</b><small>${n?`${n.goals.length} panes lit, best ${cb(n.stats.best)}<br>${new Date(n.at).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`})}`:`Empty`}</small></button>`}).join(``)}</div><div class="row">${[0,1,2].map(t=>e.slots[t]?`<button class="b plain" data-f data-id="w${t}" data-a="wipe:${t}">Clear slot ${t+1}</button>`:``).join(``)}</div><p>The game saves itself at every place and every rest.</p>`,`full`,{back:()=>this.app.toTitle()})}confirm(e,t,n,r=`Yes`,i=`No`){this.show(`confirm`,`<div class="panel" style="max-width:34em"><h2>${sb(e)}</h2><div class="row" style="margin-top:1.2em"><button class="b plain" data-f data-id="n" data-a="no">${i}</button><button class="b plain" data-f data-id="y" data-a="yes">${r}</button></div></div>`,`full center`,{back:n,focus:`[data-id=n]`}),this.yes=t,this.no=n}goals(){let e=this.app.save.slot.goals,t=e.length>=40;this.show(`goals`,`<h1>The great window</h1><div class="bigp"><svg class="rose" viewBox="-1.02 -1.02 2.04 2.04"><circle r="1" fill="#101216"/><circle r=".955" fill="#0a1430"/>${d3.map((t,n)=>`<path d="${(e=>`M`+e.p.map(e=>e.join(` `)).join(`L`)+`Z`)(t)}" fill="${t.c}" fill-opacity="${e.includes(f[n][0])?1:.1}" data-f data-id="g${n}" data-a="none" data-i="${n}" tabindex="-1"/>`).join(``)}<circle r=".15" fill="${t?`#FFE14D`:`#1a2036`}" stroke="#0b0c10" stroke-width=".02"/></svg><div class="panel" id="gi"></div></div>`,`full`,{back:()=>this.app.toTitle(),hint:`Look`,up:n=>{let r=f[n.dataset.i];if(!r)return;let i=e.includes(r[0]);ob(`#gi`,this.el).innerHTML=`<h2>${sb(r[1])}</h2><p style="font-size:1.2em;margin:.5em 0">${sb(r[2])}</p><p style="color:${i?`var(--lemon)`:`var(--dim)`}">${i?`Lit`:`Dark`}</p><p style="margin-top:1em">${e.length} of 40 panes lit${t?`. The window is whole.`:``}</p>`}})}scores(e=`story`,t){let n=this.app.save.set.scores[e]||[];this.show(`scores`,`<h1>High scores</h1><div class="tabs">${[[`story`,`Story`,`light`],[`endless`,`Endless`,`moth`],[`rush`,`Boss rush`,`star`],[`attack`,`Score attack`,`sun`]].map(([t,n,r])=>`<button class="b ${t===e?`sel`:``}" data-f data-id="t${t}" data-a="scores:${t}"><img src="./ui/pane_${r}.webp" alt="">${n}</button>`).join(``)}</div><div class="panel" style="max-width:46em"><table><tr><th></th><th>Name</th><th>${e===`rush`?`Time`:`Score`}</th><th>Reached</th><th></th></tr>${Array.from({length:10},(r,i)=>{let a=n[i];return`<tr class="${t&&a===t?`me`:``}"><td>${i+1}</td><td>${a?sb(a.n):``}</td><td>${a?e===`rush`?lb(a.t):cb(a.s):``}</td><td>${a?sb(a.z||``):``}</td><td>${a?`${ma[a.d]?.name||``}${a.one?`, one credit`:``}${a.p>1?`, two players`:``}`:``}</td></tr>`}).join(``)}</table></div>`,`full`,{back:()=>this.app.toTitle(),focus:`[data-id=t${e}]`})}help(){let e=this.app.input,t=t=>e.keys[t].map(b6).join(` or `);this.show(`help`,`<h1>How to play</h1><div class="cards" style="max-width:70em;grid-template-columns:repeat(auto-fit,minmax(min(15em,100%),1fr))"><div class="panel"><h3>Move and fire</h3><p>Keys: ${t(`left`)}, ${t(`right`)}, ${t(`fire`)} to fire, ${t(`slow`)} for slow aim.</p><p>Mouse: slide to move, hold to fire. Touch: drag to move, it fires by itself. Controller: stick and ${x6(0)}.</p></div><div class="panel"><h3>Split them</h3><p>Shoot a moth and it comes apart. Each half beats off the beat and flies its own way. Break both quickly for a clean cut. Wait too long and they knit back together.</p></div><div class="panel"><h3>Keep the beat</h3><p>They dive and fire on the music. Hits build a chain, up to x8. Two quiet seconds and it is gone.</p></div><div class="panel"><h3>The panes under the rail</h3><p>Each lit pane is a life. Only the small light in the middle of your cart can be hit.</p></div><div class="panel"><h3>Lenses</h3><p>Blue fans out, orange goes through, green seeks. The same color again makes it stronger. A big lens on the rail calls the lighthouse beam.</p></div><div class="panel"><h3>Made by</h3><p>Produced by Jack Orville Rose Jr.</p><p>Design, code, pictures, models, music and sounds were made for this game. Letters: Cinzel by Natanael Gama and Alegreya Sans by Juan Pablo del Peral, SIL Open Font License. Drawn with three.js, MIT. Voices made with Kokoro, Apache 2.0.</p></div></div><div class="row"><button class="b plain" data-f data-id="b" data-a="title">Back</button></div>`,`full`,{back:()=>this.app.toTitle()})}settings(e=`picture`,t){this.sTab=e,t&&(this.sFrom=t);let n=this.app.save.set,r=this.app.input,i=(e,t,n,r)=>`<button class="k" data-f data-s="1" data-id="${e}" data-a="set:${e}"><span>${t}${r?`<small>${r}</small>`:``}</span><span class="v"><span class="ar" data-d="-1">‹</span>${Array.from({length:10},(e,t)=>`<i class="${t<Math.round(n*10)?`l`:``}"></i>`).join(``)}<span class="ar" data-d="1">›</span></span></button>`,a=(e,t,n,r)=>`<button class="k" data-f data-s="1" data-id="${e}" data-a="set:${e}"><span>${t}${r?`<small>${r}</small>`:``}</span><span class="v"><span class="ar" data-d="-1">‹</span>${n}<span class="ar" data-d="1">›</span></span></button>`,o=e=>e?`On`:`Off`,s=(e,t,n,r)=>`<button class="k" data-f data-id="${e}" data-a="${e}"><span>${t}${r?`<small>${r}</small>`:``}</span><span class="v">${n}</span></button>`,c=globalThis.mothglass,l={picture:a(`quality`,`Picture`,{auto:`Automatic`,ultra:`4K`,high:`1440p`,medium:`1080p`,low:`Laptop`}[n.quality],`Automatic keeps things smooth by itself`)+(c?a(`display`,`Window`,{full:`Full screen`,border:`Borderless`,win:`Window`}[n.display])+a(`uncap`,`Frame rate`,n.uncap?`No limit`:`Match the screen`,`Takes effect the next time you start the game`):a(`fullscreen`,`Full screen`,o(document.fullscreenElement)))+i(`bright`,`Brightness`,(n.bright-.6)/.8)+i(`dim`,`Darken scenery behind heavy fire`,n.dim)+a(`fps`,`Show frame rate`,o(n.fps)),sound:i(`music`,`Music`,n.music)+i(`effects`,`Effects`,n.effects)+i(`voices`,`Voices`,n.voices)+i(`menus`,`Menus`,n.menus),keys:[`left`,`right`,`fire`,`slow`,`pause`].map(e=>s(`bind:`+e,{left:`Left`,right:`Right`,fire:`Fire`,slow:`Slow aim`,pause:`Pause`}[e],r.keys[e].map(b6).join(`, `))).join(``)+[`left1`,`right1`,`fire1`,`left2`,`right2`,`fire2`].map(e=>s(`bind:`+e,`Player ${e.at(-1)} ${e.slice(0,-1)}`,r.keys[e].map(b6).join(`, `),`When two play`)).join(``)+[`fire`,`slow`,`pause`].map(e=>s(`pad:`+e,`Controller `+e,r.pad[e].map(e=>x6(e)).join(`, `))).join(``)+s(`resetkeys`,`Put all keys back`,``)+i(`sens`,`Touch speed`,(n.sens-.5)/1.5),help:a(`auto`,`Touch fires by itself`,o(n.auto))+a(`hold`,`Fire button`,n.hold?`Tap on, tap off`:`Hold`)+a(`oneHand`,`Always firing`,o(n.oneHand),`Play with one hand: only move`)+i(`speed`,`Game speed`,(n.speed-.5)*2,`Slower is fine. Goals still count.`)+i(`shake`,`Screen shake`,n.shake)+i(`flash`,`Flashes`,n.flash)+a(`safe`,`Shot colors`,n.safe?`High contrast`:`Ember`,`Every kind also has its own shape`)+a(`core`,`Show my hit area`,o(n.core))+a(`hints`,`Hints from Tam`,o(n.hints))+a(`subs`,`Subtitles`,o(n.subs))+a(`subSize`,`Subtitle size`,{1:`Normal`,1.25:`Large`,1.5:`Huge`}[n.subSize])};this.show(`settings`,`<h1>Settings</h1><div class="tabs">${[[`picture`,`Picture`,`sun`],[`sound`,`Sound`,`bell`],[`keys`,`Controls`,`boat`],[`help`,`Help`,`light`]].map(([t,n,r])=>`<button class="b ${t===e?`sel`:``}" data-f data-id="t${t}" data-a="settings:${t}"><img src="./ui/pane_${r}.webp" alt="">${n}</button>`).join(``)}</div><div style="display:grid;gap:.4em;max-width:46em">${l[e]}</div>`,`full`,{back:()=>this.sFrom===`pause`?this.app.pauseMenu():this.app.toTitle(),hint:`Change`,focus:/^t/.test(this.mem.settings||`t`)?`[data-id=t${e}]`:null})}pause(){this.show(`pause`,`<h1>Paused</h1><div class="menu">${[[`resume`,`Back to the rail`,`light`],[`settings:help`,`Settings`,`sun`],[`restart`,`Restart this place`,`wave`],[`leave`,`Leave to the title`,`boat`]].map(([e,t,n])=>`<button class="b" data-f data-id="${e}" data-a="${e}"><img src="./ui/pane_${n}.webp" alt="">${t}</button>`).join(``)}</div>`,`shade`,{back:()=>this.app.pause(!1)})}over(e){this.show(`over`,`<h1>The light is out</h1><p style="font-size:1.4em">${cb(e.score)}</p><div class="menu" style="margin:0 auto">${e.cont?`<button class="b" data-f data-id="c" data-a="continue"><img src="./ui/pane_match.webp" alt=""><span>Light it again<small>${e.left} left. The score starts over.</small></span></button>`:``}<button class="b" data-f data-id="r" data-a="retry"><img src="./ui/pane_wave.webp" alt="">Try again</button><button class="b" data-f data-id="e" data-a="finish"><img src="./ui/pane_star.webp" alt="">See how it went</button></div>`,`full center`,{back:null}),this.f}results(e){this.show(`results`,`<div class="row" style="align-items:center"><h1>${sb(e.title)}</h1><span class="sp"></span><button class="b" data-f data-id="again" data-a="again"><img src="./ui/pane_light.webp" alt="">Again</button><button class="b" data-f data-id="t" data-a="title"><img src="./ui/pane_boat.webp" alt="">Title</button></div><div class="row" style="align-items:flex-start;gap:1.4em"><div class="panel" style="flex:1 1 20em"><p class="t" style="font-size:3em;color:var(--lemon)">${e.mode===`rush`&&e.won?lb(e.time):cb(e.score)}</p>${e.best?`<p>A new best.</p>`:``}<table style="margin-top:.6em">${e.rows.map(e=>`<tr><td>${e[0]}</td><td></td><td>${e[1]}</td></tr>`).join(``)}</table>${e.badge?`<div class="row" style="align-items:center;margin-top:.8em"><img src="./ui/pane_match.webp" style="width:3.4em" alt=""><b>One candle: no continues used</b></div>`:``}</div>${e.goals.length?`<div class="panel" style="flex:2 1 20em"><h3>Panes lit</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(13em,1fr));gap:.35em 1em;margin-top:.5em">${e.goals.map(e=>`<p style="line-height:1.2"><b style="color:var(--lemon)">${sb(e[1])}</b><br><small>${sb(e[2])}</small></p>`).join(``)}</div></div>`:``}</div>`,`full`,{back:()=>this.app.toTitle(),focus:`[data-id=again]`})}initials(e,t){this.iv=e,this.show(`ini`,`<h1>Sign the log</h1><p style="font-size:1.6em">${t}</p><div class="ini">${[0,1,2].map(t=>`<button class="card" data-f data-s="1" data-id="i${t}" data-a="ini:${t}"><span data-d="1" style="font-size:.5em">▲</span>${e[t]}<span data-d="-1" style="font-size:.5em">▼</span></button>`).join(``)}</div><button class="b" data-f data-id="ok" data-a="sign"><img src="./ui/pane_star.webp" alt="">Sign</button>`,`full center`,{back:null,hint:`Change`})}warn(e,t){this.el.innerHTML=`<div class="scr center warn"><div class="st"></div><h1>${sb(e)}</h1><p style="font-size:1.4em;text-shadow:0 0 6px #000">${t?`comes first`:`is here`}</p><div class="st"></div></div>`,this.name=null}scene(e,t,n){let r=`<img src="./ui/port_${db[e]}.webp" alt="">`;this.el.innerHTML=`<div class="scr scene"><div class="ln ${e===`ines`?``:`r`}">${r}<div><h3>${sb(n)}</h3><p>${sb(t)}</p></div></div></div><div class="hint"><span><kbd>${this.app.input.dev===`pad`?x6(0):`Space`}</kbd>Next</span><span><kbd>${this.app.input.dev===`pad`?x6(1):`Esc`}</kbd>Skip</span></div>`,this.name=null}hudOn(e){this.hud.style.display=e?``:`none`,e&&(this.ls=this.lm=this.lb=null,this.h.ban.classList.remove(`s`),this.h.rad.classList.remove(`s`))}hudTick(e,t,n,r){let i=this.h;this.ls!==e.score&&(this.ls=e.score,i.sc.textContent=cb(e.score)),this.lm!==e.mult&&(this.lm=e.mult,i.mx.textContent=`x`+e.mult,i.mx.classList.toggle(`s`,e.mult>1),i.mx.classList.remove(`p`),i.mx.offsetWidth,i.mx.classList.add(`p`));let a=e.boss&&!e.boss.dead?e.boss:null,o=a?Math.ceil(a.frac*28):-1;o!==this.lb&&(this.lb=o,i.bar.classList.toggle(`s`,!!a),i.bn.classList.toggle(`s`,!!a),a&&(i.bn.textContent=a.name,[...i.bar.children].forEach((e,t)=>e.classList.toggle(`l`,t<o))));let s=e.zoneI>=3||e.loop>0;if(i.meter.classList.toggle(`s`,s),s&&(i.mi.style.width=Math.min(100,e.meter/22*100)+`%`),i.rt.textContent=e.o.mode===`attack`?lb(Math.max(0,e.attackT)):e.o.mode===`rush`?lb(e.rushT):``,n.fps?(this.fa=(this.fa||16)*.95+r*.05,(this.fc=(this.fc||0)+1)%20==0&&(i.fps.textContent=Math.round(1e3/this.fa)+` fps`)):i.fps.textContent&&(i.fps.textContent=``),this.banT>0&&(this.banT-=t,this.banT<=0&&i.ban.classList.remove(`s`)),this.radT>0)this.radT-=t,this.radT<=0&&i.rad.classList.remove(`s`);else if(this.radQ.length){let e=this.radQ.shift();n.subs&&(i.radI.src=`./ui/port_${db[e.who]}.webp`,i.radP.innerHTML=`<b>${sb(e.name)}</b>${sb(e.text)}`,i.rad.classList.add(`s`)),this.radT=e.dur+.25,this.app.sound.play(`tubeOn`,{vol:.4}),this.app.sound.say(e.id)}}banner(e,t,n=2.6){this.h.ban.innerHTML=`<b>${sb(e)}</b><span>${sb(t||``)}</span>`,this.h.ban.classList.add(`s`),this.banT=n}radio(e,t){t&&(this.radQ=[],this.radT=0),this.radQ.length<4&&this.radQ.push(...e)}pop(e,t,n,r){let i=this.popEl.reduce((e,t)=>t.t<e.t?t:e);i.t=.8,i.e.textContent=n,i.e.style.left=e+`px`,i.e.style.top=t+`px`,i.e.style.fontSize=r?`1.5em`:``}},bb={who:{ines:{name:`Ines Roe`,role:`Keeper of the light`,want:`The light on before the boats get home.`},tam:{name:`Tam`,role:`Bell-ringer on the speaking tube`,want:`Every boat back safe.`},vesper:{name:`Vesper Hale`,role:`Glass collector`,want:`The finest glass there is.`}},scenes:{intro:{plate:`title`,lines:[[`tam`,`Ines! The great window just burst.`],[`ines`,`I saw. Every pane of it flew off.`],[`tam`,`The boats are coming home. We have no light.`],[`ines`,`Then I'll bring it back.`]]},quay:{plate:`quay`,lines:[[`tam`,`Your lamp cart's on the rail. Moths over the quay.`],[`ines`,`They beat in time. Listen.`]]},chapel:{plate:`chapel`,lines:[[`ines`,`The sun's still coming through.`],[`tam`,`Stand in it. Your light doubles.`]]},icearch:{plate:`icearch`,lines:[[`ines`,`Tam, the walls are moving.`],[`tam`,`Ice always is. Mind your ears.`]]},blacksea:{plate:`blacksea`,lines:[[`tam`,`I can aim the big beam from here.`],[`tam`,`Roll over the lens when you want it.`]]},lantern:{plate:`lantern`,lines:[[`ines`,`Home. Every moth came with us.`],[`tam`,`The great lens is turning. Shoot through it.`]]},ending:{plate:`lantern_c`,lines:[[`ines`,`Look, Tam. Nearly every pane is home.`],[`vesper`,`I kept one. Just a small one.`],[`ines`,`Put it in, Vesper.`],[`vesper`,`There. That's the finest glass there is.`],[`tam`,`And there's the first boat!`],[`ines`,`Light's on.`]]},night:{plate:`quay`,lines:[[`tam`,`Night watch. They dream faster in the dark.`]]},storm:{plate:`quay`,lines:[[`tam`,`Storm watch. Hold on to your hat.`]]}},radio:{split:[[`tam`,`Cut one in two and both halves go wild.`]],fuse:[[`tam`,`Don't leave halves. They knit back together.`]],quay_rest:[[`ines`,`Is that a bell?`],[`tam`,`The old dock bell. Give it a knock.`]],quay_mini:[[`tam`,`That big one's giving the orders.`]],quay_boss:[[`tam`,`Saltwing! It's got the crane!`]],quay_end:[[`ines`,`It left a red pane behind.`],[`tam`,`Keep it safe. We need them all.`]],chapel_rest:[[`tam`,`Careful. My bell hangs behind that wall.`]],chapel_mini:[[`vesper`,`Lovely glass. I'll take all of it.`],[`ines`,`That window belongs to everyone, Vesper.`]],chapel_miniend:[[`vesper`,`Fine! Keep your crumbs, little fox.`]],chapel_boss:[[`tam`,`It's the Choir. Break their song.`]],chapel_end:[[`tam`,`My bell. Forty years I rang that.`],[`ines`,`I'm sorry, Tam. We'll hang it again.`]],icearch_rest:[[`ines`,`They aren't hunting me. They're following the lamp.`],[`tam`,`Following it where?`],[`ines`,`Home. Tam, they are the window.`]],icearch_mini:[[`tam`,`Old Rime. Older than the light itself.`]],icearch_boss:[[`tam`,`The Long Larva! Every cut makes another!`]],icearch_end:[[`ines`,`Every piece I free joins the trail.`]],blacksea_rest:[[`tam`,`Ines, the lamp is failing.`],[`ines`,`And the boats?`],[`tam`,`Close. And they can't see a thing.`]],blacksea_mini:[[`vesper`,`Last chance, fox. That glass is mine.`]],blacksea_miniend:[[`vesper`,`It cuts my paws. Every single piece.`],[`ines`,`Then help me put it back.`]],blacksea_boss:[[`tam`,`Something out there is wearing a ship!`]],blacksea_end:[[`vesper`,`I have nine panes. Take them.`]],lantern_rest:[[`vesper`,`There's one as big as the wall.`]],lantern_mini:[[`tam`,`Four Sisters. Wait for the flash.`]],lantern_boss:[[`ines`,`Rosace. You're the heart of it.`]],lantern_last:[[`ines`,`I won't break you. Come home.`]],lens:[[`tam`,`Fresh lens coming down.`]],beacon:[[`tam`,`Beam's ready. Roll over it.`]],clean:[[`tam`,`Both halves! Lovely shot.`]],crack:[[`tam`,`That's a pane cracked!`]],last:[[`tam`,`One pane left, Ines.`]],thief:[[`tam`,`That one's a thief. Get it back!`]],mirror:[[`tam`,`It throws your light back. Wait.`]],shutter:[[`tam`,`Shut tight. Hit it when it opens.`]],secret:[[`ines`,`Oh! An old lamp. Still works.`]],again:[[`tam`,`One more go?`]]}},xb=`2026-12-25T23:56:39Z`,Sb=`Produced by Jack Orville Rose Jr`,Cb=new URLSearchParams(location.search).has(`test`),wb=e=>document.querySelector(e),Tb=(e,t,n)=>Math.max(t,Math.min(n,e)),Eb=globalThis.mothglass;wb(`#stamp`).textContent=`Last updated `+new Date(xb).toLocaleString([],{dateStyle:`medium`,timeStyle:`short`});var e8=class{constructor(){this.state=`load`,this.last=0,this.left=0,this.w=null,this.fadeV=1,this.fadeT=0,this.lines=[],this.bot=null,this.stepN=0,this.unlockAll=!1}async boot(){this.sound=new _6,this.ui=new yb(this),this.input=new S6(wb(`#c`)),this.save=await new ab().load(),this.ui.loading(),await this.mods();let e=this.save.set;e.keys&&Object.assign(this.input.keys,e.keys),e.pad&&Object.assign(this.input.pad,e.pad),this.input.onDevice=e=>{if(document.body.className=(document.body.classList.contains(`playing`)?`playing `:``)+e,this.ui.name&&this.ui.name!==`confirm`){let e=this.ui.el.querySelector(`.hint`);e&&(e.outerHTML=this.ui.hint())}},this.view=new c6(wb(`#c`)),this.q=this.pickQuality(),this.view.stage,this.layout(),addEventListener(`resize`,()=>this.layout());try{await this.view.load(this.q,e=>this.ui.progress(e*.9)),this.apply(),this.layout(!0),await this.view.setZone(`title`)}catch(e){console.error(e),this.ui.el.innerHTML=`<div class="scr full center"><h1>The lamp would not light</h1><p>${String(e.message||e)}</p></div>`;return}this.ui.progress(1);let t=()=>{this.sound.on?this.sound.ctx?.state===`suspended`&&!this.hidden&&this.state!==`pause`&&this.sound.ctx.resume():this.sound.unlock().then(()=>{this.sound.preload(),this.state===`menu`&&(this.sound.music(`menu`),this.sound.ambience(`title`,.5))})};addEventListener(`pointerdown`,t,!0),addEventListener(`keydown`,t,!0),this.wake=t,Eb&&t(),document.addEventListener(`visibilitychange`,()=>{this.hidden=document.hidden,document.hidden?(this.state===`play`&&this.pause(!0),this.sound.pause(!0)):this.sound.pause(!1)}),addEventListener(`blur`,()=>{this.state===`play`&&!Cb&&this.pause(!0)}),addEventListener(`popstate`,()=>{this.state===`play`&&(this.pause(!0),history.pushState(1,``))});try{history.pushState(1,``)}catch{}this.toTitle(),this.fade(0,.8),requestAnimationFrame(e=>{this.last=e,this.frame(e)}),globalThis.__mg=Cb?this:{version:xb,credit:Sb}}async mods(){try{let e=Eb?.mods?await Eb.mods():[],t={RULES:I,MOTH:a,DIFF:ma,WAVES:o,BOSS_HP:u},n=(e,t)=>{for(let r in t)t[r]&&typeof t[r]==`object`&&!Array.isArray(t[r])&&e[r]?n(e[r],t[r]):e[r]=t[r]};for(let r of e)for(let e in r)t[e]&&n(t[e],r[e]);this.modN=e.length}catch(e){console.warn(`mods`,e)}}pickQuality(){let e=this.save.set.quality;if(e!==`auto`)return e;let t=matchMedia(`(pointer:coarse)`).matches;if(Cb)return new URLSearchParams(location.search).get(`q`)||`low`;let n=``;try{let e=document.createElement(`canvas`).getContext(`webgl2`),t=e.getExtension(`WEBGL_debug_renderer_info`);n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``,e.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}return/swiftshader|llvmpipe|basic render/i.test(n)?`low`:t?Math.min(screen.width,screen.height)*devicePixelRatio>1300?`medium`:`low`:/rtx|rx [6-9]\d{3}|radeon pro|apple m[1-9] (max|ultra|pro)/i.test(n)?Math.min(innerWidth,innerHeight)*devicePixelRatio>1500?`ultra`:`high`:/intel|uhd|iris|vega|mali|adreno/i.test(n)?`medium`:`high`}layout(e){let t=this.view.layout(innerWidth,innerHeight,e);if(this.w){let e=this.w,n=t.W/e.W,r=e.H;if(Math.abs(n-1)>.001||r!==t.H){let i=n=>t.railY+(n-e.railY)/(r-e.railY)*(t.H-t.railY);for(let t of[e.moths,e.bolts,e.shots,e.picks,e.haz])for(let e of t)e.on&&(e.x*=n,e.y=i(e.y));for(let t of e.players)t.x*=n;for(let t of e.bosses)t.x*=n,t.y=i(t.y);e.lamp&&(e.lamp.x*=n,e.lamp.y=i(e.lamp.y)),Object.assign(e,{W:t.W,H:t.H,hw:t.W/2,railY:t.railY,k:t.scale})}}}apply(){let e=this.save.set,t=this.view;this.sound.setVol({music:e.music,effects:e.effects,voices:e.voices,menus:e.menus}),t.opt={shake:e.shake,flash:e.flash,safe:e.safe,core:e.core,dim:e.dim},t.stage.bright=e.bright,t.stage.auto=e.quality===`auto`&&!Cb,this.input.sens=e.sens,this.input.auto=!!e.auto,this.input.hold=!!e.hold,this.input.oneHand=!!e.oneHand,document.documentElement.style.setProperty(`--ss`,e.subSize)}fade(e,t=.4){return this.fadeG=e,this.fadeD=t,new Promise(e=>setTimeout(e,t*1e3))}async toTitle(){this.state=`menu`,document.body.classList.remove(`playing`),this.ui.hudOn(!1);let e=this.save.slot;this.ui.title(!e.seenIntro&&!e.check),this.sound.roll(0),this.view.zone!==`title`&&(await this.view.setZone(`title`),this.view.camx=0),this.w=null,this.sound.setLevel(0),this.sound.music(`menu`),this.sound.ambience(`title`,.5)}pauseMenu(){this.ui.pause()}do(e,t,n){let[r,i]=e.split(`:`),a=this.save,o=a.slot.load,s=()=>this.ui.watch();({play:()=>{let e=a.slot.check;e?this.resume(e):this.start({...o,mode:`story`,zone:`quay`})},watch:()=>this.ui.watch(),go:()=>{a.put(),this.start({...o})},mode:()=>{o.mode=i,s()},zone:()=>{o.zone=i,s()},diff:()=>{o.diff=i,s()},lens:()=>{o.lens=i,s()},charm:()=>{o.charm=i,s()},players:()=>{o.players=+i,s()},goals:()=>this.ui.goals(),scores:()=>this.ui.scores(i||`story`),settings:()=>this.ui.settings(i||this.ui.sTab||`picture`,this.state===`pause`?`pause`:this.state===`menu`?`title`:null),slots:()=>this.ui.slots(),help:()=>this.ui.help(),title:()=>this.toTitle(),quit:()=>Eb?.quit(),slot:()=>{a.set.slot=+i,a.slot,a.putSet(),this.toTitle()},wipe:()=>this.ui.confirm(`Clear slot ${+i+1}? This can't be undone.`,()=>{a.wipe(+i).then(()=>this.ui.slots())},()=>this.ui.slots(),`Clear it`,`Keep it`),yes:()=>this.ui.yes(),no:()=>this.ui.no(),resume:()=>this.pause(!1),leave:()=>this.ui.confirm(this.w?.o.mode===`story`?`Leave? You can carry on from your last place.`:`Leave this run?`,()=>{this.bank(),this.sound.pause(!1),this.toTitle()},()=>this.ui.pause(),`Leave`,`Stay`),restart:()=>{this.sound.pause(!1),this.retry()},retry:()=>this.retry(),continue:()=>{this.w.carryOn(),this.ui.hide(),this.state=`play`,document.body.classList.add(`playing`),this.sound.music(this.w.zone,this.w.speed)},finish:()=>this.finish(),again:()=>this.start(this.runCfg),sign:()=>this.signed(),ini:()=>{let e=this.ui.iv.split(``),t=`ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`;e[+i]=t[(t.indexOf(e[+i])+(n||1)+36)%36],this.ui.initials(e.join(``),this.iniS),this.ui.focus(this.ui.el.querySelector(`[data-id=i${i}]`),!0)},set:()=>{let e=a.set,t=(t,r,i,a=10)=>e[t]=Tb(Math.round((e[t]+n*(i-r)/a)*1e3)/1e3,r,i),r=t=>e[t]=+!e[t],o=(t,r)=>e[t]=r[(r.indexOf(e[t])+n+r.length)%r.length];i===`quality`?(o(`quality`,[`auto`,`low`,`medium`,`high`,`ultra`]),this.swapQuality()):i===`display`?(o(`display`,[`full`,`border`,`win`]),Eb?.display(e.display)):i===`uncap`?(r(`uncap`),Eb?.uncap?.(!!e.uncap)):i===`fullscreen`?(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}),setTimeout(()=>this.ui.name===`settings`&&this.ui.settings(this.ui.sTab),300)):i===`bright`?t(i,.6,1.4):i===`sens`?t(i,.5,2):i===`speed`?t(i,.5,1,5):i===`subSize`?o(i,[1,1.25,1.5]):[`auto`,`hold`,`oneHand`,`safe`,`core`,`hints`,`subs`,`fps`].includes(i)?r(i):t(i,0,1),this.apply(),a.putSet(),this.ui.settings(this.ui.sTab)},bind:()=>{t.querySelector(`.v`).textContent=`Press a key`,this.input.capture=(e,t)=>{e&&t===`key`&&(this.input.keys[i]=[e],a.set.keys=structuredClone(this.input.keys),a.putSet()),this.ui.settings(`keys`)}},pad:()=>{t.querySelector(`.v`).textContent=`Press a button`,this.input.capture=(e,t)=>{t===`pad`&&(this.input.pad[i]=[e],a.set.pad=structuredClone(this.input.pad),a.putSet()),this.ui.settings(`keys`)}},resetkeys:()=>{this.input.keys=structuredClone(v6),this.input.pad=structuredClone(y6),a.set.keys=a.set.pad=null,a.putSet(),this.ui.settings(`keys`)},none:()=>{}})[r]?.()}swapQuality(){let e=this.pickQuality();if(e===this.view.q)return;let t=this.view;t.q,t.q=e,t.stage.setQuality(e),t.wm.alphaToCoverage=t.stage.q.msaa>0;for(let e in t.bw)t.bw[e].mesh.material.alphaToCoverage=t.stage.q.msaa>0;t.drop([]);let n=t.zone,r=t.mix;t.setZone(n,{loop:t.loop}).then(()=>{t.mix=r}),this.layout(!0)}cfg(e){let t=this.view.F,n=e.mode===`practice`?`story`:e.mode;return{...t,mode:n,practice:e.mode===`practice`,zone:g.indexOf((e.mode===`story`||e.mode===`practice`||e.mode===`attack`)&&e.zone||`quay`),diff:e.diff,players:e.players,lens:e.lens,charm:e.charm,seed:e.seed||Date.now()&0xffffff,bpm:e=>u6[e].bpm,continues:n===`story`||n===`rush`?3:0,loop:e.loop||0}}async start(e){if(this.busy)return;this.busy=!0,this.runCfg={...e,seed:void 0};let t=this.save.slot;this.sound.play(`start`,{bus:`menus`}),this.ui.el.style.pointerEvents=`none`,await this.fade(1,.35),this.ui.hide(),this.ui.el.style.pointerEvents=``,this.view.vesper.visible=!1;let n=this.cfg(e);n.mode===`story`&&!n.practice&&n.zone===0&&!e.noIntro&&(this.fade(0,.5),await this.playScene(`intro`),t.seenIntro=!0,await this.fade(1,.3)),t.stats.runs++,this.w=new Ce(n),await this.enterZone(this.w.zone,0),this.go(),this.busy=!1}async resume(e){if(this.busy)return;this.busy=!0,this.sound.play(`start`,{bus:`menus`}),await this.fade(1,.35),this.ui.hide(),this.runCfg={mode:`story`,diff:e.diff,lens:e.lens,charm:e.charm,players:e.players,zone:`quay`};let t=this.w=new Ce({...this.cfg({mode:e.mode||`story`,zone:e.zone,diff:e.diff,players:e.players,lens:e.lens,charm:e.charm}),zone:g.indexOf(e.zone),loop:e.loop||0,fromRest:e.rest,continues:e.continues});t.score=e.score,t.used=e.used,t.panes=Math.max(2,e.panes),t.meter=e.meter||0,t.players.forEach(t=>{t.lvl=e.lvl||1}),Object.assign(t.stat,e.stat||{}),await this.enterZone(t.zone,t.loop),this.go(),this.busy=!1}go(){this.state=`play`,document.body.classList.add(`playing`),this.ui.hudOn(!0),this.left=0,this.fade(0,.5),this.input.menu.length=0,this.input.touch=null,this.sound.duck?.gain.setValueAtTime(1,this.sound.ctx.currentTime),this.w&&this.sound.music(this.w.zone,this.w.speed)}retry(){let e=this.save.slot.check,t=this.w?.o;this.bank(),t&&t.mode===`story`&&!t.practice&&e?this.resume(e):this.start({...this.runCfg,noIntro:!0})}async enterZone(e,t){await this.view.setZone(e,{loop:t}),this.sound.music(e,this.w.speed),this.sound.ambience(e,.55),this.view.prewarm()}bank(){if(!this.w)return[];let e=this.w,t=this.save.merge(e.stat,{best:t=>Math.max(t,e.o.practice?0:e.score),loop:t=>Math.max(t,e.loop)});return this.save.put(),t}check(e){let t=this.w;if(t.o.mode===`attack`||t.o.mode===`rush`||t.o.practice)return;this.save.unlock(t.zone);let n=this.bank();if(t.o.mode===`story`||t.o.mode===`endless`){let n=t.players[0];this.save.slot.check={mode:t.o.mode,zone:t.zone,rest:!!e,score:t.score,panes:t.panes,lens:n.lens,lvl:n.lvl,diff:t.o.diff,charm:t.o.charm,players:t.o.players,loop:t.loop,continues:t.continues,used:t.used,meter:t.meter,stat:JSON.parse(JSON.stringify(t.stat))}}this.save.put(),this.goalsNew(n)}goalsNew(e){for(let t of e)(this.earned||=[]).push(t),this.ui.banner(`Pane lit`,t[1]+`. `+t[2],2.4),this.sound.play(`goal`)}pause(e){e&&this.state===`play`?(this.state=`pause`,document.body.classList.remove(`playing`),this.ui.pause(),this.sound.pause(!0),this.sound.roll(0),setTimeout(()=>{this.state===`pause`&&(this.sound.ctx?.resume(),this.sound.duckAll(!0))},60)):!e&&this.state===`pause`&&(this.state=`play`,document.body.classList.add(`playing`),this.ui.hide(),this.sound.duckAll(!1),this.sound.pause(!1),this.left=0,this.input.menu.length=0)}say(e){let t=bb.radio[e];if(!t)return;let n=[`split`,`fuse`,`lens`,`beacon`,`clean`,`crack`,`last`,`thief`,`mirror`,`shutter`,`again`].includes(e);n&&(!this.save.set.hints||this.view.t-(this.hintAt||-99)<9)||(n&&(this.hintAt=this.view.t),this.ui.radio(t.map(([t,n],r)=>({who:t,text:n,name:bb.who[t].name,id:`${e}_${r}`,dur:this.sound.len(`${e}_${r}`)}))))}playScene(e){let t=bb.scenes[e];return this.state=`scene`,this.ui.hudOn(!1),this.input.menu.length=0,new Promise(n=>{let r=-1,i=i=>{if(r++,i||r>=t.lines.length){this.sceneNext=null,this.sound.hush(),this.ui.hide(),n();return}let[a,o]=t.lines[r];this.ui.scene(a,o,bb.who[a].name),this.sceneT=this.sound.len(`${e}_${r}`)+1.1,this.sound.say(`${e}_${r}`)};this.sceneNext=i,i(),this.ui.el.onclick=()=>this.sceneNext&&this.sceneNext(!1)}).finally(()=>{this.ui.el.onclick=null})}events(){let e=this.w,t=this.view,n=this.sound,r=e.ev;e.ev=[];for(let[i,a]of r){t.event(i,a,e);let r=a.x;switch(i){case`fire`:n.play(a.lens===`clear`?`shot`:a.lens,{vol:a.lit?.5:.38,x:r});break;case`hit`:n.play(`hit`,{vol:.5,x:r});break;case`bossHit`:n.play(`bossHit`,{vol:.42,x:r});break;case`kill`:n.play(a.why===`end`||a.side?`break`:`burst`,{vol:a.side?.55:.5,x:r,gap:.04});break;case`split`:n.play(`split`,{vol:.75,x:r,gap:.03});break;case`clean`:n.play(`clean`,{vol:.7,x:r});break;case`fusing`:n.play(`hum`,{vol:.5,x:r});break;case`fuse`:n.play(`fuse`,{vol:.7,x:r});break;case`clank`:n.play(`shut`,{vol:.5,x:r});break;case`ping`:n.play(`ping`,{vol:.4,x:r});break;case`eshot`:n.play(a.k?`needle`:`eshot`,{vol:(a.k,.3),x:r});break;case`entry`:n.play(`entry`,{vol:.28,x:r});break;case`tele`:n.play(`flutter`,{vol:.4,x:r});break;case`dive`:n.play(`dive`,{vol:.5,x:r});break;case`boom`:n.play(`heavy`,{vol:.45,x:r,gap:.1});break;case`graze`:n.play(`uiSlide`,{vol:.3,x:r});break;case`prism`:n.play(`ping`,{vol:.1,x:r,rate:1.4});break;case`hurt`:n.play(`paneCrack`,{vol:1}),this.input.rumble(1,260);break;case`over`:n.play(`lost`,{vol:1}),n.silence(1.5),setTimeout(()=>n.music(`over`),900),this.overAt=1.6;break;case`mult`:n.play(`chain`+Tb(a.k-2,0,7),{vol:.7});break;case`chainBreak`:n.play(`chainBreak`,{vol:.4});break;case`lens`:n.play(`upgrade`,{vol:.8});break;case`pane`:n.play(`paneFix`,{vol:.8});break;case`fade`:n.play(`chainBreak`,{vol:.25});break;case`steal`:n.play(`steal`,{vol:.8});break;case`beaconReady`:n.play(`beaconReady`,{vol:.8});break;case`beam`:n.play(`beacon`,{vol:1}),this.input.rumble(.8,500);break;case`icewarn`:n.play(`icefall`,{vol:.5,x:r});break;case`icefall`:n.play(`dive`,{vol:.3,x:r});break;case`icebreak`:n.play(`icebreak`,{vol:.5,x:r});break;case`blockbreak`:n.play(`crash_ice`,{vol:.7,x:r});break;case`tink`:n.play(`ping`,{vol:.12,x:r,rate:1.6});break;case`bell`:n.play(e.zone===`quay`?`bellBig`:`ping`,{vol:.6,x:r,gap:.1});break;case`secret`:n.play(`secret`,{vol:1}),e.zone===`quay`&&n.play(`bellBig`,{vol:.8});break;case`heavywarn`:case`boltwarn`:n.play(`warn`,{vol:.55,gap:.4});break;case`column`:n.play(`heavy`,{vol:.7,gap:.1});break;case`thunder`:n.play(`thunder`,{vol:.8,gap:.15});break;case`wave`:a.big&&n.play(`wave`,{vol:1});break;case`sing`:n.play([`entry`,`ping`,`heavy`][a.i],{vol:[.25,.35,.35][a.i],x:r,gap:.09});break;case`segbreak`:case`panefree`:n.play(`burst`,{vol:.7,x:r});break;case`warn`:n.play(`warn`,{vol:1}),setTimeout(()=>n.play(`warn`,{vol:1}),760),setTimeout(()=>n.play(`groan`,{vol:.8}),1500),this.ui.warn(l[a.id],a.mini),this.warnT=2.7;break;case`boss`:this.ui.hide();break;case`roar`:n.play(`roar`+{foreman:0,saltwing:0,vesper1:3,vesper2:3,choir:1,oldrime:2,larva:2,sisters:4,emperor:3,rosace:4}[a.id],{vol:/vesper/.test(a.id)?.25:.95}),/vesper/.test(a.id)&&n.play(`whistle`,{vol:.8});break;case`phase`:n.play(`bossPhase`,{vol:1}),this.input.rumble(.8,300);break;case`crash`:n.play(`crash_`+{quay:`metal`,chapel:`stone`,icearch:`ice`,blacksea:`wood`,lantern:`wood`}[a.zone],{vol:1});break;case`bossDie`:n.play(`bossDie`,{vol:1}),this.input.rumble(1,700);break;case`bossDown`:a.mini||n.setLevel(0),this.ui.banner(a.mini?`${l[a.id]} gives way`:`${l[a.id]} is free`,a.mini?``:`${d[e.zone].name} is lit`,3),this.goalsNew(this.bank());break;case`perfect`:this.ui.banner(`Not a scratch`,`15,000`,2.4);break;case`waveClear`:this.ui.pop(innerWidth/2,innerHeight*.34,`Clear`,!0);break;case`zone`:e.time>.1?this.swap(a):(this.ui.banner(d[a.zone].name,a.loop?[``,`Night watch`,`Storm watch`][a.loop%3]||`Watch ${a.loop+1}`:d[a.zone].sub,3),this.zoneLines(a));break;case`rest`:this.check(!0),this.ui.banner(`A quiet minute`,`Take one lens`,2.6);break;case`say`:this.say(a.k);break;case`win`:this.win(a);break;case`attackEnd`:this.finish();break;case`score`:if(a.s>=200){let e=t.F;this.ui.pop(innerWidth/2+a.x/(e.H*t.a)*innerWidth,innerHeight*(1-a.y/e.H),cb(a.s),a.s>=2500)}}}}zoneLines(e){if(this.w.o.mode===`attack`||this.w.o.mode===`rush`)return;let t=e.loop&&e.zone===`quay`?e.loop%3==2?`storm`:`night`:e.zone,n=bb.scenes[t].lines;this.ui.radio(n.map(([e,n],r)=>({who:e,text:n,name:bb.who[e].name,id:`${t}_${r}`,dur:this.sound.len(`${t}_${r}`)})),!0)}async swap(e){this.state=`swap`,this.check(!1),await this.fade(1,.45),await this.enterZone(e.zone,e.loop),this.ui.banner(d[e.zone].name,e.loop?[`Day watch`,`Night watch`,`Storm watch`][e.loop%3]:d[e.zone].sub,3),this.zoneLines(e),this.state=`play`,this.left=0,this.fade(0,.5)}async win(e){let t=this.w;this.state=`winning`;let n=this.save.slot.stats;t.o.practice||(e.rush?n.rush=n.rush?Math.min(n.rush,t.rushT):t.rushT:(n.finish[t.o.diff]=1,t.used||n.oneCredit++,this.save.slot.done=!0)),!e.rush&&!t.o.practice&&(this.save.slot.check=null),this.earned=(this.earned||[]).concat(this.bank()),this.sound.music(`victory`),e.rush,await new Promise(e=>setTimeout(e,1200)),e.rush||await this.playScene(`ending`),this.finish(!0)}finish(e){let t=this.w;if(!t)return;if(this.state=`result`,document.body.classList.remove(`playing`),this.ui.hudOn(!1),this.sound.roll(0),t.o.mode===`attack`){let e=this.save.slot.stats;e.attack=Math.max(e.attack,t.score),this.sound.music(`victory`)}let n=!t.o.practice&&t.score>this.save.slot.stats.best,r=(this.earned||[]).concat(this.bank());this.earned=[],!e&&t.o.mode===`endless`&&(this.save.slot.check=null),this.save.put(),this.res={mode:t.o.mode,won:e,score:t.score,time:t.rushT,best:n,badge:e&&!t.used&&t.o.mode===`story`&&!t.o.practice,goals:r,title:e?t.o.mode===`rush`?`All ten are free`:`The great window is whole`:t.o.mode===`attack`?`Time`:`End of the watch`,rows:[[`Reached`,d[t.zone].name+(t.loop?`, watch ${t.loop+1}`:``)],[`Moths broken`,cb(t.stat.kills)],[`Clean cuts`,cb(t.stat.clean)],[`Best chain`,`x`+t.stat.bestMult],[`Panes lost`,t.stat.hits],[`Continues`,t.used],[`Time`,lb(t.time)]]};let i=t.o.mode,a=i===`rush`?t.rushT:t.score;!t.o.practice&&(i!==`rush`||e)&&this.save.rank(i,a)<10?(this.iniS=i===`rush`?lb(t.rushT):cb(t.score),this.ui.initials(this.save.set.name,this.iniS)):this.ui.results(this.res)}signed(){let e=this.w,t=e.o.mode;this.save.set.name=this.ui.iv,this.save.score(t,{n:this.ui.iv,s:e.score,t:e.rushT,d:e.o.diff,z:d[e.zone].name+(e.loop?` ${e.loop+1}`:``),one:t===`story`&&this.res.won&&!e.used,p:e.o.players,at:Date.now()}),this.ui.results(this.res)}toWorld(e,t){let n=this.view.F.H*this.view.a;return t?e/innerWidth*n:(e/innerWidth-.5)*n}frame(e){this.manual||requestAnimationFrame(e=>this.frame(e));let t=e-this.last;this.last=e;let n=Math.min(.1,Math.max(0,t/1e3));this.tick(n,t)}tick(e,t=e*1e3){let n=this.w,r=this.input;if(r.playing=this.state===`play`,r.poll(e),this.fadeG!==void 0){let t=e/this.fadeD;this.fadeV+=Tb(this.fadeG-this.fadeV,-t,t)}let i=r.menu.splice(0);for(let e of i)this.menuKey(e);if(this.state===`scene`&&(this.sceneT-=e,this.sceneT<=0&&this.sceneNext?.(!1)),n&&(this.state===`play`||this.state===`winning`||this.state===`scene`&&n.over)){if(this.state===`play`){let e=this.sound.beat();if(e!==null){(u6[n.zone]?.bars||24)*4;let t=(e-n.beat)%1;t>.5&&--t,t<-.5&&(t+=1),n.pull=t*.6}else n.pull=0}let i=this.save.set.speed;this.left+=e*i;let a=0;for(;this.left>=.008333333333333333&&a++<14;)n.players.forEach((e,t)=>{e.in=this.bot?we(n,e,this.bot,(this.bm||=[{},{}])[t]):r.read(t,n.players.length,e.x,(e,t)=>this.toWorld(e,t),n.hw-.7)}),n.step(de),this.left-=de;a>=14&&(this.left=0),this.events();let o=0;n.phase===`wave`&&(o=Tb(.35+n.waveI*.14+(n.panes===1?.8:0),0,1.6)),n.phase===`warn`&&(o=1),n.phase===`boss`&&(o=n.mini?1.55:1.7+(n.boss&&n.boss.phase>1?.3:0)),n.phase===`rest`&&(o=0),n.phase===`gap`&&(o=this.lv),Math.abs((this.lv||0)-o)>.04&&(this.lv=o,this.sound.setLevel(o));let s=Math.max(...n.players.map(e=>Math.abs(e.vx)));this.sound.roll(this.state===`play`?Tb(s/12,0,1):0),this.warnT>0&&(this.warnT-=e,this.warnT<=0&&this.state===`play`&&this.ui.hide()),this.overAt>0&&(this.overAt-=e,this.overAt<=0&&(this.state=`over`,document.body.classList.remove(`playing`),this.ui.over({score:n.score,cont:n.continues>0&&n.o.mode!==`endless`&&n.o.mode!==`attack`,left:n.continues}),this.sound.say(`again_0`))),this.state===`play`&&this.ui.hudTick(n,e,this.save.set,t)}let a=this.state===`pause`;this.noDraw||this.view.draw(n,a?0:e,this.state===`play`?this.left:0,{fade:this.fadeV,flock:!n,camx:void 0}),this.ui.tick(e),wb(`#c`).classList.toggle(`nocur`,this.state===`play`),this.state===`play`&&t>1&&this.view.stage.tune(t)}menuKey(e){this.state===`play`?e===`pause`&&this.pause(!0):this.state===`scene`?(e===`ok`&&this.sceneNext?.(!1),(e===`back`||e===`pause`)&&this.sceneNext?.(!0)):this.state===`pause`&&e===`pause`?this.ui.name===`pause`&&this.pause(!1):e===`retry`&&(this.state===`over`||this.ui.name===`results`)?this.state===`over`?this.retry():this.start({...this.runCfg,noIntro:!0}):e!==`pause`&&this.ui.nav(e)}};_6.prototype.duckAll=function(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.bus.effects.gain.setTargetAtTime(e?0:this.vol.effects**1.6*.8,t,.05),this.bus.voices.gain.setTargetAtTime(e?0:this.vol.voices**1.6*1.25,t,.05),this.bus.music.gain.setTargetAtTime(this.vol.music**1.6*(e?.3:.95),t,.1)},new e8().boot();