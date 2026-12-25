(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var i=(e,t)=>e[1]+(e[3]-e[1])*(Math.min(Math.max(t,e[0]),e[2])-e[0])/(e[2]-e[0]||1),a=e=>Math.round(e*100)/100;function e(e,t,n,r,o){let s={id:e,name:t,kind:n,...r,yr:r.h,g:[],s:[],l:[],m:[],h:[],e:[],r:[],c:[],x:[],p:[],j:[],t:[]},c=r.st||`beam`,l=(e,t)=>typeof e==`number`?e:a(i(e,t));o({L:s,g:(e,t,n,r={})=>{let i=[e,n,t,r.y1??n,r.st||(r.v?`belt`:c),r.v||0];return s.g.push(i),i},s:(e,t,n,r,i=`crate`)=>{let a=[e,n,t,r,i];return s.s.push(a),[e,r,t,r]},l:(e,t,n)=>{s.l.push([e,l(t,e),l(n,e)])},m:(e,t)=>{s.m.push({k:e,...t})},lift:(e,t,n,r,i,a={})=>s.m.push({k:`lift`,x:e,y:t,dx:n,dy:r,T:i,w:2.2,...a}),loop:(e,t,n,r,i,a={})=>s.m.push({k:`loop`,x:e,y0:t,y1:n,n:r,v:i,w:2,...a}),hook:(e,t,n,r,i,a=0)=>s.m.push({k:`hook`,x:e,y:t,R:n,A:r,T:i,p:a,w:1.7}),pair:(e,t,n,r,i={})=>s.m.push({k:`pair`,x1:e,x2:t,y:n,d:r,w:2.2,...i}),beat:(e,t,n,r=0,i=4,a=2.4)=>s.m.push({k:`beat`,x0:e,x1:t,y:n,p:r,T:i,on:a}),drop:(e,t,n)=>s.m.push({k:`drop`,x0:e,x1:t,y:n}),awn:(e,t,n,r=22.5)=>s.m.push({k:`awn`,x0:e,x1:t,y:n,v:r}),roll:(e,t,n,r,i,a={})=>s.h.push({k:`roll`,it:e,x:t,y:n,d:r,T:i,...a}),fall:(e,t,n,r,i={})=>s.h.push({k:`fall`,it:e,x:t,y:n,T:r,...i}),jet:(e,t,n,r,i,a,o=0)=>s.h.push({k:`jet`,x:e,y:t,d:n,R:r,on:i,off:a,p:o}),wire:(e,t,n,r,i,a=0)=>s.h.push({k:`wire`,x0:t,x1:n,y:l(e,t),on:r,off:i,p:a}),ball:(e,t,n,r,i,a=.9,o=0)=>s.h.push({k:`ball`,x:e,y:t,R:n,A:r,T:i,r:a,p:o}),bolt:(e,t,n,r,i={})=>s.h.push({k:`bolt`,xs:e,y0:t,y1:n,T:r,...i}),e:(e,t,n,r={})=>s.e.push([e,n,l(t,n),r]),r:(e,t,n,r)=>s.r.push([t,l(e,t),n,l(e,n),r]),ra:(e,t,n,r,i,a=1.5)=>s.r.push([e,t,n,r,i,a]),c:(e,t,n=1)=>s.c.push([t,l(e,t),n]),x:(e,t)=>s.x.push([e,l(t,e)]),f:(e,t)=>{s.f=[e,l(t,e)]},p:(e,t,n)=>s.p.push([e,t,l(n,t)]),j:(e,t)=>s.j.push([t,l(e,t)]),start:(e,t)=>{s.start=[t,l(e,t)]},goal:(e,t)=>{s.goal=[t,l(e,t)]},say:(e,t,n)=>s.t.push([e,t,n]),chase:e=>{s.chase=e},boss:(e,t,n,r)=>{s.boss={k:e,x0:t,x1:n,y:r}}},s);for(let e of Object.keys(s))Array.isArray(s[e])&&!s[e].length&&delete s[e];return s}var t=[e(`1-1`,`Posted Bills`,`climb`,{st:`plank`,time:100,w:[-3,50],h:[-4,32]},e=>{let t=e.g(-3,13,0,{st:`ground`}),n=e.g(15.6,32,0,{st:`ground`}),r=e.g(35,50,0,{st:`ground`});e.start(t,0),e.say(1,0,`run`),e.s(7,8.3,0,1.1),e.say(5.4,0,`jump`),e.r(t,2,6,5),e.ra(12.4,0,16.2,0,5,1.8),e.s(22,23.4,0,1.4),e.s(23.4,24.8,0,2.6),e.r(n,17,21,5),e.x(24.1,2.6),e.e(`buggy`,n,28),e.say(27,0,`stomp`),e.ra(31.6,0,35.4,0,5,2.2),e.c(r,37);let i=e.g(33,49,4.2),a=e.g(22,30,4.2);e.l(47,r,i),e.say(45.6,0,`climb`),e.r(i,36,45,7),e.r(a,24,29,4);let o=e.g(20,40,8.4,{y1:9.4});e.l(23,a,o),e.roll(`spool`,39,13.6,-1,4.2,{mode:`alt`,ya:3,yb:14,p:2}),e.say(27,8.6,`hop`),e.r(o,26,37,8),e.c(a,27,-1);let s=e.g(31,49,13.6),c=e.g(43,49,10.4);e.l(38.6,o,s),e.x(47.5,c),e.ra(41,10,44,10.4,3,1),e.e(`buggy`,s,44),e.p(`hat`,47.6,s);let l=e.g(14,34,17.8);e.l(33,s,l),e.c(l,31,-1),e.g(17,21,20.4),e.r(l,17,30,9),e.e(`buggy`,l,20),e.roll(`spool`,15,22,1,5,{ya:15,yb:23,p:1});let u=e.g(4,11,19.6),d=e.g(-2,9,23.8);e.ra(10.5,19.6,14.5,17.8,4,1.5),e.l(5,u,d),e.x(-1,d),e.r(d,0,8,6);let f=e.g(11.6,30,24.6);e.awn(12,15,25.6),e.say(9,23.8,`awning`),e.g(12.5,17,30.2,{st:`beam`}),e.ra(13.5,27,13.5,30,4,0),e.g(20,34,28.6,{st:`beam`}),e.goal(28.6,32),e.r(f,18,28,6)}),e(`1-2`,`Coal Chute Alley`,`belt`,{st:`plank`,time:110,w:[0,40],h:[-4,40]},e=>{let t=e.g(0,40,0,{st:`ground`});e.start(t,2),e.say(4,0,`belt`),e.r(t,5,12,5);let n=e.g(9,26,1.6,{v:2.6});e.g(29,40,2.4),e.s(9,9.8,0,1),e.r(n,11,24,7),e.fall(`coal`,14,9,2.6,{ya:-1,yb:5}),e.fall(`coal`,21,9,2.6,{p:1.3,ya:-1,yb:5}),e.x(20,t),e.awn(33,36,3.4),e.ra(34.5,5,34.5,9,4,0);let r=e.g(28.5,32,7.6),i=e.g(37,40,8.4);e.p(`hat`,38.8,i),e.c(r,30,-1);let a=e.g(10,26.5,9,{v:2.4});e.fall(`coal`,13,16,2.4,{ya:5,yb:12}),e.fall(`coal`,18,16,2.4,{p:.8,ya:5,yb:12}),e.fall(`coal`,23,16,2.4,{p:1.6,ya:5,yb:12}),e.r(a,12,25,7),e.say(26,9,`against`);let o=e.g(0,7.5,9.6);e.r(o,2,6,3),e.c(o,5),e.e(`hotpot`,o,2.4,{d:1}),e.x(1,6.6),e.g(0,2,6.6),e.awn(4,7,11.2,21);let s=e.g(8.5,22,15.6,{v:-2.6});e.g(24,34,17.2,{v:3}),e.e(`gull`,0,16,{r:4}),e.L.e.at(-1)[2]=20,e.r(s,10,21,6),e.ra(21.6,15.8,24.4,17.2,3,1.5),e.fall(`coal`,27,25,2,{ya:13,yb:21}),e.fall(`coal`,31,25,2,{p:1,ya:13,yb:21});let c=e.g(36,40,18);e.c(c,38,-1);let l=e.g(28,40,22.2);e.l(39,c,l),e.e(`buggy`,l,33),e.r(l,29,37,5);let u=e.g(12,26,23.4,{v:3});e.roll(`drum`,13,27.8,1,2.8,{mode:`keep`,ya:20,yb:28}),e.r(u,14,24,6);let d=e.g(4,9.6,24);e.x(5,d),e.awn(9,11.6,25.8,23),e.L.s||=[];let f=e.g(0,8,30.6),p=e.g(13,28,31.4);e.c(p,15),e.r(f,1,7,5),e.p(`magnet`,1.4,f),e.e(`buggy`,p,22),e.r(p,17,27,6);let m=e.g(26,38,35.6);e.l(27,p,m),e.e(`hotpot`,m,33),e.goal(m,36.6)}),e(`1-3`,`Hot Rivets`,`rivet`,{st:`beam`,time:120,w:[-22,22],h:[-4,26]},e=>{let t=e.g(-22,22,0,{st:`ground`});e.start(t,0),e.say(0,0,`joints`),e.r(t,-8,-3,4),e.r(t,3,8,4),e.c(t,0);let n=e.g(-21,-9,4.2),r=e.g(-6,6,4.2),i=e.g(9,21,4.2);e.l(-12,t,n),e.l(12,t,i),e.j(n,-20),e.j(i,20),e.e(`hotpot`,n,-15),e.e(`hotpot`,i,15),e.j(r,0),e.r(r,-4,4,5),e.ra(-9.2,4.2,-5.8,4.2,4,1.5),e.ra(5.8,4.2,9.2,4.2,4,1.5);let a=e.g(-18,-5,8.4),o=e.g(5,18,8.4);e.l(-16,n,a),e.l(16,i,o),e.r(a,-14,-6,5),e.r(o,6,14,5),e.e(`buggy`,a,-9),e.e(`buggy`,o,9),e.roll(`pipe`,-5.6,15.6,-1,4.4,{p:1.5,ya:2,lad:.4}),e.roll(`pipe`,5.6,15.6,1,4.4,{p:3.5,ya:2,lad:.4});let s=e.g(-3,3,10.4);e.ra(-5,8.6,-3,10.4,2,1),e.p(`hat`,0,s);let c=e.g(-21,-7,12.6),l=e.g(7,21,12.6);e.l(-7.8,a,c),e.l(7.8,o,l),e.j(c,-19.5),e.j(l,19.5),e.c(s,1.6),e.e(`gull`,0,0,{r:5}),e.L.e.at(-1)[2]=19.5,e.x(-21,8.4),e.g(-22,-20.2,8.4),e.x(21,8.4),e.g(20.2,22,8.4);let u=e.g(-6,6,15.6);e.awn(-13,-10.4,13.6,24),e.awn(10.4,13,13.6,24),e.j(u,-5),e.j(u,5),e.r(u,-3,3,5);let d=e.g(-16,-10,19),f=e.g(10,16,19);e.x(-15,d),e.r(f,11,15,4),e.p(`life`,15,f);let p=e.g(-2.6,2.6,19.4);e.l(0,u,p),e.goal(p,1.6)}),e(`1-4`,`Bucket and Pulley`,`hoist`,{st:`plank`,time:130,w:[-2,150],h:[-4,38]},e=>{let t=e.g(-2,12,0,{st:`ground`});e.start(t,1),e.say(8,0,`bucket`),e.r(t,3,9,4),e.loop(12.6,.2,15,4,1.9,{st:`bucket`});let n=e.g(16,24,5),r=e.g(2,11.4,9.5);e.r(n,17,23,4),e.e(`buggy`,n,20),e.x(23.4,n),e.r(r,4,10,4),e.p(`hat`,3,r),e.fall(`brick`,19,13,2.8,{ya:3,yb:9});let i=e.g(16,26,13.8);e.c(i,17.4),e.r(i,19,25,4),e.loop(27,29,12,4,2.1,{st:`bucket`}),e.loop(31.4,12,29,4,2.1,{st:`bucket`}),e.say(25,13.8,`updown`);let a=e.g(34.4,40,17);e.x(39.4,a),e.r(a,35,38,3),e.e(`gull`,0,24,{r:4}),e.L.e.at(-1)[2]=22;let o=e.g(35,47,25);e.c(o,38),e.r(o,40,45,4),e.say(42,25,`chase`);let s=[[48.6,58,25],[61,68,26],[70.4,76,28],[79,88,25.4],[91,97,27.2],[100,109,24.6],[111.6,116,26.8],[118.6,123,29],[126,136,26],[139,150,27.4]].map(([t,n,r])=>e.g(t,n,r));for(let t of s)e.r(t,t[0]+1,t[2]-1,4);e.s(83,84.2,25.4,26.6),e.e(`buggy`,s[5],105),e.awn(131,133.6,27.2,22);let c=e.g(127,137,32.2);e.x(135,c),e.r(c,128,134,4),e.s(63.6,64.8,26,27.2),e.chase({ax:`x`,dir:1,at:49.4,s:38,e:141,v:5.7,lag:13,gate:1}),e.goal(s[9],147),e.f(113.8,30.4)}),e(`1-5`,`The Gobbler`,`boss`,{st:`plank`,time:150,w:[-2,62],h:[-4,22]},e=>{let t=e.g(-2,14,0,{st:`ground`});e.start(t,1),e.r(t,4,12,5);let n=e.g(11,24,4.2);e.l(13,t,n),e.e(`buggy`,n,19),e.r(n,15,22,5);let r=e.g(8,20,8.4);e.l(18.8,n,r),e.fall(`brick`,12,16,2.4,{ya:5,yb:12}),e.r(r,9,17,5),e.x(8.6,0),e.awn(9,11.6,9.6,21),e.x(4,14),e.g(1,7,14);let i=e.g(14,27,13.6);e.p(`hat`,15,i),e.r(i,17,25,5),e.e(`hotpot`,i,22);let a=e.g(29.6,38,10);e.r(a,31,36,4),e.c(a,36),e.g(38,62,4,{st:`ground`}),e.boss(`gobbler`,40,61,4),e.g(41,44,7),e.g(57,60,7),e.p(`hat`,42.5,7),e.x(58.5,7),e.say(43,4,`valve`)})],n=[e(`2-1`,`Lunch Beam`,`hoist`,{st:`beam`,time:140,w:[-3,52],h:[-5,54]},e=>{let t=e.g(-3,12,0,{st:`slab`});e.start(t,0),e.r(t,3,10,5),e.say(10.5,0,`pair`),e.pair(13.2,17.4,1.2,1.4);let n=e.g(21,34,5.2);e.r(n,23,32,6),e.e(`tamper`,n,28),e.x(18,-1.5),e.g(17,19.4,-1.5),e.g(12.6,15,-1.5),e.lift(35.4,5.2,0,6.4,6);let r=e.g(39,52,11.6,{st:`slab`});e.c(r,41),e.r(r,43,50,5),e.e(`buggy`,r,47),e.pair(30.5,35,13.4,1.4);let i=e.g(17,28.4,17.2);e.r(i,19,27,5),e.e(`spitter`,i,18.6),e.p(`hat`,23,i),e.x(38,17.6),e.g(37,40,17.6),e.lift(4.4,17.6,9.6,0,6);let a=e.g(-3,3,18,{st:`slab`});e.c(a,1),e.pair(-1.5,3.4,20.4,1.6,{w:2});let o=e.g(7,20,23.4,{y1:25});e.roll(`pipe`,19,30.4,-1,3.8,{mode:`keep`,ya:18,yb:31}),e.r(o,9,19,6),e.g(-3,-.6,25),e.x(-2,25),e.lift(21.6,25.4,0,6.4,6,{p:1}),e.g(24,25.4,31.4),e.lift(26,32,9,0,6,{p:4});let s=e.g(38,52,32.4);e.c(s,40),e.e(`tamper`,s,45),e.e(`buggy`,s,49),e.r(s,42,50,6),e.ra(27,33,36,33,6,1.4),e.pair(40,44.6,34.4,1.5);let c=e.g(48,52,38.6);e.p(`canvas`,50,c),e.pair(33,37.4,38.6,1.5),e.g(42,45.6,39.2);let l=e.g(18,30,42.4);e.r(l,20,28,5),e.e(`gull`,0,24,{r:5}),e.L.e.at(-1)[2]=47,e.x(29.4,38),e.g(28,30.6,38),e.lift(15,42.4,0,5,4);let u=e.g(0,13.4,47.4,{st:`slab`});e.r(u,4,12,5),e.goal(u,1.6)}),e(`2-2`,`Plasterers' Row`,`climb`,{st:`slab`,time:150,w:[0,44],h:[-4,50]},e=>{let t=e.g(0,44,0);e.start(t,2),e.r(t,5,14,6),e.s(16,16.6,1.9,4.4,`wall`),e.s(30,30.6,1.9,4.4,`wall`),e.e(`tamper`,t,22),e.e(`kettle`,t,36),e.r(t,32,41,5),e.say(12,0,`duck`),e.jet(16.3,1.55,[1,0],4,1.1,1.7);let n=e.g(0,12,4.4),r=e.g(15,29,4.4),i=e.g(32,44,4.4);e.l(42.4,t,i),e.s(37,38.2,4.4,5.25),e.e(`spitter`,r,17),e.roll(`pipe`,43,9.4,-1,3.6,{mode:`keep`,ya:3,yb:9.5,p:1}),e.r(i,33,41,5),e.r(r,18,27,5),e.r(n,3,10,4),e.c(n,9,-1),e.x(1,n);let a=e.g(0,20,8.8),o=e.g(23,44,8.8);e.l(3,n,a),e.s(10,10.6,10.8,13.2,`wall`),e.e(`buggy`,a,8),e.e(`tamper`,a,16),e.r(a,5,18,7),e.r(o,25,40,7),e.e(`kettle`,o,34),e.jet(27,8.8,[0,1],3.6,1.2,1.8),e.jet(30,8.8,[0,1],3.6,1.2,1.8,1.5),e.p(`hat`,43,o);let s=e.g(14,44,13.2);e.l(41,o,s),e.c(s,38,-1),e.s(33,33.6,15.1,17.6,`wall`),e.roll(`pipe`,15,17,1,3.2,{mode:`keep`,ya:11,yb:17.5}),e.r(s,17,36,9),e.e(`hotpot`,s,27);let c=e.g(0,10.6,13.2,{st:`plank`});e.x(1.4,c),e.drop(10.8,13.8,13.2);let l=e.g(0,9,17.6),u=e.g(12,26,17.6),d=e.g(29,44,17.6);e.l(17,s,u),e.r(u,14,25,5),e.r(d,31,42,6),e.e(`spitter`,d,42),e.e(`tamper`,d,35),e.r(l,2,8,3),e.p(`whistle`,3,l);let f=e.g(8,44,22);e.l(43,d,f),e.c(f,40,-1),e.fall(`brick`,34,26,2.2,{ya:20,yb:26}),e.fall(`brick`,28,26,2.2,{ya:20,yb:26,p:.7}),e.fall(`brick`,22,26,2.2,{ya:20,yb:26,p:1.4}),e.r(f,12,37,9),e.e(`kettle`,f,16);let p=e.g(0,30,26.4),m=e.g(33.4,44,26.4);e.l(9.6,f,p),e.r(p,3,28,8),e.s(20,21.4,26.4,27.25),e.e(`buggy`,p,25),e.x(42.6,m),e.x,e.l(28.6,p,30.8);let h=e.g(4,34,30.8);e.roll(`pipe`,5,35,1,3,{mode:`keep`,ya:28,yb:35.5}),e.roll(`pipe`,33,39.4,-1,4.6,{mode:`keep`,ya:33,yb:40,p:2}),e.c(h,26,-1),e.r(h,8,24,6),e.l(5.6,h,35.2);let g=e.g(2,36,35.2);e.r(g,8,32,7),e.e(`tamper`,g,20),e.goal(g,34)}),e(`2-3`,`Brick Line`,`belt`,{st:`beam`,time:150,w:[0,70],h:[-4,42]},e=>{let t=e.g(0,9,0,{st:`slab`});e.start(t,1.5),e.r(t,3,8,4);let n=e.g(11,31,1,{v:-3}),r=e.g(34,54,1,{v:3.4});e.fall(`brick`,16,9,2.4,{ya:-1,yb:6}),e.fall(`brick`,21,9,2.4,{ya:-1,yb:6,p:.8}),e.fall(`brick`,26,9,2.4,{ya:-1,yb:6,p:1.6}),e.r(n,13,29,8),e.r(r,36,52,8),e.jet(41,1,[0,1],3,1.1,1.5),e.jet(47,1,[0,1],3,1.1,1.5,1.3),e.x(32.4,-2),e.g(31.4,33.6,-2);let i=e.g(57,70,1.6,{st:`slab`});e.c(i,59),e.e(`tamper`,i,64),e.r(i,61,68,4);let a=e.g(56,70,6);e.l(69,i,a),e.e(`spitter`,a,58),e.p(`hat`,57,a);let o=e.g(35,53.4,7.6,{v:-3.2}),s=e.g(13,31.6,8.4,{v:3});e.r(o,37,51,7),e.r(s,15,30,7),e.roll(`drum`,14,13,1,2.7,{mode:`keep`,ya:4,yb:13.5}),e.e(`trolley`,0,43,{r:5}),e.L.e.at(-1)[2]=10.4,e.ra(40,13,46,13,4,1);let c=e.g(0,10,8.4,{st:`slab`});e.c(c,6),e.r(c,2,8,3),e.awn(.6,3.2,9.6,21);let l=e.g(5,14,13.6),u=e.g(0,2.4,14.6);e.x(1,u),e.e(`buggy`,l,10);let d=e.g(16,24,15,{v:3}),f=e.g(26.4,34,17,{v:-3}),p=e.g(17,24,19.4,{v:3}),m=e.g(26.4,34,21.6,{v:-3});for(let t of[d,f,p,m])e.r(t,t[0]+1.5,t[2]-1.5,4);e.fall(`brick`,20,27,1.8,{ya:13,yb:24}),e.fall(`brick`,30,27,1.8,{ya:13,yb:24,p:.9});let h=e.g(36.6,46,23,{st:`slab`});e.c(h,38),e.p(`magnet`,44,h);let g=e.g(48,66,23.6,{v:4});e.drop(67,70,24.6),e.r(g,50,64,8),e.jet(54,23.6,[0,1],3,1,1.4),e.jet(58,23.6,[0,1],3,1,1.4,.8),e.jet(62,23.6,[0,1],3,1,1.4,1.6);let _=e.g(56,70,28.6);e.l(68.8,24.6,_),e.L.l.pop(),e.awn(67.6,70,25.8,19.5),e.e(`kettle`,_,60),e.r(_,58,66,4);let v=e.g(34,53.6,29.6,{v:2.6});e.r(v,36,52,7),e.roll(`pipe`,35,34,1,2.9,{mode:`keep`,ya:26,yb:34});let y=e.g(18,31.4,30.4,{st:`slab`});e.c(y,29,-1),e.e(`tamper`,y,24),e.x(18.6,34),e.g(17,20.4,34),e.r(y,20,28,4);let b=e.g(0,15,32);e.r(b,4,14,5),e.goal(b,1.8)}),e(`2-4`,`Dead Man's Lift`,`hoist`,{st:`beam`,time:140,w:[-14,14],h:[-4,84]},e=>{let t=e.g(-14,14,0,{st:`slab`});e.start(t,-11),e.r(t,-8,0,5),e.e(`tamper`,t,4),e.loop(9,.2,17,4,2.1),e.loop(-11,34,12,5,2.1);let n=e.g(-6,6.6,6);e.r(n,-4,4,5),e.e(`spitter`,n,-5);let r=e.g(-14,-8.6,9.4);e.x(-12.6,r),e.g(-6.4,4,12),e.e(`buggy`,12,0);let i=e.g(-5,14,18,{st:`slab`});e.c(i,6,-1),e.r(i,-3,4,5),e.p(`hat`,13,i),e.e(`kettle`,i,1),e.g(-14,-11.6,14.6),e.lift(-4,18.4,0,8,6),e.lift(1.4,26.4,0,6,6,{p:3}),e.wire(e.g(5,14,26),8,11,1.4,1.6),e.x(13,26),e.r(26,6,12,4);let a=e.g(-14,14,33,{st:`slab`});e.c(a,0),e.say(0,33,`chaseUp`),e.r(a,-8,8,7),e.p(`hat`,-11,a);let o=35.8;[[6,12],[-1.5,4],[-10,-4],[-13,-8.4],[-5.6,1],[3.6,9],[8,13.4],[.4,5.6],[-7,-1.6],[-13.4,-9],[-6.4,-1],[1.6,7],[9,13.4],[2.4,6.6],[-4.8,0]].forEach(([t,n],r)=>{let i=e.g(t,n,o);e.r(i,t+.8,n-.8,3),(r===4||r===9)&&e.e(`tamper`,i,(t+n)/2+1),o+=r%3==2?2.2:2.7}),e.x(-13,o-12),e.g(-14,-11.8,o-12),e.chase({ax:`y`,dir:1,at:35.4,s:25,e:o-1.2,v:2.7,lag:10,gate:1});let s=e.g(-14,14,o+.2,{st:`slab`});e.r(s,2,9,4),e.goal(s,11),e.f(-10,s)}),e(`2-5`,`Thumper`,`boss`,{st:`slab`,time:160,w:[-2,50],h:[-4,40]},e=>{let t=e.g(-2,20,0);e.start(t,0),e.r(t,3,14,6),e.e(`tamper`,t,9),e.e(`kettle`,t,16),e.pair(21.4,26,1.4,1.4,{st:`beam`});let n=e.g(29.4,42,5.4);e.r(n,31,40,5),e.e(`spitter`,n,41),e.x(23.6,-1),e.g(22,25.4,-1);let r=e.g(27,40,10);e.l(39,n,r),e.r(r,28,37,5),e.roll(`pipe`,28,14.4,1,3.2,{mode:`keep`,ya:3,yb:14}),e.awn(23.6,26.2,11.2,21);let i=e.g(10,22,15);e.c(i,14,-1),e.p(`hat`,12,i),e.r(i,15,21,4),e.x(24.6,15.6),e.g(23.8,26,15.6);let a=e.g(-2,8,17);e.g(8,32,21),e.l(6.6,i,17),e.L.l.pop(),e.l(3,a,21.4),e.g(-2,6.4,21.4),e.boss(`thumper`,9,31,21),e.p(`hat`,0,21.4),e.g(11,13.6,24),e.g(26.4,29,24),e.x(12.3,27.2),e.g(11.4,13.2,27.2)})],r={v:3.1,T:7,on:3.2,alt:1},o=[e(`3-1`,`Flag Day`,`climb`,{st:`deck`,time:150,w:[-4,64],h:[-5,56],wind:r},e=>{let t=e.g(-4,16,0);e.start(t,-2),e.r(t,1,8,5),e.say(11,0,`wind`),e.e(`buggy`,t,12);let n=(t,n,r,i)=>e.g(t-r,t+i,n,{st:`spar`}),r=n(8,4.2,6,5),i=n(8,8.4,4,7),a=n(8,12.6,7,3),o=n(8,16.8,3,6);e.l(4,t,r),e.l(11,r,i),e.l(5,i,a),e.l(9.6,a,o),e.r(r,5,12,4),e.r(i,6,14,4),e.r(a,2,8,4),e.e(`gull`,0,8,{r:5}),e.L.e.at(-1)[2]=21,e.x(1.4,a),e.roll(`spool`,10,20.6,-1,4.6,{mode:`alt`,lad:.6,ya:2,yb:20}),e.g(18,21,17.4,{st:`spar`}),e.g(24.6,27,18.2,{st:`spar`}),e.ra(14,17,18,17.4,3,1.5),e.ra(21,17.4,24.6,18.2,3,1.5);let s=e.g(30,42,18.6);e.c(s,31.4),e.r(s,33,40,4),e.e(`plate`,s,38);let c=n(36,22.8,7,4),l=n(36,27,3,8),u=n(36,31.2,8,4),d=e.g(31,41,13.4,{st:`spar`});e.x(40,d),e.r(d,32,37,3),e.l(39,s,c),e.l(33.8,c,l),e.l(39,l,u),e.l(32,d,s),e.r(c,30,37,4),e.r(l,35,43,4),e.r(u,29,37,4),e.p(`hat`,43.4,l),e.e(`gull`,0,36,{r:5}),e.L.e.at(-1)[2]=36,e.e(`trolley`,0,36,{r:4}),e.L.e.at(-1)[2]=24.6,e.g(42.6,45.4,32,{st:`spar`}),e.g(48.6,51,32.6,{st:`spar`}),e.ra(45,32,49,32.6,3,1.5);let f=e.g(54,64,33);e.c(f,55),e.r(f,57,62,4);let p=n(58,37.2,6,5),m=n(58,41.4,4,6),h=n(58,45.6,7,4);e.l(61.6,f,p),e.l(55,p,m),e.l(62.6,m,h),e.r(p,53,60,4),e.r(m,55,62,4),e.e(`spitter`,p,53),e.e(`buggy`,m,58),e.roll(`spool`,60,49.6,-1,3.8,{mode:`alt`,lad:.6,ya:32,yb:48});let g=e.g(44,48.4,44,{st:`spar`});e.x(45,g);let _=n(58,49.8,5,5);e.l(53.4,h,_),e.goal(_,61.6),e.r(h,54,60,3)}),e(`3-2`,`Hook and Tackle`,`hoist`,{st:`deck`,time:160,w:[-3,92],h:[-7,46],wind:{v:2.2,T:9,on:3,alt:1}},e=>{let t=e.g(-3,9,0);e.start(t,-1),e.r(t,2,8,4),e.say(7,0,`hook`),e.hook(14.6,8.6,7.4,.55,4),e.hook(23,9,7.6,.6,4,1);let n=e.g(28.6,36,1.6);e.r(n,30,35,4),e.e(`buggy`,n,33),e.c(n,30),e.x(18.8,-2.4),e.g(17.6,20,-2.4),e.e(`trolley`,0,41,{r:3}),e.L.e.at(-1)[2]=1.6,e.say(35,1.6,`trolley`),e.g(44.8,47,4.2),e.hook(52,13,8.4,.62,4),e.hook(61,13.6,8.4,.62,4,2),e.r(4.2,45.2,46.6,2),e.ra(49,4.6,55,4.6,5,.8);let r=e.g(66.6,78,6);e.c(r,68),e.e(`plate`,r,74),e.r(r,70,77,5),e.p(`hat`,77,r);let i=e.g(80.6,92,7.4);e.e(`spitter`,i,91),e.r(i,82,89,5),e.loop(88.6,7.6,21,3,2.2);let a=e.g(74,87,16.4);e.c(a,84,-1),e.r(a,76,83,5),e.e(`gull`,0,78,{r:5}),e.L.e.at(-1)[2]=22,e.x(75,12.4),e.g(74,76.4,12.4),e.hook(69,25,8,.6,4),e.hook(60.6,26,8,.6,4,1.4),e.hook(52,27,8,.6,4,2.6),e.ra(66,17.6,55,19.4,7,0);let o=e.g(37,47,20);e.c(o,45,-1),e.r(o,38,43,4),e.e(`kettle`,o,40),e.lift(33.6,20,0,7.6,6);let s=e.g(19,31.6,27.6);e.r(s,21,30,5),e.e(`plate`,s,24),e.x(35.6,31),e.g(34.8,37.6,31),e.g(12,16,29.4),e.hook(8.6,38.6,7,.5,3),e.g(-3,3.6,34),e.p(`canvas`,-2,34),e.awn(2.4,5,35.4,21);let c=e.g(7,22,39.4);e.r(c,9,19,6),e.goal(c,20.6),e.f(30,31.4),e.g(29,31.4,31.4)}),e(`3-3`,`Bolt the Boom`,`rivet`,{st:`beam`,time:170,w:[-4,66],h:[-6,42],wind:r},e=>{let t=e.g(-4,12,0,{st:`deck`});e.start(t,-2),e.r(t,1,8,4);let n=e.g(8,60,3,{y1:18.6}),r=e.g(4,56,9.4,{y1:25});e.l(10,t,n);let i=t=>e.l(t,n,r);i(18),i(33),i(48),e.j(n,14),e.j(n,27),e.j(n,42),e.j(n,58),e.j(r,6),e.j(r,25),e.j(r,40),e.j(r,54),e.r(n,16,25,5),e.r(n,34,40,4),e.r(r,12,22,5),e.r(r,42,52,5),e.roll(`spool`,55,29,-1,4.4,{mode:`keep`,lad:.35,p:2}),e.roll(`pipe`,59.6,22.6,-1,5.4,{mode:`keep`}),e.e(`gull`,0,20,{r:6}),e.L.e.at(-1)[2]=20,e.e(`gull`,0,45,{r:6}),e.L.e.at(-1)[2]=28,e.e(`buggy`,r,32),e.c(n,20),e.c(r,47),e.p(`hat`,30,4),e.g(28.6,32,4,{st:`deck`}),e.x(31,4),e.g(21,24,1),e.x(22,1),e.r(1,21,23,2);let a=e.g(-4,1,12.6,{st:`spar`});e.x(-3,a);let o=e.g(58,66,28);e.awn(56.6,58.8,26.2,20),e.r(o,60,65,4),e.p(`life`,65,o);let s=e.g(40,55,30.8,{st:`spar`});e.r(s,42,52,5),e.e(`spitter`,s,41),e.goal(s,43.6)}),e(`3-4`,`Cable Winch`,`belt`,{st:`deck`,time:150,w:[-150,6],h:[-7,36],wind:{v:2,T:8,on:3}},e=>{let t=e.g(-8,6,0);e.start(t,4),e.r(t,-6,0,4);let n=e.g(-27,-11,.6,{v:3.2}),r=e.g(-46,-30,1.8,{v:-3.4});e.r(n,-25,-13,6),e.r(r,-44,-32,6),e.roll(`spool`,-26,6,1,2.8,{mode:`keep`,ya:-2,yb:7}),e.jet(-36,1.8,[0,1],3,1,1.5),e.jet(-41,1.8,[0,1],3,1,1.5,1.2),e.x(-28.5,-2.6),e.g(-29.6,-27.4,-2.6);let i=e.g(-60,-49,1);e.c(i,-51,-1),e.e(`plate`,i,-55),e.p(`hat`,-59,i);let a=e.g(-60,-46,5.4);e.l(-58,i,a);let o=e.g(-44,-28,7,{v:-3}),s=e.g(-26,-14,8);e.r(o,-42,-30,6),e.e(`trolley`,0,-36,{r:5}),e.L.e.at(-1)[2]=9.8,e.e(`spitter`,s,-15),e.r(s,-25,-18,4),e.x(-15,s);let c=e.g(-30,-20,12.4);e.l(-22,s,c);let l=e.g(-50,-33,13.4,{v:-2.6});e.r(l,-48,-35,6),e.fall(`bucket`,-38,21,2,{ya:10,yb:18}),e.fall(`bucket`,-44,21,2,{ya:10,yb:18,p:1});let u=e.g(-62,-53,13.6);e.c(u,-56,-1),e.r(u,-61,-57,3),e.say(-60,13.6,`chase`);let d=[[-73,-64.6,14.6],[-80.6,-75.6,16.6],[-95,-83,14],[-103.6,-98,15.8],[-111,-106.4,18],[-124,-113.8,15.4],[-132,-127,17.2],[-150,-135,15.6]].map(([t,n,r],i)=>e.g(t,n,r,i===2?{v:-2.6}:i===5?{v:2}:{}));for(let t of d)e.r(t,t[0]+1,t[2]-1,4);e.s(-70,-69,14.6,15.5),e.drop(-126.8,-124.4,16.4),e.awn(-93,-90.4,15.2,22);let f=e.g(-97,-88,20);e.x(-89,f),e.r(f,-96,-91,3),e.chase({ax:`x`,dir:-1,at:-64,s:-51,e:-139,v:5.9,lag:13,gate:1}),e.goal(d[7],-147)}),e(`3-5`,`The Twins`,`boss`,{st:`deck`,time:170,w:[-4,58],h:[-6,34]},e=>{let t=e.g(-4,10,0);e.start(t,-2),e.r(t,2,8,4),e.hook(15.4,8,6.6,.55,4);let n=e.g(20.6,32,1.4);e.r(n,22,30,5),e.e(`plate`,n,28);let r=e.g(35,46,3.6);e.e(`spitter`,r,45),e.r(r,36,43,4),e.x(33.4,-2),e.g(32.4,34.6,-2);let i=e.g(30,44,8);e.l(43,r,i),e.r(i,31,41,5),e.e(`gull`,0,34,{r:4}),e.L.e.at(-1)[2]=14,e.lift(26,8,0,5.6,6);let a=e.g(12,24.4,13.4);e.c(a,20,-1),e.p(`hat`,13,a),e.x(8,12),e.g(6.6,9.4,12);let o=e.g(16,40,17.8);e.l(17,a,o),e.boss(`twins`,17,39,17.8),e.g(19,21.6,20.8,{st:`spar`}),e.g(34.4,37,20.8,{st:`spar`}),e.x(36,24),e.g(35,37,24,{st:`spar`})})],s=[e(`4-1`,`Blue Hour`,`climb`,{st:`stone`,time:150,w:[-24,24],h:[-4,66]},e=>{let t=e.g(-24,24,0);e.start(t,-21),e.r(t,-16,-4,6),e.e(`jackjaw`,t,2),e.e(`buggy`,t,12),e.s(-10,-9,0,1);let n=e.g(-20,16,4.4);e.l(19,t,2.4),e.L.l.pop(),e.g(18,22,2.4),e.r(n,-14,12,9),e.e(`welder`,n,-2),e.wire(n,-12,-9,1.3,1.7),e.x(-23,4.4),e.g(-24,-22.4,4.4),e.beat(-24,-20.6,7.4,0),e.say(-17,4.4,`beatg`);let r=e.g(-18,18,10);e.c(r,-16),e.r(r,-12,14,9),e.roll(`pipe`,17,14.6,-1,3.2,{mode:`keep`,ya:8,yb:15}),e.beat(20,23.6,12.6,0),e.beat(20,23.6,15.4,2);let i=e.g(-14,17.6,17.4);e.c(i,15,-1),e.e(`livewire`,i,0),e.L.e.at(-1)[0]=`wire`,e.e(`spitter`,i,-13),e.r(i,-8,12,7),e.p(`hat`,-4,i),e.x(23,17.4),e.g(21.6,24,17.4),e.beat(-19,-15.6,20,0),e.beat(-23,-20,22.8,2),e.beat(-19,-15.6,25.6,0);let a=e.g(-14,12,27.4);e.c(a,-12),e.e(`jackjaw`,a,0),e.r(a,-8,10,7),e.ball(0,38,9.4,.7,3.2,.9),e.beat(13.6,17,30,1),e.beat(14.8,18.2,32.6,3);let o=e.g(-10,12,34.4,{st:`stone`});e.r(o,-6,9,6),e.e(`gull`,0,0,{r:7}),e.L.e.at(-1)[2]=39.4,e.x(-14,33.6),e.g(-15.4,-12.6,33.6),e.c(o,9,-1),e.l(-9,o,39);let s=e.g(-12,8,39);e.e(`welder`,s,0),e.r(s,-5,6,5),e.beat(9.6,13,41.6,0),e.beat(4,7.6,44.2,3.2),e.beat(-3,.6,46.6,2.4);let c=e.g(-10,-4.6,48.4);e.c(c,-7);let l=e.g(-6,8,52.6);e.l(-5.4,c,l),e.e(`buggy`,l,3),e.r(l,-2,6,4),e.beat(9.4,12.6,55,0);let u=e.g(-6,7.6,57.4);e.goal(u,-4)}),e(`4-2`,`Lit Windows`,`rivet`,{st:`stone`,time:180,w:[-24,24],h:[-5,40]},e=>{let t=[-20,-10,0,10,20],n=[0,5.2,10.4,15.6,20.8],r={};t.forEach((t,i)=>n.forEach((n,a)=>{i===2&&a===2||i===0&&a===3||i===4&&a===1||(r[i+``+a]=e.g(t-3.4,t+3.4,n+(i%2?1.2:0)))})),e.start(r[20],0),e.r(r[20],-2.6,2.6,4);let i=(n,i,a)=>e.l(t[n]+a,r[n+``+i],r[n+``+(i+1)]);i(1,0,2.4),i(1,1,-2.4),i(3,0,-2.4),i(3,1,2.4),i(0,1,0),i(4,2,0),i(1,3,2),i(3,2,-2),i(0,0,-2.6),i(4,3,2.4),i(2,3,-2);for(let[t,n]of[[`00`,-22.6],[`40`,22.6],[`11`,-12],[`31`,12],[`02`,-22],[`42`,22],[`23`,0],[`13`,-12.4],[`33`,12.4],[`04`,-20],[`24`,1.6],[`44`,20]])e.j(r[t],n);for(let t of[`12`,`32`,`21`,`14`,`34`])e.r(r[t],r[t][0]+1,r[t][2]-1,4);e.e(`wire`,r[10],-10),e.e(`wire`,r[32],10),e.e(`welder`,r[21],0),e.e(`welder`,r[12],-9),e.e(`jackjaw`,r[23],1.6),e.e(`spitter`,r[34],12),e.e(`gull`,0,0,{r:9}),e.L.e.at(-1)[2]=28,e.wire(r[42],18,20.5,1.4,1.6),e.wire(r[`02`],-20.5,-18,1.4,1.6,1.5),e.roll(`spool`,0,30,1,5,{mode:`home`}),e.beat(-1.8,1.8,12.8,0),e.beat(-21.8,-18.2,18.4,1),e.c(r[21],-2),e.c(r[23],-2),e.c(r[14],-11),e.p(`hat`,2.4,r[21]),e.p(`whistle`,22,r[43]),e.x(-23,13),e.g(-24,-22,13),e.x(23,8),e.g(22,24,8);let a=e.g(-8,8,25.4);e.l(6.6,22,a),e.L.l.pop(),e.x(0,28.4),e.g(-1.4,1.4,28.4),e.l(-7.4,r[14],a),e.r(a,-5,5,5),e.goal(a,5.6)}),e(`4-3`,`Organ Loft`,`belt`,{st:`beam`,time:160,w:[-2,58],h:[-4,46]},e=>{let t=e.g(-2,8,0,{st:`stone`});e.start(t,0),e.r(t,2,7,3);let n=(t,n,r=3.4,i=1,a=1.4,o=.6)=>n.forEach((n,s)=>e.jet(n,t[1],[0,1],r,i,a,s*o)),r=e.g(10.6,36,.8,{v:3});n(r,[16,21,26,31]),e.r(r,12,34,9);let i=e.g(39,50,1.4,{st:`stone`});e.c(i,40),e.e(`welder`,i,45),e.r(i,42,48,3),e.beat(52,56,3.8,0),e.beat(52,56,6.6,2),e.x(57,1.4),e.g(56,58,1.4);let a=e.g(30,50,8.6,{v:-3.4}),o=e.g(8,27,9.4,{v:3.4});e.r(a,32,48,7),e.r(o,10,25,7),n(o,[13,17,21],3.4,1.1,1.3,.8),e.roll(`drum`,31,13.4,1,2.6,{mode:`keep`,ya:5,yb:14});let s=e.g(-2,5.6,10,{st:`stone`});e.c(s,4,-1),e.p(`hat`,-1,s),e.l(.6,s,14.6);let c=e.g(-2,16,14.6);e.e(`jackjaw`,c,8),e.r(c,3,14,5),e.x(14,17.4),e.g(12.6,15.4,17.4),e.beat(17.6,21.6,16.4,0,4,2.6),e.beat(23.4,27.4,18,2,4,2.6);let l=e.g(29,44,19.4,{v:-2.4});n(l,[33,37,41],3.2,.9,1.5,.8),e.r(l,30,43,6);let u=e.g(46.4,58,20,{st:`stone`});e.c(u,48),e.e(`wire`,u,53),e.r(u,50,56,4),e.l(57,u,24.4);let d=e.g(38,58,24.4);e.e(`spitter`,d,39),e.r(d,42,55,6),e.jet(48,26,[-1,0],5,1.1,1.6);let f=e.g(17,35.6,25.4,{v:3.6});e.fall(`bucket`,20,33,1.8,{ya:22,yb:30}),e.fall(`bucket`,26,33,1.8,{ya:22,yb:30,p:.6}),e.fall(`bucket`,32,33,1.8,{ya:22,yb:30,p:1.2}),e.r(f,19,34,7);let p=e.g(2,14.4,26,{st:`stone`});e.c(p,12,-1),e.e(`welder`,p,7),e.x(-1,28),e.g(-2,.4,28),e.l(3,p,30.4);let m=e.g(1.6,12,30.4);e.beat(13.6,17.6,32,0),e.beat(19.4,23.4,33.6,1.2),e.beat(25.2,29.2,35.2,2.4),e.r(m,5,11,3);let h=e.g(31,52,36.6,{v:-2});n(h,[36,40,44],3,1,1.4,.8),e.r(h,33,50,7);let g=e.g(54,58,37,{st:`stone`});e.goal(g,56.6)}),e(`4-4`,`Express Car`,`hoist`,{st:`stone`,time:150,w:[-15,15],h:[-4,122]},e=>{let t=e.g(-15,15,0);e.start(t,0),e.r(t,-8,8,7),e.e(`jackjaw`,t,9),e.loop(-13,.2,26,4,3.4),e.loop(11,26,.2,4,3.4);let n=e.g(-7,8,9);e.e(`welder`,n,0),e.r(n,-5,6,4),e.x(7,13),e.g(4.6,8.4,13);let r=e.g(-8,15,24);e.c(r,-4),e.r(r,0,9,4),e.e(`wire`,r,6),e.p(`hat`,14,r),e.lift(8,24,0,9,4),e.lift(3,33,0,9,4,{p:2}),e.wire(e.g(-14,-4,33),-10,-7,1.2,1.6),e.x(-13,33),e.r(33,-13,-5,4),e.lift(-3,42,0,8,4);let i=e.g(-15,15,51);e.c(i,0),e.say(-2,51,`chaseUp`),e.p(`hat`,13,i),e.r(i,-10,10,7);let a=53.7;[[-5,0,0],[3,7,1],[8.6,13,0],[3,7,1],[-4,.6,0],[-10,-6,1],[-14,-9,0],[-7,-3,1],[0,5,0],[7.4,11.4,1],[11,15,0],[4.6,8.6,0],[-1.6,2,1],[-8,-4,0],[-14,-10,1],[-13.6,-8.4,0],[-5.6,-1.6,0],[1,5,1],[8,13,0],[2,6,0],[-4.6,-.6,1],[-11,-7,0]].forEach(([t,n,r],i)=>{if(r)e.beat(t,n,a,i%4,4,2.8);else{let r=e.g(t,n,a);e.r(r,t+.8,n-.8,2)}a+=2.6}),e.x(14,80.4),e.g(12.6,15,80.4),e.chase({ax:`y`,dir:1,at:53,s:42,e:a-1.4,v:2.7,lag:10,gate:1});let o=e.g(-15,15,a);e.r(o,-8,8,6),e.goal(o,12),e.f(-13,o)}),e(`4-5`,`The Organ`,`boss`,{st:`stone`,time:170,w:[-26,26],h:[-4,46]},e=>{let t=e.g(-26,26,0);e.start(t,-23),e.r(t,-18,16,10),e.e(`jackjaw`,t,-6),e.e(`wire`,t,8),e.jet(-12,0,[0,1],3.4,1,1.4),e.jet(14,0,[0,1],3.4,1,1.4,1),e.beat(20,24,2.8,0),e.beat(15,18.6,5.4,2);let n=e.g(-20,13,7.4);e.e(`welder`,n,4),e.e(`spitter`,n,-18),e.r(n,-14,10,7),e.x(-25,8.4),e.g(-26,-23,8.4),e.beat(-24.4,-21,11,0);let r=e.g(-19,8,13);e.c(r,-14),e.p(`hat`,-17,r),e.r(r,-10,5,5),e.x(14,14),e.g(12,16,14);let i=e.g(-12,12,17.6);e.l(7,r,i),e.boss(`organ`,-11.6,11.6,17.6),e.x(0,24),e.g(-1.2,1.2,24),e.awn(-23,-20.6,14.4,22),e.g(-20,-14,20),e.g(-11,-9,22),e.g(-6,-4,23.2)})],c=[e(`5-1`,`Above the Weather`,`climb`,{st:`beam`,time:170,w:[-6,62],h:[-6,60]},e=>{let t=e.g(-6,20,0,{st:`slab`});e.start(t,-4),e.r(t,0,16,8),e.say(2,0,`bolt`),e.bolt([4,13,8,17],0,4.2,2.6),e.e(`slopper`,t,18);let n=e.g(2,24,4.4,{y1:6});e.l(18.6,t,n),e.r(n,4,16,6),e.e(`jackjaw`,n,10),e.roll(`spool`,23,11,-1,3.6,{mode:`alt`,ya:3,yb:12,lad:.4});let r=e.g(-6,14,9.6);e.l(3,n,r),e.c(r,0),e.r(r,2,13,5),e.e(`plate`,r,9),e.x(-5,6),e.g(-6,-3.4,6),e.beat(16,19.6,11,0),e.beat(21.6,25.2,12.6,3),e.hook(31,21,7.4,.6,4);let i=e.g(37,62,14.4,{st:`slab`});e.c(i,39),e.bolt([42,52,47,57],14.4,18.8,2.4),e.e(`slopper`,i,60),e.e(`kettle`,i,50),e.r(i,41,58,8),e.p(`hat`,61,i);let a=e.g(40,60,18.8,{y1:20.4});e.l(59,i,a),e.wire(a,46,49,1.3,1.6),e.r(a,43,56,6),e.roll(`pipe`,41,25,1,3,{mode:`alt`,ya:16,yb:26});let o=e.g(44,62,24.4);e.l(45,a,o),e.e(`spitter`,o,61),e.e(`tamper`,o,53),e.r(o,48,58,5),e.x(39,24.4),e.g(37.4,40.6,24.4),e.pair(39,35.6,27.2,1.4,{w:2}),e.L.m.pop();let s=e.g(40,58,28.8);e.l(56.6,o,s),e.c(s,54,-1),e.bolt([44,50,47],28.8,33.2,2.2),e.r(s,42,52,5),e.hook(33,36.6,7.2,.6,4,1),e.hook(24.6,37.4,7.2,.6,4,2.4);let c=e.g(2,18.4,31);e.c(c,16,-1),e.e(`welder`,c,9),e.r(c,4,14,5),e.x(0,27.4),e.g(-1.4,1.6,27.4);let l=e.g(4,24,35.4,{y1:37});e.l(5,c,l),e.roll(`spool`,23,41.6,-1,3.2,{mode:`keep`,ya:32,yb:42}),e.r(l,8,21,6),e.e(`gull`,0,14,{r:6}),e.L.e.at(-1)[2]=41;let u=e.g(18,40,41.2);e.l(22,l,u),e.bolt([24,34,29,37],41.2,46,2.2),e.e(`jackjaw`,u,32),e.r(u,25,38,6);let d=e.g(12,36,45.8);e.l(35,u,d),e.r(d,17,32,5),e.goal(d,14)}),e(`5-2`,`Counterweight`,`hoist`,{st:`beam`,time:180,w:[-20,24],h:[-8,76],wind:{v:2.4,T:8,on:3,alt:1}},e=>{let t=e.g(-20,-6,0,{st:`slab`});e.start(t,-18),e.r(t,-15,-7,5),e.e(`kettle`,t,-10),e.pair(-4.6,0,1.2,1.4),e.pair(5,9.4,4.4,1.4);let n=e.g(12.6,24,8.6);e.r(n,14,22,5),e.e(`plate`,n,19),e.x(3,-2),e.g(1.8,4.4,-2),e.loop(9.4,9,22,3,2.6),e.fall(`bolt`,16,16,2,{ya:7,yb:14});let r=e.g(-10,7.6,20);e.c(r,5,-1),e.r(r,-6,3,5),e.e(`slopper`,r,-9),e.p(`hat`,23,n),e.hook(-15,30,7.6,.6,4);let i=e.g(-20,-17.6,25.6);e.x(-19,i),e.lift(-13,24.4,0,6,4);let a=e.g(-10,6,31,{st:`slab`});e.c(a,-8),e.r(a,-5,4,5),e.e(`jackjaw`,a,0),e.e(`trolley`,0,11,{r:3.6}),e.L.e.at(-1)[2]=31,e.pair(21,16.6,33.6,1.5);let o=e.g(3,14.4,37.8);e.r(o,5,13,4),e.e(`spitter`,o,4),e.ball(8.6,49,9.2,.75,3.4,.9),e.beat(-1.4,1.8,40.4,0),e.beat(-6.6,-3.2,42.6,3);let s=e.g(-20,-8.6,44.6);e.c(s,-11,-1),e.r(s,-18,-12,4),e.e(`wire`,s,-16),e.pair(-18,-13.4,46.8,1.5),e.pair(-8.6,-4,50.4,1.3);let c=e.g(-1,14,54.4,{st:`slab`});e.c(c,1),e.r(c,4,12,4),e.e(`slopper`,c,13),e.bolt([3,9,6,12],54.4,59,2.4),e.x(-14,53.8),e.g(-15.6,-12,53.8),e.loop(15.6,55,69,3,3),e.loop(20,69,55,3,3);let l=e.g(-2,13.4,64);e.r(l,0,11,5),e.e(`plate`,l,5),e.lift(-5.6,64,0,5.4,4);let u=e.g(-20,-8,70);e.goal(u,-18),e.r(u,-16,-10,3)}),e(`5-3`,`Last Course`,`rivet`,{st:`beam`,time:200,w:[-30,30],h:[-8,40]},e=>{let t=e.g(-6,6,0,{st:`slab`});e.start(t,0),e.r(t,-4,4,4),e.c(t,0);let n=t=>{let n=[[9,24,1.4],[13,30,6],[9,25,10.6],[14,30,15.2],[9,24,19.8]].map(([n,r,i])=>e.g(...t>0?[n,r]:[-r,-n],i)),r=(r,i)=>e.l(t*r,n[i],n[i+1]);r(22.6,0),r(15,1),r(23.6,2),r(15.4,3);for(let[r,i]of[[10,0],[29,1],[10.2,2],[29,3],[10.4,4]])e.j(n[i],t*r);return n.forEach((n,r)=>e.r(n,t*(r%2?18:13),t*(r%2?26:20),4)),n},r=n(1),i=n(-1);e.e(`welder`,r[0],17),e.e(`wire`,i[0],-17),e.e(`slopper`,r[1],25),e.e(`slopper`,i[1],-25),e.e(`jackjaw`,r[2],18),e.e(`plate`,i[2],-18),e.e(`spitter`,r[3],27),e.e(`spitter`,i[3],-27),e.bolt([12,-12,20,-20,16,-16],19.8,24.6,2.2),e.roll(`spool`,13.6,26,1,4,{mode:`alt`,lad:.5}),e.roll(`spool`,-13.6,26,-1,4,{mode:`alt`,lad:.5,p:2}),e.c(r[2],24,-1),e.c(i[2],-24),e.p(`hat`,19,r[1]),e.p(`whistle`,-19,i[3]),e.hook(0,17,7,.7,4),e.beat(-6.6,-3.4,13.8,0),e.beat(3.4,6.6,13.8,2),e.x(28.6,11.4),e.g(27.4,30,11.4),e.x(-28.6,11.4),e.g(-30,-27.4,11.4),e.awn(-23.6,-21,21,22),e.awn(21,23.6,21,22);let a=e.g(-19,-9,25.4),o=e.g(9,19,25.4);e.r(a,-17,-11,3),e.r(o,11,17,3),e.drop(5,8,26.6),e.drop(-8,-5,26.6);let s=e.g(-3.6,3.6,28);e.x(-1.4,31.4),e.g(-2.4,-.4,31.4),e.goal(s,1.4)}),e(`5-4`,`The Long Collapse`,`hoist`,{st:`beam`,time:170,w:[-4,236],h:[-8,60]},e=>{let t=e.g(-4,16,0,{st:`slab`});e.start(t,-2),e.r(t,2,12,5),e.e(`plate`,t,10);let n=e.g(4,24,4.6);e.l(6,t,n),e.r(n,9,21,5),e.e(`slopper`,n,22),e.loop(25.4,4.8,18,3,2.4);let r=e.g(29,46,16,{st:`slab`});e.c(r,31),e.p(`hat`,33,r),e.r(r,35,44,5),e.bolt([36,42,39],16,20,2.6,{}),e.x(24,19.4),e.g(21,24.6,19.4),e.say(42,16,`chase`);let i=[[48.8,60,16],[63,70,17.4],[72.6,78,19.6],[80.6,92,17,3],[95,100,18.6],[102.6,108,21],[111,123,18.6],[126,131,20.6],[133.6,139,23],[142,154,20.4,2.4],[157,162,22.6],[164.6,169,25],[172,184,22.4],[187,192,24.4],[195,206,22.6,3],[209,214,24.8],[217,236,23]].map(([t,n,r,i])=>e.g(t,n,r,i?{v:i}:{}));i.forEach(t=>e.r(t,t[0]+1,t[2]-1,4)),e.e(`buggy`,i[6],118),e.e(`tamper`,i[12],179),e.s(55,56,16,16.9),e.awn(149,151.6,21.6,25),e.x(147,27.2),e.g(145.4,149,27.2),e.wire(i[9],146,148,1.2,1.6),e.jet(88,17,[0,1],2.6,.9,1.5),e.jet(201,22.6,[0,1],2.6,.9,1.5),e.c(i[8],136),e.x(213,28),e.g(211.6,214.4,28.2),e.chase({ax:`x`,dir:1,at:50,s:38,e:226,v:6,lag:13,gate:0}),e.goal(i[16],233),e.f(104,24.4)}),e(`5-5`,`Hobnail`,`boss`,{st:`beam`,time:240,w:[-18,18],h:[-8,60]},e=>{let t=e.g(-18,18,0,{st:`slab`});e.start(t,-15),e.r(t,-10,10,7),e.e(`jackjaw`,t,2),e.bolt([-6,6,0],0,4.4,2.6);let n=e.g(-10,14,4.6);e.l(13,t,n),e.r(n,-6,9,5),e.e(`welder`,n,0),e.roll(`spool`,-9,13.4,1,3.2,{mode:`alt`,ya:2,yb:13,lad:.4});let r=e.g(-14,9,9.2);e.l(-9,n,r),e.r(r,-11,6,6),e.e(`plate`,r,2),e.beat(10.6,14,11.6,0),e.beat(14,17.4,14.2,3);let i=e.g(-9,12.6,16.4);e.c(i,10,-1),e.e(`slopper`,i,-8),e.r(i,-5,7,5),e.x(-16,9.2-3),e.g(-17.4,-14.6,6.2),e.pair(-12.4,-17,18,1.4);let a=e.g(-13.6,4,22);e.r(a,-7,2,4),e.e(`wire`,a,-3),e.x(16.6,19.8),e.g(15,18,19.8),e.g(12,14.4,18.4);let o=e.g(-4,10,27.2);e.l(3,a,o),e.c(o,0),e.p(`hat`,9,o),e.r(o,3,7,3);let s=31.6;e.g(-13,-6,s,{st:`shaky`}),e.g(-6,6,s),e.g(6,13,s,{st:`shaky`}),e.l(-2.6,o,s),e.boss(`hobnail`,-12.6,12.6,s),e.g(-5,-2.8,34.6),e.g(2.8,5,34.6),e.p(`hat`,4,34.6),e.x(0,38),e.g(-1,1,38)})],l=[e(`6-1`,`No Handrails`,`climb`,{st:`beam`,time:120,w:[-22,22],h:[-6,80]},e=>{let t=e.g(-6,6,0,{st:`slab`});e.start(t,0);let n=[[9,11.4,2],[14.6,17,4.6],[9.4,11.2,7.2],[3.6,5.6,9.6],[-2.2,-.2,11.4],[-8,-6,13.8],[-14,-11.8,16.2],[-20,-17.4,18.6],[-14.8,-12.8,21.2],[-8.6,-6.4,23.4],[-2.4,.6,25]].map(([t,n,r])=>e.g(t,n,r));n.forEach(t=>e.r(t,(t[0]+t[2])/2,(t[0]+t[2])/2,1)),e.c(n[10],-1),e.e(`gull`,0,8,{r:5}),e.L.e.at(-1)[2]=14,e.e(`gull`,0,-8,{r:5}),e.L.e.at(-1)[2]=27,e.x(21,4.6),e.g(20,22,4.6),[[4.4,6.4,27.2],[9.8,11.6,29.6],[15,16.8,32],[11.2,12.6,34.6]].map(([t,n,r])=>e.g(t,n,r)).forEach(t=>e.r(t,(t[0]+t[2])/2,(t[0]+t[2])/2,1)),e.drop(6.4,8.4,36.8),e.drop(1.6,3.6,39),e.drop(-3.6,-1.4,41.2);let r=e.g(-10,-6.4,43);e.c(r,-8,-1),e.ball(-14,56,9.6,.6,3,.9),e.g(-15.4,-13.6,45.2),e.g(-20.6,-19,47.6),e.x(-21,50.6),e.g(-22,-20.2,50.6),e.g(-15.6,-14,50.2),e.g(-10.4,-9,52.6),e.beat(-6.2,-3.6,54.8,0,3,1.9),e.beat(-1,1.6,57,2.4,3,1.9),e.beat(4.2,6.8,59.2,1.6,3,1.9),e.x(10.4,62),e.g(9.6,11.2,62);let i=e.g(-2,3,62);e.goal(i,-.6),e.p(`life`,10.4,62)}),e(`6-2`,`Belt Race`,`belt`,{st:`beam`,time:90,w:[-4,190],h:[-6,34]},e=>{let t=e.g(-4,8,0,{st:`slab`});e.start(t,0);let n=[[10.6,24,.6,4.4],[29.6,40,1.6,-3.4],[43.6,56,3,4.4],[61,72,2,4],[77,86,4,-3.6],[89.6,102,5.6,4.4],[107.4,117,4.6,4],[122.4,134,6,-3.2],[137.6,150,8,4.6],[155.6,166,7,4],[171,190,8.6]],r=n.map(([t,n,r,i])=>e.g(t,n,r,i?{v:i}:{st:`slab`}));r.forEach(t=>e.r(t,t[0]+1,t[2]-1,5)),[[17,0],[36,1],[50,2],[66,3],[95,5],[113,6],[144,8],[161,9]].forEach(([t,r])=>e.jet(t,n[r][2],[0,1],2.8,1,1.3,r*.45)),e.c(r[2],45),e.c(r[5],91),e.c(r[8],139),e.e(`spitter`,r[4],85),e.e(`jackjaw`,r[7],131),e.x(26.8,-2.4),e.g(25.8,27.8,-2.4),e.x(104.6,9),e.g(103.6,105.8,9),e.x(168.6,11),e.g(167.4,169.6,10.6),e.chase({ax:`x`,dir:1,at:12,s:0,e:180,v:6.4,lag:14}),e.goal(r[10],187)}),e(`6-3`,`Nine Hooks`,`hoist`,{st:`spar`,time:130,w:[-4,120],h:[-8,48],wind:{v:2.6,T:6,on:2.6,alt:1}},e=>{let t=e.g(-4,6,0);e.start(t,0),e.hook(12.6,9,7.8,.65,4),e.hook(21.6,10,7.8,.65,4,2),e.hook(30.6,11.4,7.8,.65,4);let n=e.g(37,41,4.6);e.c(n,39),e.r(n,38,40,2),e.hook(47.6,14.4,8,.7,4,1),e.hook(57,16,8,.7,4,3),e.hook(66.4,17.4,8,.7,4,1),e.e(`gull`,0,57,{r:6}),e.L.e.at(-1)[2]=17;let r=e.g(73,77.6,10.6);e.c(r,75),e.p(`hat`,76.6,r),e.r(r,73.6,76,2),e.hook(84,21,8,.75,3),e.hook(93.6,23,8,.75,3,1.5),e.hook(103.2,25,8,.75,3),e.e(`trolley`,0,93,{r:6}),e.L.e.at(-1)[2]=19,e.x(34.6,0),e.g(33.6,35.6,0),e.x(62,5.6),e.g(61,63,5.6),e.x(98.4,24),e.g(97.4,99.4,24);for(let[t,n]of[[12.6,2],[30.6,4.4],[47.6,7.2],[66.4,10],[84,13.6],[103.2,17.6]])e.ra(t-3,n,t+3,n,5,-.6);let i=e.g(110,120,18.4);e.goal(i,117)}),e(`6-4`,`Blind Riveter`,`rivet`,{st:`stone`,time:160,w:[-26,26],h:[-6,40],dark:1},e=>{let t=e.g(-26,26,0);e.start(t,0),e.c(t,0),e.e(`wire`,t,14),e.e(`wire`,t,-14),e.j(t,-24),e.j(t,24);let n=e.g(-20,-4,4.6),r=e.g(4,20,4.6);e.l(-6,t,n),e.l(6,t,r),e.e(`welder`,n,-12),e.e(`hotpot`,r,12),e.j(n,-19),e.j(r,19);let i=e.g(-26,-13,9),a=e.g(13,26,9),o=e.g(-6,6,8.2);e.l(-18,n,i),e.l(18,r,a),e.j(o,0),e.e(`jackjaw`,i,-20),e.e(`kettle`,a,20),e.wire(i,-16,-14,1.2,1.4),e.x(-25,i),e.x(25,a),e.beat(-11,-7.6,11,0),e.beat(7.6,11,11,2);let s=e.g(-5,5,13.4);e.c(s,0),e.e(`spitter`,s,4),e.j(s,-4),e.g(-7.6,-6,15.2),e.g(6,7.6,15.2);let c=e.g(-22,-8,16.6),l=e.g(8,22,16.6);e.j(c,-21),e.j(l,21),e.e(`plate`,c,-15),e.e(`slopper`,l,17),e.p(`hat`,-9,c),e.roll(`spool`,0,23.6,1,3.4,{mode:`home`}),e.x(0,18),e.g(-1.4,1.4,18);for(let t of[n,r,i,a,s,c,l])e.r(t,t[0]+2,t[2]-2,4);let u=e.g(-9,9,21);e.l(-8.4,c,u),e.goal(u,7)}),e(`6-5`,`The Whole Nine Floors`,`climb`,{st:`beam`,time:200,w:[-24,24],h:[-6,70]},e=>{let t=e.g(-24,24,0,{st:`ground`});e.start(t,-21),e.r(t,-14,18,7),e.e(`hotpot`,t,-8),e.e(`hotpot`,t,6),e.awn(19,22,1.2,22),e.x(-23,3.2),e.g(-24,-21,3.2);let n=e.g(4,18,5.6);e.e(`tamper`,n,10),e.pair(0,-4.6,7,1.4);let r=e.g(-22,-7,10.8);e.c(r,-9,-1),e.e(`kettle`,r,-16),e.r(r,-20,-10,5),e.l(-21,r,15.8);let i=e.g(-24,0,15.8,{v:3});e.jet(-14,15.8,[0,1],3,1,1.4),e.jet(-8,15.8,[0,1],3,1,1.4,.7),e.r(i,-18,-2,6),e.hook(6.6,26,8,.65,4);let a=e.g(13,24,19.6,{st:`deck`});e.c(a,15),e.e(`plate`,a,19),e.p(`hat`,23,a),e.x(3,12),e.g(1.6,4.4,12),e.beat(9,12,22,0),e.beat(4,7.4,24.4,3),e.beat(-1.4,2,26.8,2);let o=e.g(-20,-4,28.6,{st:`stone`});e.c(o,-6,-1),e.e(`welder`,o,-12),e.e(`jackjaw`,o,-16),e.r(o,-18,-7,5);let s=e.g(-24,8,33,{st:`slab`});e.l(-19,o,s),e.bolt([-14,-4,-9,1],33,37.4,2),e.e(`slopper`,s,7),e.r(s,-15,4,6);let c=e.g(-4,22,37.6,{y1:39.4});e.l(6,s,c),e.c(c,8),e.roll(`spool`,21,44.6,-1,2.6,{mode:`keep`,ya:33,yb:45,lad:.5}),e.roll(`pipe`,20,44.6,-1,3.8,{mode:`keep`,ya:33,yb:45,p:1.7}),e.r(c,10,20,5),e.drop(17,20,42),e.drop(11.4,14.4,44.4),e.drop(5.6,8.6,46.6);let l=e.g(-16,2.6,48.4);e.c(l,0,-1),e.e(`wire`,l,-8),e.r(l,-13,-4,4),e.loop(-20,48,61,3,3),e.x(-23,54),e.g(-24,-21.6,54);let u=e.g(-16,14,59,{st:`slab`});e.ball(-2,70,9.8,.8,3.2,1),e.e(`spitter`,u,12),e.bolt([4,9],59,64,2),e.r(u,-10,8,6),e.goal(u,13)})],u=[...t,...n,...o,...s,...c,...l],d=1/120,f={run:7,accel:90,brake:70,airAccel:62,airBrake:34,jumpH:3.2,jumpT:.36,coyote:.09,buffer:.12,cut:.42,maxFall:21,halfW:.34,tall:1.68,duckTall:.95,stepUp:.36,ledgeHelp:.28,climbUp:4.8,climbDown:6.2,ladderReach:.5,ladderHop:14,stomp:13.5,stompHigh:18.5,respawn:.6,safe:1.3,glideFall:-3.2,lifeRivets:100,startLives:5};f.g=2*f.jumpH/(f.jumpT*f.jumpT),f.v0=2*f.jumpH/f.jumpT;var p={easy:{name:`Easy`,spd:.8,tell:1.35,gap:1.3,hats:1,lives:9,bossHp:-1,brutal:0},normal:{name:`Normal`,spd:1,tell:1,gap:1,hats:1,lives:5,bossHp:0,brutal:0},hard:{name:`Hard`,spd:1.15,tell:.8,gap:.88,hats:0,lives:4,bossHp:0,brutal:0},brutal:{name:`Brutal`,spd:1.15,tell:.75,gap:.88,hats:0,lives:3,bossHp:0,brutal:1}},m=[{name:`Day Shift`,spd:1,gap:1},{name:`Night Shift`,spd:1.12,gap:.92},{name:`Storm Shift`,spd:1.24,gap:.85}],h={rivet:10,stomp:100,hop:50,joint:200,secret:1e3,favour:1500,boss:5e3,bonus:100},g=(e,t,n)=>e<t?t:e>n?n:e,_={gobbler:{name:`The Gobbler`,hp:3,pats:[`swipe`,`slam`,`dump`]},thumper:{name:`Thumper`,hp:3,pats:[`triple`,`march`,`quake`]},twins:{name:`The Twins`,hp:3,pats:[`swing`,`scissor`,`crates`]},organ:{name:`The Organ`,hp:3,pats:[`chords`,`volley`,`bellows`]},hobnail:{name:`Hobnail`,hp:6,pats:[`ball`,`claw`,`spools`]}},v=(e,t,n,r,i)=>{let a=t-e.x,o=n-e.y,s=Math.hypot(a,o);return s<r*i||s<1e-6?(e.x=t,e.y=n,!0):(e.x+=a/s*r*i,e.y+=o/s*r*i,!1)},y=(e,t,n,r)=>{e.H.push({k:`fall`,it:t,x:n,y:r,vx:0,vy:0,r:se[t],life:0}),j(e,`spawn`,n,r,t)},b=(e,t,n,r=7,i=0)=>{for(let a of i?[i]:[-1,1])e.H.push({k:`wave`,it:`wave`,x:t+a*.8,y:n.y+.25,d:a,v:r*e.spd,r:.3,life:0,max:2.2,a:n.x0,b:n.x1});j(e,`slam`,t,n.y)},x=(e,t,n,r,i,a)=>{e.H.push({k:`roll`,it:t,x:n,y:r,vx:0,vy:0,r:se[t],d:i,v:a*e.spd,g:-1,lad:-1,mode:`keep`,pl:0,life:0,hop:0,skip:-1}),j(e,`spawn`,n,r,t)};function S(e,t,n,r){let i=(n.x0+n.x1)/2,a=n.y,o=t.parts[0],s=t.parts[1];for(let e of t.parts)e.hot=0;t.k===`gobbler`&&v(o,t.side>0?n.x1-2.5:n.x0+2.5,a+5.5,7,r),t.k===`thumper`&&v(o,o.x,a+5.4,6,r),t.k===`twins`&&(v(o,n.x0+3,a+5.5,7,r),v(s,n.x1-3,a+5.5,7,r)),t.k===`hobnail`&&(v(o,n.x1+2,a+7.5,8,r),v(s,i,a+8,9,r))}function C(e,t){let n=_[t.k].pats,r=Math.min(n.length,1+t.took);t.pat=t.n<1?n[0]:t.took>0&&t.justHit!==t.took?n[Math.min(n.length-1,t.took)]:n[(t.n*2+t.took)%r],t.justHit=t.took,t.n++,t.sub=0,t.t=0,t.cols=0,t.blew=0,t.st=`act`,j(e,`bossAct`,t.parts[0].x,t.parts[0].y,t.pat)}var w={L:1,R:2,U:4,D:8,J:16},T=(e,t)=>{let n=e*374761393+t*668265263|0;return(((n=(n^n>>>13)*0x4bf19f61|0)^n>>>16)>>>0)/4294967296},E=e=>T(e.seed,++e.rc),D=(e,t,n)=>e<t?t:e>n?n:e,O=(e,t)=>(e%t+t)%t;function k(e){if(e._p)return e._p;let t=(e.g||[]).map(e=>{let[t,n,r,i,a=`beam`,o=0]=e;return{x0:t,y0:n,x1:r,y1:i,st:a,v:o,k:(i-n)/(r-t||1),solid:-1}}),n=(e.s||[]).map(([e,t,n,r,i=`crate`])=>({x0:e,y0:t,x1:n,y1:r,st:i}));n.forEach((e,n)=>t.push({x0:e.x0,y0:e.y1,x1:e.x1,y1:e.y1,st:e.st,v:0,k:0,solid:n}));let r=[],i=[];for(let t of e.m||[])if(t.k===`loop`)for(let e=0;e<t.n;e++)r.push({...t,i:e,w:t.w||2});else t.k===`pair`?r.push({...t,side:0},{...t,side:1}):t.k===`awn`?i.push(t):r.push(t);let a=(e.l||[]).map(([e,t,n])=>({x:e,y0:t,y1:n})),o=[];for(let t of e.r||[]){let[e,n,r,i,a,s=0]=t;for(let t=0;t<a;t++){let c=a>1?t/(a-1):0;o.push([e+(r-e)*c,n+(i-n)*c+Math.sin(c*Math.PI)*s])}}let s={L:e,G:t,S:n,M:r,A:i,lad:a,R:o,haz:e.h||[],timed:(e.m||[]).some(e=>e.k!==`awn`&&e.k!==`drop`)||!!e.wind};return Object.defineProperty(e,"_p",{value:s,enumerable:!1}),s}var A=(e,t)=>e.k?e.y0+(D(t,e.x0,e.x1)-e.x0)*e.k:e.y0,ee={diff:`normal`,shift:0,seed:1,assist:{},empty:!1,lives:null,rivets:0};function te(e,t={}){t={...ee,...t};let n=k(e),r=p[t.diff],i=m[t.shift]||m[0],a={s:n,L:e,t:0,seed:t.seed,rc:0,diff:t.diff,shift:t.shift,spd:r.spd*i.spd,tell:r.tell,gap:r.gap*i.gap,brutal:r.brutal,assist:t.assist,empty:t.empty,p:{x:e.start[0],y:e.start[1],vx:0,vy:0,face:1,g:-1,pl:-1,coy:0,buf:0,lad:-1,lock:0,duck:0,held:0,cut:0,dead:0,inv:.5,hat:+!!t.assist.hat,glide:0,mag:0,air:0,drop:0,jumps:0,tuck:0},lives:t.lives??r.lives,rivets:t.rivets,score:0,bonus:e.time||90,whistle:0,freeze:0,got:new Uint8Array(n.R.length),sec:[0,0,0],fav:0,joints:new Uint8Array((e.j||[]).length),pw:new Uint8Array((e.p||[]).length),cp:-1,state:`play`,deaths:0,hits:0,P:[],H:[],E:[],gone:new Float32Array(n.G.length).fill(-1),dropT:new Float32Array(n.M.length),pair:new Float32Array(n.M.length),sp:new Float32Array(n.haz.length),chase:null,wind:0,boss:null,ev:[],quiet:!1,bolt:null,clearT:0};return n.M.forEach(e=>a.P.push({x0:0,x1:0,y:0,dx:0,dy:0,on:1,warn:0})),M(a,0),a.P.forEach(e=>{e.dx=e.dy=0}),(e.e||[]).forEach(([e,n,r,i={}],o)=>{t.empty&&e!==`trolley`||a.E.push(function(e,t,n,r,i,a){let o={k:t,x:n,y:r,hx:n,hy:r,vx:0,vy:0,d:i.d||(a%2?1:-1),st:0,t:(i.p||0)+a*.37,a:i.a??null,b:i.b??null,dead:0,open:1,g:-1,n:0,v:i.v||1,r:i.r||0,hot:0};if(o.a===null&&t!==`gull`&&t!==`trolley`){let t=e.s.G,i=-1,a=1;for(let e=0;e<t.length;e++){let o=t[e];if(n>=o.x0&&n<=o.x1){let t=Math.abs(A(o,n)-r);t<a&&(a=t,i=e)}}if(i>=0){let a=t[i];o.g=i,o.a=a.x0+.6,o.b=a.x1-.6;for(let t of e.s.S)t.y1>r+.3&&t.y0<r+1&&(t.x0>=n?o.b=Math.min(o.b,t.x0-.7):t.x1<=n&&(o.a=Math.max(o.a,t.x1+.7)))}}else o.a===null&&(o.a=n-(i.r||3),o.b=n+(i.r||3));return o}(a,e,n,r,i,o))}),t.empty||e.boss&&function(e,t){let n=e.L.boss,r=_[n.k],i=(n.x0+n.x1)/2,a={k:n.k,hp:Math.max(2,r.hp+t*(r.hp>3?2:1)),max:0,st:`wait`,t:0,pat:``,n:0,sub:0,tx:i,calm:0,took:0,weak:0,wx:i,wy:n.y+1.5,wind:0,parts:[],phase:0,cols:0,side:1,flash:0};a.max=a.hp;let o=(e,t,n,r,i)=>a.parts.push({n:e,x:t,y:n,hw:r,hh:i,hot:0,a:0,vx:0});n.k===`gobbler`&&o(`bucket`,n.x1-2,n.y+6,1.05,.8),n.k===`thumper`&&o(`hammer`,i,n.y+6,1,1),n.k===`twins`&&(o(`hookA`,n.x0+2,n.y+6,.7,.75),o(`hookB`,n.x1-2,n.y+6,.7,.75)),n.k===`organ`&&o(`chest`,i,n.y+.7,1.3,.7),n.k===`hobnail`&&(o(`ball`,n.x1+3,n.y+8,1.15,1.15),o(`claw`,i,n.y+9,1.1,.9)),e.boss=a}(a,r.bossHp),n.haz.forEach((e,t)=>{a.sp[t]=e.p||0}),a}var j=(e,t,n,r,i)=>{e.quiet||e.ev.push([t,n,r,i])};function M(e,t){let{M:n}=e.s,r=e.t;for(let i=0;i<n.length;i++){let a=n[i],o=e.P[i],s,c,l=a.w||2;o.warn=0;let u=o.x0,d=o.y,f=o.on;switch(a.k){case`lift`:{let e=.5-.5*Math.cos(2*Math.PI*(r+(a.p||0))/a.T);s=a.x+(a.dx||0)*e,c=a.y+(a.dy||0)*e;break}case`loop`:{let e=Math.abs(a.y1-a.y0),t=O(r*a.v+a.i*e/a.n+(a.p||0),e);s=a.x,c=a.y1>a.y0?a.y0+t:a.y0-t,o.on=+(t>.25&&t<e-.25);break}case`hook`:{let e=a.A*Math.sin(2*Math.PI*(r+(a.p||0))/a.T);s=a.x+a.R*Math.sin(e)-l/2,c=a.y-a.R*Math.cos(e),o.a=e;break}case`pair`:s=a.side?a.x2:a.x1,c=a.y+(a.side?e.pair[i-1]:-e.pair[i]);break;case`beat`:{let t=O(r+(a.p||0),a.T);s=a.x0,l=a.x1-a.x0,c=a.y,o.on=+(t<a.on),o.warn=o.on&&t>a.on-.5?1:0,o.u=t,o.on!==f&&j(e,o.on?`beatOn`:`beatOff`,s+l/2,c);break}case`drop`:{s=a.x0,l=a.x1-a.x0,c=a.y;let n=e.dropT[i];if(n>0){let r=n+t;e.dropT[i]=r,n<.5&&r>=.5&&j(e,`dropFall`,s+l/2,c),o.on=+(r<.5),o.warn=o.on,r>3.2&&(e.dropT[i]=0,o.on=1),o.u=r}else o.on=1,o.u=0;break}default:s=a.x0,c=a.y}o.x0=s,o.x1=s+l,o.y=c,a.k===`loop`&&Math.abs(c-d)>1?(o.dx=0,o.dy=0):(o.dx=s-u,o.dy=c-d)}for(let r=0;r<n.length;r+=1){let i=n[r];if(i.k!==`pair`||i.side)continue;let a=e.p.pl===r?1:e.p.pl===r+1?-1:0,o=(i.v||2.4)*t;a?e.pair[r]=D(e.pair[r]+a*o,-i.d,i.d):e.pair[r]-=D(e.pair[r],-o*.12,o*.12)}e.boss}function ne(e,t){let n=e.s.M[t];n&&n.k===`drop`&&e.dropT[t]===0&&(e.dropT[t]=d,j(e,`dropShake`,e.p.x,e.p.y))}function re(e,t){let n=-t.vy;t.vy=0,t.air=0,t.jumps=0,j(e,`land`,t.x,t.y,[n,t.pl>=0?e.s.M[t.pl]?.st||e.s.M[t.pl]?.k||`boss`:e.s.G[t.g].st])}function ie(e,t){for(let n=0;n<e.s.G.length;n++){let r=e.s.G[n];if(e.gone[n]<0&&t.x>r.x0-.3&&t.x<r.x1+.3&&Math.abs(A(r,t.x)-t.y)<.3){t.g=n,t.pl=-1,t.y=A(r,t.x);return}}for(let n=0;n<e.P.length;n++){let r=e.P[n];if(r.on&&t.x>r.x0-.3&&t.x<r.x1+.3&&Math.abs(r.y-t.y)<.5){t.pl=n,t.g=-1;return}}}function ae(e,t,n){let r=e.p;return r.inv>0||r.dead||e.state!==`play`||e.assist.shield&&t!==`fall`?!1:(e.hits++,r.hat&&t!==`fall`&&t!==`chase`?(r.hat=0,r.inv=f.safe,r.vy=11,r.vx=(r.x<n?-1:1)*5,r.g=r.pl=r.lad=-1,r.cut=1,j(e,`hatOff`,r.x,r.y)):(r.dead=1e-6,e.deaths++,r.g=r.pl=r.lad=-1,r.vx=t===`fall`?0:(r.x<n?-1:1)*4,r.vy=t===`fall`?0:10,j(e,`die`,r.x,r.y,t)),!0)}var oe=(e,t,n,r,i)=>e.x+f.halfW*.8>t-r&&e.x-f.halfW*.8<t+r&&e.y+.12<n+i&&e.y+(e.duck?f.duckTall:f.tall)-.1>n-i,se={spool:.5,pipe:.42,drum:.45,brick:.22,bolt:.2,rivet:.13,bucket:.42,slop:.3,crate:.55,coal:.26,hail:.18};function N(e,t,n,r){let{G:i}=e.s,a=t.y;t.vy=Math.max(t.vy-30*n,-14),t.y+=t.vy*n,t.x+=t.vx*n;let o=-1,s=-1e9;for(let n=0;n<i.length;n++){let r=i[n];if(e.gone[n]>=0||t.x<r.x0||t.x>r.x1)continue;let c=A(r,t.x);a-t.r>=c-.15&&t.y-t.r<=c&&c>s&&(s=c,o=n)}o>=0&&(t.y=s+t.r,r(i[o],o))}var ce={buggy:[.6,.95,1],hotpot:[.45,1.15,0],tamper:[.4,1.15,1],jackjaw:[.42,1.3,1],gull:[.5,.45,1],trolley:[.5,.85,1],spitter:[.5,1.2,1],slopper:[.65,1.2,1],plate:[.6,1.25,1],welder:[.5,1.2,1],wire:[.75,.35,1],kettle:[.45,.9,1]};function le(e,t,n){t.dead=1e-6,e.score+=h.stomp,j(e,`foeDown`,t.x,t.y,[t.k,n])}function ue(e,t,n,r,i,a,o=0,s=3){e.H.push({k:`shot`,it:t,x:n,y:r,vx:i,vy:a,gr:o,r:se[t],life:0,max:s})}var de=.5;function fe(e,t){if(e.state!==`play`)return;let n=d,r=e.p;e.t+=n;let i=e.L.wind;if(i){let t=O(e.t+(i.p||0),i.T),a=i.on;e.windTell=+(t>i.T-.9);let o=Math.floor((e.t+(i.p||0))/i.T),s=i.alt&&o%2?-1:1;e.wind=t<a?i.v*s*Math.min(1,t/.35,(a-t)/.35):0,t<n&&j(e,`gust`,r.x,r.y,s)}if(e.freeze>0&&(e.freeze-=n,e.freeze<=0&&j(e,`thaw`,r.x,r.y)),M(e,n),r.dead?(r.dead+=n,r.vy-=30*n,r.x+=r.vx*n,r.y+=r.vy*n,r.dead>f.respawn&&function(e){let t=e.p;if(e.assist.lives||e.lives--,e.lives<0){e.state=`over`,j(e,`over`,t.x,t.y);return}let n=e.cp>=0?e.L.c[e.cp]:e.L.start;Object.assign(t,{x:n[0],y:n[1]+.02,vx:0,vy:0,g:-1,pl:-1,lad:-1,dead:0,inv:f.safe,duck:0,buf:0,glide:0,drop:0,hat:+!!e.assist.hat,face:n[2]||1}),e.H=e.H.filter(e=>Math.abs(e.x-t.x)>9||Math.abs(e.y-t.y)>6);for(let n of e.E)!n.dead&&Math.abs(n.x-t.x)<3&&Math.abs(n.y-t.y)<2.5&&n.hx!==void 0&&(n.x=n.hx,n.y=n.hy,n.st=0,n.t=0);if(e.chase){let n=e.L.chase,r=n.ax===`x`?t.x:t.y,i=r-n.dir*11;n.dir*(e.chase.pos-i)>0&&(e.chase.pos=i),e.chase.wait=1.2,n.dir*(r-n.at)<0&&(e.chase=null),e.s.G.forEach((t,r)=>{let i=n.ax===`x`?n.dir>0?t.x1:t.x0:Math.max(t.y0,t.y1);(!e.chase||n.dir*(i-e.chase.pos)>0)&&(e.gone[r]=-1)})}e.boss&&(e.boss.calm=1.5),j(e,`respawn`,t.x,t.y)}(e)):(function(e,t,n){let r=e.p,{G:i,S:a,lad:o,A:s}=e.s,c=(t&w.R?1:0)-(t&w.L?1:0),l=t&w.U,u=t&w.D,d=t&w.J;r.buf=d&&!r.held?f.buffer:Math.max(0,r.buf-n);let p=!d&&r.held;if(r.held=+!!d,r.inv=Math.max(0,r.inv-n),r.lock=Math.max(0,r.lock-n),r.drop=Math.max(0,r.drop-n),r.glide=Math.max(0,r.glide-n),r.mag=Math.max(0,r.mag-n),r.tuck=Math.max(0,r.tuck-n),r.pl>=0){let t=e.P[r.pl];!t||!t.on?(r.pl=-1,r.coy=f.coyote):(r.x+=t.dx,r.y=t.y)}if(r.lad>=0){let t=o[r.lad];if(r.vx=0,r.x+=D(t.x-r.x,-5*n,5*n),r.duck=0,r.buf>0){r.buf=0,r.lad=-1,r.lock=.22,r.vy=c?f.ladderHop:9,r.vx=c*f.run,c&&(r.face=c),r.cut=0,r.coy=0,j(e,`jump`,r.x,r.y);return}let i=l?f.climbUp:u?-f.climbDown:0;r.y+=i*n,r.vy=i,r.y>=t.y1?(r.y=t.y1,r.lad=-1,r.vy=0,r.lock=.1,ie(e,r,!0)):r.y<=t.y0&&(r.y=t.y0,u&&(r.lad=-1,r.vy=0,ie(e,r,!0)));return}let m=r.g>=0||r.pl>=0;if(!r.lock&&l)for(let t=0;t<o.length;t++){let n=o[t];if(Math.abs(r.x-n.x)<f.ladderReach&&r.y>=n.y0-.4&&r.y<n.y1-.12){r.lad=t,r.g=r.pl=-1,r.vx=r.vy=0,r.y=Math.max(r.y,n.y0),j(e,`grab`,r.x,r.y);return}}if(!r.lock&&u&&m)for(let t=0;t<o.length;t++){let n=o[t];if(Math.abs(r.x-n.x)<f.ladderReach&&Math.abs(r.y-n.y1)<.25){r.lad=t,r.g=r.pl=-1,r.vx=r.vy=0,r.y=n.y1-.1,j(e,`grab`,r.x,r.y);return}}r.duck=m&&u?1:0,r.duck&&(c=0),c&&(r.face=c);let h=r.g>=0?i[r.g].v:0,g=e.wind*(m?.25:1),_=c*f.run*(e.assist.slowRun?.85:1)+g,v=(m?c?f.accel:f.brake:c?f.airAccel:f.airBrake)*n,y=!m&&c&&r.vx*c>Math.abs(_);if(r.vx+=D(_-r.vx,y?-5*n:-v,y?5*n:v),m?(r.coy=f.coyote,r.jumps=0):r.coy=Math.max(0,r.coy-n),r.buf>0&&(r.coy>0||e.assist.airJump&&r.jumps<1)){if(r.coy<=0&&r.jumps++,u&&r.g>=0&&i[r.g].solid<0&&i[r.g].st!==`ground`&&i[r.g].st!==`slab`)r.drop=.22,r.buf=0,r.g=-1,r.coy=0,r.y-=.05;else{let t=r.pl>=0?e.P[r.pl]:null;r.vy=f.v0+(t&&t.dy>0?Math.min(6,t.dy/n):0),h&&(r.vx+=h*.6),t&&(r.vx+=D(t.dx/n,-4,4)*.6),r.buf=0,r.coy=0,r.g=r.pl=-1,r.cut=0,j(e,`jump`,r.x,r.y)}}p&&r.vy>0&&!r.cut&&r.tuck<=0&&(r.vy*=f.cut,r.cut=1);let b=r.x;r.x+=(r.vx+(r.g>=0?h:0))*n;let x=r.duck?f.duckTall:f.tall;for(let e of a)r.x+f.halfW>e.x0&&r.x-f.halfW<e.x1&&r.y+f.stepUp<e.y1&&r.y+x>e.y0&&(b<=e.x0?(r.x=e.x0-f.halfW-1e-4,r.vx>0&&(r.vx=0)):b>=e.x1?(r.x=e.x1+f.halfW+1e-4,r.vx<0&&(r.vx=0)):r.x=b<(e.x0+e.x1)/2?e.x0-f.halfW-1e-4:e.x1+f.halfW+1e-4);let[S,C]=e.L.w;if(r.x<S+.4&&(r.x=S+.4,r.vx=Math.max(0,r.vx)),r.x>C-.4&&(r.x=C-.4,r.vx=Math.min(0,r.vx)),r.g>=0||r.pl>=0){let t=-1,n=-1e9;for(let a=0;a<i.length;a++){let o=i[a];if(e.gone[a]>=0||r.x<o.x0-.2||r.x>o.x1+.2)continue;let s=A(o,r.x);Math.abs(s-r.y)<=f.stepUp&&s>n&&(n=s,t=a)}let a=-1;for(let i=0;i<e.P.length;i++){let o=e.P[i];!o.on||r.x<o.x0-.2||r.x>o.x1+.2||Math.abs(o.y-r.y)<=f.stepUp&&o.y>n&&(n=o.y,a=i,t=-1)}if(t>=0?(r.g=t,r.pl=-1,r.y=n,r.vy=0):a>=0?(r.pl=a,r.g=-1,r.y=n,r.vy=0,ne(e,a)):(r.g=r.pl=-1,r.vy=0,r.vx+=h*.6),r.g>=0||r.pl>=0){r.air=0;return}}r.air+=n;let T=r.y;if(r.vy=Math.max(r.vy-f.g*n,-f.maxFall),r.glide>0&&d&&r.vy<f.glideFall&&(r.vy=f.glideFall),r.y+=r.vy*n,r.vy>0){for(let e of a)r.x+f.halfW>e.x0&&r.x-f.halfW<e.x1&&r.y+f.tall>e.y0&&T+f.tall<=e.y0+.05&&(r.y=e.y0-f.tall,r.vy=0);return}for(let t of s)if(r.x>t.x0-.3&&r.x<t.x1+.3&&T>=t.y-.1&&r.y<=t.y){r.y=t.y,r.vy=(t.v||23)+(d?1.5:0),r.cut=1,r.coy=0,r.tuck=.3,j(e,`bounce`,r.x,r.y);return}let E=-1,O=-1e9;for(let t=0;t<i.length;t++){let n=i[t];if(e.gone[t]>=0||r.x<n.x0-.24||r.x>n.x1+.24||r.drop>0&&n.solid<0&&n.st!==`ground`&&n.st!==`slab`)continue;let a=A(n,r.x);T>=a-f.ledgeHelp&&r.y<=a&&a>O&&(O=a,E=t)}let k=-1;for(let t=0;t<e.P.length;t++){let n=e.P[t];!n.on||r.x<n.x0-.24||r.x>n.x1+.24||T>=n.y-n.dy-f.ledgeHelp&&r.y<=n.y&&n.y>O&&(O=n.y,k=t)}k>=0?(r.pl=k,r.g=-1,r.y=O,ne(e,k),re(e,r)):E>=0&&(r.g=E,r.pl=-1,r.y=O,re(e,r))}(e,t,n),r.y<e.L.yr[0]&&ae(e,`fall`,r.x)),function(e,t){let n=e.p,r=e.s.haz,i=e.t,a=e.freeze>0;if(!e.empty&&!a)for(let a=0;a<r.length;a++){let o=r[a];if(o.k===`roll`||o.k===`fall`){if(o.ya!==void 0&&(n.y<o.ya||n.y>o.yb)||o.xa!==void 0&&(n.x<o.xa||n.x>o.xb))continue;let r=o.T*e.gap;e.sp[a]+=t;let i=o.k===`fall`?.75*e.tell:.7*e.tell;if(e.sp[a]>=r-i&&e.sp[a]-t<r-i&&(o.aim&&o.k===`fall`&&(e[`a`+a]=D(n.x+(e.brutal?n.vx*.55:0),o.x,o.x1)),j(e,`tell`,e[`a`+a]??o.x,o.y,o.it)),e.sp[a]>=r){e.sp[a]-=r;let t=o.aim?e[`a`+a]??o.x:o.x;e.H.push({k:o.k,it:o.it,x:t,y:o.y,vx:0,vy:0,r:se[o.it],d:o.d||1,v:(o.v||4.6)*e.spd,g:-1,lad:-1,mode:o.mode||`alt`,pl:o.lad||0,life:0,hop:0,skip:-1,src:a}),j(e,`spawn`,t,o.y,o.it)}}else if(o.k===`jet`){let r=O(i+(o.p||0),o.on+o.off);if(r<o.on&&r>.05){let[t,r]=o.d,i=o.R;oe(n,o.x+t*i/2,o.y+r*i/2,t?i/2:.3,r?i/2:.3)&&ae(e,`steam`,o.x)}r<t&&j(e,`jet`,o.x,o.y)}else if(o.k===`wire`){let r=O(i+(o.p||0),o.on+o.off);r<o.on&&r>.05&&n.lad<0&&oe(n,(o.x0+o.x1)/2,o.y+.15,(o.x1-o.x0)/2,.2)&&ae(e,`spark`,n.x-n.face),r<t&&j(e,`zap`,(o.x0+o.x1)/2,o.y)}else if(o.k===`ball`){let t=o.A*Math.sin(2*Math.PI*(i+(o.p||0))/o.T),r=o.x+o.R*Math.sin(t);oe(n,r,o.y-o.R*Math.cos(t),o.r*.8,o.r*.8)&&ae(e,`ball`,r)}else if(o.k===`bolt`){let r=o.T,a=O(i+(o.p||0),r),s=Math.floor((i+(o.p||0))/r),c=o.xs[O(s*(o.step||1),o.xs.length)],l=1.1*e.tell;e.bolt={x:c,u:a-(r-l-.3),tell:l,y0:o.y0,y1:o.y1};let u=a-(r-.3);u>=0&&u<t&&j(e,`strike`,c,o.y0),u>=0&&u<.22&&n.y>=o.y0-.5&&n.y<o.y1&&Math.abs(n.x-c)<1&&ae(e,`strike`,c)}}let{G:o}=e.s;for(let r=e.H.length-1;r>=0;r--){let i=e.H[r];if(a)continue;i.life+=t;let s=i.y;if(i.k===`roll`){if(i.lad>=0){let r=e.s.lad[i.lad];i.y-=5.2*e.spd*t,i.x+=D(r.x-i.x,-3*t,3*t),i.y-i.r<=r.y0&&(i.y=r.y0+i.r,i.lad=-1,i.vy=0,i.d=n.x>i.x?1:-1)}else if(i.g>=0){let r=o[i.g];r.k&&(i.d=r.k>0?-1:1);let a=i.v*(r.k?1.12:1)+r.v*i.d*.8;if(i.x+=i.d*Math.max(1.5,a)*t,i.x<r.x0-.1||i.x>r.x1+.1||e.gone[i.g]>=0)i.g=-1,i.vx=i.d*i.v*.45,i.vy=0;else if(i.y=A(r,i.x)+i.r,i.pl)for(let t=0;t<e.s.lad.length;t++){let r=e.s.lad[t];if(t!==i.skip&&Math.abs(r.y1-(i.y-i.r))<.3&&Math.abs(r.x-i.x)<.12){i.skip=t,(e.brutal?n.y<i.y-1.5&&n.y>r.y0-5:E(e)<i.pl&&n.y<i.y-1)&&(i.lad=t,i.g=-1,j(e,`clank`,i.x,i.y));break}}for(let t of e.s.S)i.x+i.r>t.x0&&i.x-i.r<t.x1&&i.y-i.r+.3<t.y1&&i.y+i.r>t.y0&&(i.d=i.x<(t.x0+t.x1)/2?-1:1,i.x+=i.d*.1,j(e,`clank`,i.x,i.y));let[s,c]=e.L.w;i.x<s+.5&&(i.d=1),i.x>c-.5&&(i.d=-1)}else N(e,i,t,(t,r)=>{i.g=r,j(e,`thud`,i.x,i.y,i.it),i.mode===`alt`?i.d=-i.d:i.mode===`home`&&(i.d=n.x>i.x?1:-1),i.life<.9&&i.mode===`alt`&&(i.d=-i.d),i.vy=0});i.life>.3&&!i.hop&&n.g<0&&n.lad<0&&!n.dead&&Math.abs(n.x-i.x)<.35&&n.y>i.y&&n.y<i.y+3.4&&n.vy<4&&(i.hop=1,e.score+=h.hop,j(e,`hop`,i.x,i.y+1.5))}else if(i.k===`fall`){i.vy=Math.max(i.vy-26*t,-15),i.y+=i.vy*t;let n=!1;for(let t=0;t<o.length;t++){let r=o[t];if(e.gone[t]<0&&i.x>r.x0&&i.x<r.x1){let e=A(r,i.x);s-i.r>=e-.05&&i.y-i.r<=e&&!(i.pass>0&&r.st===`plank`)&&(n=!0,i.y=e+.1)}}if(n){j(e,`smash`,i.x,i.y,i.it),e.H.splice(r,1);continue}}else if(i.k===`shot`){i.x+=i.vx*t,i.vy-=(i.gr||0)*t,i.y+=i.vy*t;let n=i.life>(i.max||3);if(i.gr&&i.vy<0)for(let t=0;t<o.length;t++){let r=o[t];e.gone[t]<0&&i.x>r.x0&&i.x<r.x1&&s>=A(r,i.x)&&i.y<A(r,i.x)&&(n=!0)}for(let t of e.s.S)i.x>t.x0&&i.x<t.x1&&i.y>t.y0&&i.y<t.y1&&(n=!0);if(n){j(e,`pop`,i.x,i.y,i.it),e.H.splice(r,1);continue}}else if(i.k===`wave`&&(i.x+=i.d*i.v*t,i.life>(i.max||1.6)||i.x<i.a||i.x>i.b)){e.H.splice(r,1);continue}if(i.y<e.L.yr[0]-2||i.life>26){e.H.splice(r,1);continue}let c=i.r*.78;if(!n.dead&&oe(n,i.x,i.y,c,c)&&(i.it===`bolt`||i.soft,ae(e,i.it,i.x)),i.k===`roll`)for(let t of e.E)!t.dead&&t.k!==`gull`&&Math.abs(t.x-i.x)<i.r+.4&&Math.abs(t.y+.5-i.y)<.8&&le(e,t,1)}}(e,n),function(e,t){let n=e.p,r=e.s.G;e.freeze>0&&(t=0);for(let i of e.E){if(i.dead){i.dead+=t;continue}let a=n.x-i.x,o=n.y-i.y,s=Math.abs(a);if(s>24||Math.abs(o)>16)continue;if(i.g>=0&&e.gone[i.g]>=0){le(e,i,1);continue}i.t+=t;let c=e.spd*i.v,l=.4*e.tell,u=Math.abs(o)<2.6,d=!1,p=i.g>=0?r[i.g].v:0,m=e=>{i.x+=(i.d*e+p*0)*t,i.x<i.a&&(i.x=i.a,i.d=1),i.x>i.b&&(i.x=i.b,i.d=-1)};switch(i.k){case`buggy`:e.brutal&&u&&s<7&&i.st===0&&(i.d=a>0?1:-1),m(2.3*c);break;case`hotpot`:{let t=O(i.t,3);i.hot=+(t>1.8),t>1.8-l&&t<1.8&&(i.hot=.5),e.brutal&&u&&s<8&&(i.d=a>0?1:-1),m(1.5*c),d=!0;break}case`tamper`:case`jackjaw`:{let n=i.k===`jackjaw`,o=i.g>=0?A(r[i.g],i.x):i.hy;if(i.st===0)i.y=o,i.t>(n?1.1:.8)/c&&(i.st=1,i.t=0,u&&(s<9||e.brutal)&&(i.d=a>0?1:-1));else if(i.st===1)i.open=1,i.t>l&&(i.st=2,i.t=0,i.vy=n?9.5:11,i.vx=i.d*(n?u?D(s,3,6.5)/.75:4.5:2.2)*Math.sqrt(c),j(e,`foeHop`,i.x,i.y,i.k));else{i.vy-=26*t,i.y+=i.vy*t,i.x=D(i.x+i.vx*t,i.a,i.b);let a=i.g>=0?A(r[i.g],i.x):i.hy;i.vy<0&&i.y<=a&&(i.y=a,i.st=0,i.t=0,i.x<=i.a&&(i.d=1),i.x>=i.b&&(i.d=-1),j(e,`foeLand`,i.x,i.y,i.k),n&&e.brutal&&e.H.push({k:`wave`,it:`wave`,x:i.x,y:i.y+.2,d:i.d,v:6,r:.22,life:0,max:.7,a:i.a,b:i.b}))}break}case`gull`:if(i.st===0)m(3*c),i.y=i.hy+Math.sin(i.t*2.4)*.3,i.t>1.4&&s<5&&o<-.5&&o>-7&&(i.st=1,i.t=0,i.d=a>0?1:-1,j(e,`gull`,i.x,i.y));else if(i.st===1){if(i.y+=.8*t,i.t>l+.1){i.st=2,i.t=0;let e=Math.hypot(a,o+.9)||1;i.vx=a/e*9*c,i.vy=(o+.9)/e*9*c}}else i.st===2?(i.x+=i.vx*t,i.y+=i.vy*t,i.vy+=11*t,i.t>1.15&&(i.st=i.n++%2==0&&e.brutal?1:3,i.t=0)):(i.y+=D(i.hy-i.y,-3.5*t,3.5*t),i.x+=D(D(i.x,i.a,i.b)-i.x,-4*t,4*t),Math.abs(i.y-i.hy)<.1&&(i.st=0,i.t=0));break;case`trolley`:{let t=(i.a+i.b)/2,n=(i.b-i.a)/2,r=2.6*c/Math.max(1,n);i.x=t+n*Math.sin(i.t*r),i.d=Math.cos(i.t*r)>0?1:-1,e.brutal&&(i.y=i.hy-Math.max(0,Math.sin(i.t*1.7))*1.2);break}case`spitter`:{i.d=u||e.brutal?a>0?1:-1:i.d;let t=2.3/c;i.st===0&&i.t>t-l&&s<15&&Math.abs(o)<3.5&&(i.st=1,j(e,`tellShot`,i.x,i.y+.8)),i.st===0&&i.t>t&&(i.t=t-l),i.st===1&&i.t>t&&(i.st=0,i.t=0,ue(e,`rivet`,i.x+i.d*.7,i.y+(e.brutal&&++i.n%2?.45:1.15),i.d*8.5*c,0,0,1.9),j(e,`shot`,i.x,i.y+.9));break}case`slopper`:{i.d=a>0?1:-1;let t=2.8/c;if(i.st===0&&i.t>t-l&&s<13&&o<7&&(i.st=1,j(e,`tellShot`,i.x,i.y+1)),i.st===0&&i.t>t&&(i.t=t-l),i.st===1&&i.t>t){i.st=0,i.t=0;let t=e.brutal?n.vx*.5:0,r=1.05;for(let n of e.brutal?[0,2]:[0])ue(e,`slop`,i.x,i.y+1.3,D((a+t+n*i.d)/r,-9,9),D((o-.8+11*r*r)/r,6,17),22,4);j(e,`lob`,i.x,i.y+1.2)}break}case`plate`:if(i.st===0)i.open=0,m(1.7*c),u&&s<6.5&&i.t>1.2&&(i.st=1,i.t=0,i.d=a>0?1:-1,j(e,`tellShot`,i.x,i.y+1));else if(i.st===1)i.open=0,i.t>l&&(i.st=2,i.t=0,j(e,`charge`,i.x,i.y));else if(i.st===2){i.open=0,i.x;let e=i.d;m(6.4*c),(i.t>.95||i.d!==e)&&(i.st=3,i.t=0,i.d=e)}else i.open=1,i.t>(e.brutal?.9:1.5)&&(i.st=0,i.t=0,i.d=-i.d);d=!i.open;break;case`welder`:{let t=O(i.t*c,3.4);i.open=+(t<1.5),i.hot=t>1.9?1:t>1.5?.5:0,d=!i.open,i.hot===1&&Math.abs(a)<1.9&&o>-.8&&o<1.5&&ae(e,`spark`,i.x),e.brutal&&i.open&&(i.d=a>0?1:-1,m(1.2));break}case`wire`:{let t=O(i.t,2.6);i.hot=t>1.3?1:t>1.3-l?.5:0,e.brutal&&u&&(i.d=a>0?1:-1),m((i.hot===1?3.4:1.4)*c),d=i.hot===1;break}case`kettle`:if(i.st===0)u&&s<8&&(i.d=a>0?1:-1),m((u&&s<8?2.7:1.2)*c),u&&s<1.9&&i.t>1&&(i.st=1,i.t=0,j(e,`kettle`,i.x,i.y));else if(i.st===1&&(e.brutal&&m(2),i.t>.85*e.tell)){i.st=2,i.t=0,j(e,`boom`,i.x,i.y+.5),Math.hypot(a,o+.4)<1.9&&ae(e,`boom`,i.x),le(e,i,1),e.score-=h.stomp;continue}}if(i.g>=0&&![`tamper`,`jackjaw`].includes(i.k)&&(i.y=A(r[i.g],i.x)),n.dead||t===0&&n.vy>=0)continue;let[g,_]=ce[i.k];Math.abs(n.x-i.x)<g+f.halfW*.85&&n.y<i.y+_&&n.y+(n.duck?f.duckTall:f.tall)>i.y+.05&&(n.vy<.5&&n.y>i.y+_*.45&&n.g<0&&n.pl<0&&n.lad<0?d?i.k===`plate`?(n.vy=14,n.cut=1,n.tuck=.2,j(e,`clank`,i.x,i.y+1)):ae(e,`hot`,i.x):(n.vy=n.held?f.stompHigh:f.stomp,n.cut=1,n.tuck=.2,n.jumps=0,i.k===`trolley`?(i.n++,j(e,`springHook`,i.x,i.y+.8),n.vy=20):le(e,i,0)):t>0&&ae(e,i.k,i.x))}}(e,n),e.boss&&(function(e,t){let n=e.boss,r=e.L.boss,i=e.p,a=(r.x0+r.x1)/2,o=r.y,s=e.spd,c=e.tell;if(!t)return;if(n.flash=Math.max(0,n.flash-t),n.hp<=0){n.t+=t,n.weak=0;for(let e of n.parts)e.hot=0,n.k!==`organ`&&(e.vx-=20*t,e.y=Math.max(o+e.hh*.6,e.y+e.vx*t));return}if(n.st===`wait`){i.x>r.x0&&i.x<r.x1&&i.y>o-.5&&i.y<o+12&&(n.st=`intro`,n.t=0,j(e,`bossIn`,a,o+4,n.k));return}if(n.calm>0){n.calm-=t;for(let e of n.parts)e.hot=0;n.st!==`intro`&&(n.st=`idle`,n.t=0,n.weak=0),S(e,n,r,t),e.wind=0;return}n.t+=t;let l=n.parts[0],u=n.parts[1];if(n.st===`intro`){S(e,n,r,t),n.t>1.4&&C(e,n);return}if(n.st===`idle`){S(e,n,r,t),n.t>.7&&C(e,n);return}if(n.st===`open`){n.weak=1;for(let e of n.parts)e.hot=0;let t=n.wx,r=n.wy;i.vy<.5&&!i.dead&&Math.abs(i.x-t)<1.25&&i.y<r+.45&&i.y>r-.75?(n.hp--,n.took++,n.weak=0,n.flash=.5,i.vy=17,i.cut=1,i.g=i.pl=i.lad=-1,i.tuck=.3,e.score+=500,j(e,`bossHit`,t,r,n.hp),n.st=`idle`,n.t=-.9,i.inv=Math.max(i.inv,.9),n.hp<=0?(e.score+=h.boss,n.t=0,e.H.length=0,j(e,`bossDown`,t,r,n.k)):n.k===`hobnail`&&(n.hp===Math.round(n.max*2/3)||n.hp===Math.round(n.max/3))&&(n.phase++,e.s.G.forEach((t,r)=>{t.st===`shaky`&&e.gone[r]<0&&(n.phase===1&&t.x0<a||n.phase===2&&t.x0>a)&&(e.gone[r]=e.t,j(e,`collapse`,(t.x0+t.x1)/2,t.y0,r))}))):n.t>(n.k===`hobnail`?2.6:3)*(e.brutal?.75:1)&&(n.st=`idle`,n.t=0,n.weak=0);return}n.weak=0;let d=(t,r)=>{n.st=`open`,n.t=0,n.wx=t,n.wy=r,j(e,`bossOpen`,t,r)};switch(n.pat){case`swipe`:{let i=n.side>0?r.x1-1.4:r.x0+1.4,a=n.side>0?r.x0+1.4:r.x1-1.4;n.sub===0?(l.hot=0,v(l,i,o+1,13,t)&&n.t>.9*c&&(n.sub=1,n.t=0,j(e,`swipe`,l.x,l.y))):n.sub===1?(l.hot=1,v(l,a,o+.85,9.2*s,t)&&(n.sub=2,n.t=0,n.side*=-1)):(l.hot=0,v(l,g(a,r.x0+4,r.x1-4),o+.8,8,t)&&d(l.x,l.y+.8));break}case`slam`:n.sub<100&&(n.sub===0?(l.hot=0,v(l,g(i.x,r.x0+1.3,r.x1-1.3),o+5.6,9*s,t),n.t>1.1&&(n.sub=1,n.t=0,j(e,`tell`,l.x,l.y,`slam`))):n.sub===1?n.t>.42*c&&(n.sub=2):n.sub===2?(l.hot=1,v(l,l.x,o+.8,21,t)&&(b(e,l.x,r),n.sub=3,n.t=0)):(l.hot=0,n.t>.35&&d(l.x,l.y+.8)));break;case`dump`:if(n.sub===0)v(l,r.x1-1.5,o+7,13,t)&&(n.sub=1,n.t=0,n.cols=0,j(e,`tell`,l.x,l.y,`dump`));else if(n.sub===1){v(l,r.x0+1.5,o+7,5.4*s,t);let i=Math.floor((r.x1-1.5-l.x)/1.55);i>n.cols&&(n.cols=i,i%4!=0&&y(e,`coal`,l.x,l.y-.6)),l.x<=r.x0+1.6&&(n.sub=2,n.t=0)}else l.hot=0,v(l,a,o+.8,10,t)&&d(l.x,l.y+.8);break;case`triple`:n.sub%3==0?(l.hot=0,v(l,g(i.x+(e.brutal?i.vx*.3:0),r.x0+1.2,r.x1-1.2),o+5.4,8.5*s,t),n.t>(n.sub?.75:1.1)&&(n.sub++,n.t=0,j(e,`tell`,l.x,l.y,`slam`))):n.sub%3==1?n.t>.4*c&&n.sub++:(l.hot=1,v(l,l.x,o+1,22,t)&&(b(e,l.x,r,6.5),l.hot=0,n.t=0,n.sub++,n.sub>=9&&d(l.x,l.y+1)));break;case`march`:{let i=n.side;if(n.sub===0)v(l,i>0?r.x0+1.4:r.x1-1.4,o+5,14,t)&&n.t>.8*c&&(n.sub=1,n.t=0,n.tx=l.x);else{n.sub-1;let a=.78/s,c=n.t/a;c<.55?(l.hot=0,v(l,n.tx,o+4.4,16,t)):c<1?(l.hot=1,v(l,n.tx,o+1,20,t)):(j(e,`slam`,l.x,o),n.t=0,n.sub++,n.tx+=i*2.7,(n.tx<r.x0+1||n.tx>r.x1-1)&&(l.hot=0,n.side*=-1,d(l.x,l.y+1)))}break}case`quake`:if(n.sub===0)l.hot=0,v(l,a,o+7.5,12,t)&&n.t>.7&&(n.sub=1,n.t=0);else if(n.sub<=3){if(n.t>.95/Math.min(1.15,s)){n.t=0;let t=Math.floor((r.x1-r.x0)/1.9),i=(n.n*3+n.sub*4)%(t-1);for(let n=0;n<t;n++)n!==i&&n!==i+1&&y(e,`brick`,r.x0+1+n*1.9,o+9+n%2*.4);j(e,`slam`,a,o+8),n.sub++}}else n.t>.9&&(l.hot=1,v(l,a,o+1,20,t)&&(b(e,l.x,r,6.5),l.hot=0,d(l.x,l.y+1)));break;case`swing`:if(n.sub===0)l.hot=u.hot=0,v(l,r.x0+1,o+4.2,12,t),v(u,r.x1-1,o+4.2,12,t),n.t>1.1*c&&(n.sub=1,n.t=0,j(e,`swipe`,a,o+3));else if(n.sub===1){let e=(r.x1-r.x0)/2-1,t=2.5/s,i=n.t/t,c=(t,n)=>{t.x=a+e*Math.cos(n)*-1,t.y=o+.9+3.3*Math.cos(n)*Math.cos(n)};c(l,Math.min(i,2)*Math.PI),c(u,Math.PI+Math.max(0,Math.min(i-.5,2))*Math.PI),l.hot=u.hot=1,i>2.5&&(l.hot=u.hot=0,n.sub=2)}else{let e=n.n%2?u:l;v(e,g(e.x,r.x0+4,r.x1-4),o+.75,10,t)&&d(e.x,e.y+.75)}break;case`scissor`:if(n.sub===0)l.hot=u.hot=0,v(l,r.x0+.9,o+.85,12,t),v(u,r.x1-.9,o+.85,12,t),n.t>1.2*c&&(n.sub=1,n.t=0,j(e,`swipe`,a,o+1));else if(n.sub===1){l.hot=u.hot=1;let r=v(l,a-.75,o+.85,6.4*s,t),i=v(u,a+.75,o+.85,6.4*s,t);r&&i&&(n.sub=2,n.t=0,j(e,`slam`,a,o+.8))}else l.hot=u.hot=0,n.t>.3&&d(a,o+1.6);break;case`crates`:if(n.sub<8){let a=n.sub%4<2?l:u,d=a===l?u:l;v(d,d===l?r.x0+1.5:r.x1-1.5,o+7,9,t),a.hot=d.hot=0,n.sub%2==0?(v(a,g(i.x+i.vx*(e.brutal?.4:.15),r.x0+1,r.x1-1),o+6.6,12*s,t),n.t>.85&&(n.sub++,n.t=0,j(e,`tell`,a.x,a.y,`crate`))):n.t>.35*c&&(y(e,`crate`,a.x,a.y-.8),n.sub++,n.t=0)}else v(l,a,o+.75,10,t)&&d(l.x,l.y+.75);break;case`chords`:{let s=(r.x1-r.x0)/8;if(n.sub>=4){n.t>.5&&(n.cols=0,d(l.x,l.y+.75));break}let u=n.t;if(u!==t&&n.cols||(n.cols=[181,90,205,54,155,105][(n.n+n.sub*2)%6],j(e,`tell`,a,o,`pipes`)),n.fire=+(u>.85*c),n.fire){for(let t=0;t<8;t++)if(n.cols>>t&1){let n=r.x0+(t+.5)*s;Math.abs(i.x-n)<s/2-.1&&i.y<o+5&&i.y>o-.5&&ae(e,`steam`,n-i.face)}n.blew||(n.blew=1,j(e,`chord`,a,o,n.sub))}u>.85*c+.55&&(n.sub++,n.t=0,n.cols=0,n.fire=0,n.blew=0);break}case`volley`:if(n.sub>=7){n.t>1.1&&d(l.x,l.y+.75);break}if(n.t>.62/s){n.t=0;let t=n.sub%2?1:-1,i=(n.sub*5+n.n)%3==0;e.H.push({k:`shot`,it:`rivet`,x:t>0?r.x0+.3:r.x1-.3,y:o+(i?1.3:.45),vx:t*8.4*s,vy:0,gr:0,r:.16,life:0,max:(r.x1-r.x0)/(8.4*s)}),j(e,`shot`,t>0?r.x0:r.x1,o+1),n.sub++}break;case`bellows`:if(n.sub===0)n.t>.8*c&&(n.sub=1,n.t=0,j(e,`gust`,a,o+2,1));else{e.wind=g(a-i.x,-1,1)*2.6,l.hot=1;let t=Math.floor(n.t/1.05);if(t>=n.sub&&t<4){n.sub++;let i=t%2?1:-1;b(e,i>0?r.x0+.5:r.x1-.5,r,6.2,i)}n.t>4.8&&(l.hot=0,e.wind=0,d(l.x,l.y+.75))}break;case`ball`:{u.hot=0;let i=(r.x1-r.x0)/2+1;if(n.sub<2&&v(u,a,o+9,8,t),n.sub===0)l.hot=0,v(l,a+n.side*i,o+6.5,13,t)&&n.t>.8*c&&(n.sub=1,n.t=0,j(e,`swipe`,l.x,l.y));else if(n.sub===1){l.hot=1;let e=1.75/s,t=Math.min(n.t/e,2)*Math.PI;l.x=a+n.side*i*Math.cos(t),l.y=o+1.15+5.35*Math.cos(t)*Math.cos(t),n.t>=e*2&&(l.hot=0,n.sub=2)}else v(u,a+(n.n%3-1)*2.2,o+.8,13,t)&&(n.side*=-1,d(u.x,u.y+.8));break}case`claw`:{v(l,r.x1+3,o+8,10,t),l.hot=0;let a=r.x0+1.4,f=r.x1-1.4;n.sub%3==0?(u.hot=0,v(u,g(i.x,a,f),o+5.6,9.5*s,t),n.t>(n.sub?.7:1)&&(n.sub++,n.t=0,j(e,`tell`,u.x,u.y,`slam`))):n.sub%3==1?n.t>.4*c&&n.sub++:(u.hot=1,v(u,u.x,o+.8,22,t)&&(b(e,u.x,r,6.8),u.hot=0,n.sub++,n.t=0,n.sub>=6&&d(u.x,u.y+.8)));break}case`spools`:l.hot=u.hot=0,v(l,r.x1+3,o+8,10,t),n.sub<5?(v(u,n.sub%2?r.x0+1.2:r.x1-1.2,o+6.5,17,t),n.t>.95/s&&(n.t=0,x(e,`spool`,u.x,u.y-.8,n.sub%2?1:-1,5.2),n.sub++)):n.t>1.4&&v(u,a,o+.8,11,t)&&d(u.x,u.y+.8)}}(e,e.freeze>0?0:n),!r.dead&&!(e.freeze>0)&&function(e){let t=e.boss,n=e.p;if(!(!t||t.hp<=0))for(let r of t.parts)r.hot&&n.x+f.halfW*.7>r.x-r.hw*.88&&n.x-f.halfW*.7<r.x+r.hw*.88&&n.y+.12<r.y+r.hh*.85&&n.y+(n.duck?f.duckTall:f.tall)-.1>r.y-r.hh*.9&&ae(e,r.n,r.x)}(e)),function(e,t){let n=e.L.chase,r=e.p;if(!n||e.empty)return;let i=n.ax===`x`?r.x:r.y;if(!e.chase){n.dir*(i-n.at)>0&&(n.gate===void 0||e.cp>=n.gate)&&(e.chase={pos:n.s,t:0,wait:0,k:0},j(e,`chase`,r.x,r.y));return}let a=e.chase;if(!a.done){if(a.wait>0)a.wait-=t;else{if(a.t+=t,Math.floor(a.t/.5)>a.k){a.k++,a.pos+=n.dir*n.v*e.spd*de;let t=n.dir*(i-a.pos);t>(n.lag||13)&&(a.pos+=n.dir*(t-(n.lag||13))*.5),n.dir*(a.pos-n.e)>=0&&(a.pos=n.e,a.done=1,j(e,`chaseEnd`,r.x,r.y));let o=0;e.s.G.forEach((t,r)=>{if(e.gone[r]>=0)return;let i=n.ax===`x`?n.dir>0?t.x1:t.x0:Math.max(t.y0,t.y1);n.dir*(a.pos-i)>0&&(e.gone[r]=e.t,o=1,j(e,`collapse`,(t.x0+t.x1)/2,i,r))}),j(e,`beat`,r.x,a.pos,o)}!r.dead&&n.dir*(a.pos-i)>.6&&!a.done&&ae(e,`chase`,r.x)}}}(e,n),r.dead||function(e){let t=e.p,n=e.L,r=t.x,i=t.y+.85,{R:a}=e.s,o=t.mag>0?3.2:.85;for(let t=0;t<a.length;t++)if(!e.got[t]){let n=a[t][0]-r,s=a[t][1]+.5-i;n<o&&n>-o&&s<o+.3&&s>-o-.3&&(e.got[t]=1,e.rivets++,e.score+=h.rivet,j(e,`rivet`,a[t][0],a[t][1]+.5,e.rivets),e.rivets>=f.lifeRivets&&(e.rivets-=f.lifeRivets,e.lives++,j(e,`life`,r,i)))}let s=(e,t=1)=>Math.abs(e[0]-r)<t&&Math.abs(e[1]+.8-i)<t+.4;(n.x||[]).forEach((t,n)=>{!e.sec[n]&&s(t)&&(e.sec[n]=1,e.score+=h.secret,j(e,`secret`,t[0],t[1]+.8,n))}),n.f&&!e.fav&&s(n.f)&&(e.fav=1,e.score+=h.favour,j(e,`favour`,n.f[0],n.f[1]+.8)),(n.c||[]).forEach((t,n)=>{n>e.cp&&Math.abs(t[0]-r)<1.1&&Math.abs(t[1]+.8-i)<1.6&&(e.cp=n,j(e,`check`,t[0],t[1],n))}),(n.p||[]).forEach((n,a)=>{if(!e.pw[a]&&s([n[1],n[2]])){e.pw[a]=1;let o=n[0];j(e,`power`,n[1],n[2]+.8,o),o===`hat`&&(t.hat=1),o===`whistle`&&(e.freeze=4.5),o===`canvas`&&(t.glide=9),o===`magnet`&&(t.mag=14),o===`life`&&(e.lives++,j(e,`life`,r,i))}});let c=0;(n.j||[]).forEach((t,a)=>{if(!e.joints[a]){if(Math.abs(t[0]-r)<.75&&Math.abs(t[1]+.8-i)<1.1){e.joints[a]=1,e.score+=h.joint;let r=0;e.joints.forEach(e=>r+=e),j(e,`joint`,t[0],t[1],r),r===n.j.length&&j(e,`allJoints`,t[0],t[1])}else c++}}),e.left=c,c===0&&(!e.boss||e.boss.hp<=0)&&n.goal&&Math.abs(n.goal[0]-r)<.9&&Math.abs(n.goal[1]+.8-i)<1.5&&(e.state=`clear`,e.score+=Math.ceil(e.bonus)*h.bonus,j(e,`clear`,n.goal[0],n.goal[1])),e.boss&&e.boss.hp<=0&&!n.goal&&(e.clearT+=d,e.clearT>2.2&&(e.state=`clear`,e.score+=Math.ceil(e.bonus)*h.bonus,j(e,`clear`,r,i)))}(e),!e.assist.noClock&&e.bonus>0){let t=e.bonus;e.bonus=Math.max(0,t-n),t>10&&e.bonus<=10&&j(e,`hurry`,r.x,r.y),e.bonus===0&&(j(e,`whistleOut`,r.x,r.y),e.brutal&&(e.spd*=1.2))}}var pe=`attached`,P=1e3,me=1001,he=1002,ge=1003,F=1004,_e=1005,I=1006,L=1007,ve=1008,ye=1009,be=1010,xe=1011,Se=1012,Ce=1013,we=1014,Te=1015,Ee=1016,et=1017,tt=1018,nt=1020,rt=35902,it=35899,at=1021,ot=1022,st=1023,ct=1026,lt=1027,ut=1028,dt=1029,ft=1030,pt=1031,mt=1033,ht=33776,gt=33777,_t=33778,vt=33779,yt=35840,bt=35841,xt=35842,St=35843,Ct=36196,wt=37492,Tt=37496,Et=37808,en=37809,tn=37810,nn=37811,rn=37812,an=37813,on=37814,sn=37815,cn=37816,ln=37817,un=37818,dn=37819,fn=37820,pn=37821,mn=36492,hn=36494,gn=36495,_n=36283,vn=36284,yn=36285,bn=36286,xn=2300,Sn=2301,Cn=2302,wn=2400,Tn=2401,En=2402,er=3200,tr=3201,nr=`srgb`,rr=`srgb-linear`,ir=`linear`,ar=`srgb`,or=7680,sr=35044,cr=35048,lr=2e3,ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fr=1234567,pr=Math.PI/180,mr=180/Math.PI;function hr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dr[e&255]+dr[e>>8&255]+dr[e>>16&255]+dr[e>>24&255]+`-`+dr[t&255]+dr[t>>8&255]+`-`+dr[t>>16&15|64]+dr[t>>24&255]+`-`+dr[n&63|128]+dr[n>>8&255]+`-`+dr[n>>16&255]+dr[n>>24&255]+dr[r&255]+dr[r>>8&255]+dr[r>>16&255]+dr[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function gr(e,t){return(e%t+t)%t}function _r(e,t,n){return(1-n)*e+n*t}function vr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function yr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var br={DEG2RAD:pr,RAD2DEG:mr,generateUUID:hr,clamp:R,euclideanModulo:gr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:_r,damp:function(e,t,n,r){return _r(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(gr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fr=e);let t=fr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pr},radToDeg:function(e){return e*mr},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yr,denormalize:vr},z=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sr.copy(this).projectOnVector(e),this.sub(Sr)}reflect(e){return this.sub(Sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sr=new B,Cr=new xr,V=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wr.makeScale(e,t)),this}rotate(e){return this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wr=new V;function Tr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Er(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ei={};function ti(e){e in ei||(ei[e]=!0,console.warn(e))}var ni=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ri=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ii=function(){let e={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ai(e.r),e.g=ai(e.g),e.b=ai(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=oi(e.r),e.g=oi(e.g),e.b=oi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ir:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ti(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ti(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rr]:{primaries:t,whitePoint:r,transfer:ir,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nr},outputColorSpaceConfig:{drawingBufferColorSpace:nr}},[nr]:{primaries:t,whitePoint:r,transfer:ar,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nr}}}),e}();function ai(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function oi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var si,ci=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{si===void 0&&(si=Er(`canvas`)),si.width=e.width,si.height=e.height;let t=si.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Er(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ai(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ai(t[e]/255)*255):t[e]=ai(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},li=0,ui=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(di(r[t].image)):e.push(di(r[t]))}else e=di(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function di(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ci.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var fi=0,pi=new B,mi=class e extends ur{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=me,i=me,a=I,o=ve,s=st,c=ye,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=hr(),this.name=``,this.source=new ui(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pi).x}get height(){return this.source.getSize(pi).y}get depth(){return this.source.getSize(pi).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case P:e.x-=Math.floor(e.x);break;case me:e.x=e.x<0?0:1;break;case he:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case P:e.y-=Math.floor(e.y);break;case me:e.y=e.y<0?0:1;break;case he:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=300,mi.DEFAULT_ANISOTROPY=1;var hi=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gi=class extends ur{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:I,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hi(0,0,e,t),this.scissorTest=!1,this.viewport=new hi(0,0,e,t);let r=new mi({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:I,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ui(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},_i=class extends gi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ge,this.minFilter=ge,this.wrapR=me,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ge,this.minFilter=ge,this.wrapR=me,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Si):Si.fromBufferAttribute(r,t),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ci.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ci.copy(e.boundingBox)),Ci.applyMatrix4(e.matrixWorld),this.union(Ci)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),ia.subVectors(this.max,ra),wi.subVectors(e.a,ra),Ti.subVectors(e.b,ra),Ei.subVectors(e.c,ra),ea.subVectors(Ti,wi),ta.subVectors(Ei,Ti),na.subVectors(wi,Ei);let t=[0,-ea.z,ea.y,0,-ta.z,ta.y,0,-na.z,na.y,ea.z,0,-ea.x,ta.z,0,-ta.x,na.z,0,-na.x,-ea.y,ea.x,0,-ta.y,ta.x,0,-na.y,na.x,0];return!sa(t,wi,Ti,Ei,ia)||(t=[1,0,0,0,1,0,0,0,1],!sa(t,wi,Ti,Ei,ia))?!1:(aa.crossVectors(ea,ta),t=[aa.x,aa.y,aa.z],sa(t,wi,Ti,Ei,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new B,new B,new B,new B,new B,new B,new B,new B],Si=new B,Ci=new bi,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B;function sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oa.fromArray(e,a);let o=i.x*Math.abs(oa.x)+i.y*Math.abs(oa.y)+i.z*Math.abs(oa.z),s=t.dot(oa),c=n.dot(oa),l=r.dot(oa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ca=new bi,la=new B,ua=new B,da=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ca.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(la,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(ua)),this.expandByPoint(la.copy(e.center).sub(ua)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fa=new B,pa=new B,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fa.copy(this.origin).addScaledVector(this.direction,t),fa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pa.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(pa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ma),o=ha.dot(this.direction),s=-ha.dot(ma),c=ha.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pa).addScaledVector(ma,d),f}intersectSphere(e,t){fa.subVectors(e.center,this.origin);let n=fa.dot(this.direction),r=fa.dot(fa)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fa)!==null}intersectTriangle(e,t,n,r,i){ga.subVectors(t,e),_a.subVectors(n,e),va.crossVectors(ga,_a);let a=this.direction.dot(va),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ha.subVectors(this.origin,e);let s=o*this.direction.dot(_a.crossVectors(ha,_a));if(s<0)return null;let c=o*this.direction.dot(ga.cross(ha));if(c<0||s+c>a)return null;let l=-o*ha.dot(va);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},H=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ba.setFromMatrixColumn(e,0).length(),i=1/ba.setFromMatrixColumn(e,1).length(),a=1/ba.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sa,e,Ca)}lookAt(e,t,n){let r=this.elements;return Ea.subVectors(e,t),Ea.lengthSq()===0&&(Ea.z=1),Ea.normalize(),wa.crossVectors(n,Ea),wa.lengthSq()===0&&(Math.abs(n.z)===1?Ea.x+=1e-4:Ea.z+=1e-4,Ea.normalize(),wa.crossVectors(n,Ea)),wa.normalize(),Ta.crossVectors(Ea,wa),r[0]=wa.x,r[4]=Ta.x,r[8]=Ea.x,r[1]=wa.y,r[5]=Ta.y,r[9]=Ea.y,r[2]=wa.z,r[6]=Ta.z,r[10]=Ea.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=ba.set(r[0],r[1],r[2]).length(),a=ba.set(r[4],r[5],r[6]).length(),o=ba.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],xa.copy(this);let s=1/i,c=1/a,l=1/o;return xa.elements[0]*=s,xa.elements[1]*=s,xa.elements[2]*=s,xa.elements[4]*=c,xa.elements[5]*=c,xa.elements[6]*=c,xa.elements[8]*=l,xa.elements[9]*=l,xa.elements[10]*=l,t.setFromRotationMatrix(xa),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=lr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=lr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ba=new B,xa=new H,Sa=new B(0,0,0),Ca=new B(1,1,1),wa=new B,Ta=new B,Ea=new B,eo=new H,to=new xr,no=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return to.setFromEuler(this),this.setFromQuaternion(to,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};no.DEFAULT_ORDER=`XYZ`;var ro=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},io=0,ao=new B,oo=new xr,so=new H,co=new B,lo=new B,uo=new B,fo=new xr,po=new B(1,0,0),mo=new B(0,1,0),ho=new B(0,0,1),go={type:`added`},_o={type:`removed`},vo={type:`childadded`,child:null},yo={type:`childremoved`,child:null},bo=class e extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=hr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new no,r=new xr,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(po,e)}rotateY(e){return this.rotateOnAxis(mo,e)}rotateZ(e){return this.rotateOnAxis(ho,e)}translateOnAxis(e,t){return ao.copy(e).applyQuaternion(this.quaternion),this.position.add(ao.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(po,e)}translateY(e){return this.translateOnAxis(mo,e)}translateZ(e){return this.translateOnAxis(ho,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(so.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?so.lookAt(lo,co,this.up):so.lookAt(co,lo,this.up),this.quaternion.setFromRotationMatrix(so),r&&(so.extractRotation(r.matrixWorld),oo.setFromRotationMatrix(so),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(go),vo.child=e,this.dispatchEvent(vo),vo.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_o),yo.child=e,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),so.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),so.multiply(e.parent.matrixWorld)),e.applyMatrix4(so),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(go),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,uo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,fo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};bo.DEFAULT_UP=new B(0,1,0),bo.DEFAULT_MATRIX_AUTO_UPDATE=!0,bo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xo=new B,So=new B,Co=new B,wo=new B,To=new B,Eo=new B,es=new B,ts=new B,ns=new B,rs=new B,is=new hi,as=new hi,os=new hi,ss=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xo.subVectors(e,t),r.cross(xo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xo.subVectors(r,t),So.subVectors(n,t),Co.subVectors(e,t);let a=xo.dot(xo),o=xo.dot(So),s=xo.dot(Co),c=So.dot(So),l=So.dot(Co),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wo)!==null&&wo.x>=0&&wo.y>=0&&wo.x+wo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wo.x),s.addScaledVector(a,wo.y),s.addScaledVector(o,wo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return is.setScalar(0),as.setScalar(0),os.setScalar(0),is.fromBufferAttribute(e,t),as.fromBufferAttribute(e,n),os.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(is,i.x),a.addScaledVector(as,i.y),a.addScaledVector(os,i.z),a}static isFrontFacing(e,t,n,r){return xo.subVectors(n,t),So.subVectors(e,t),xo.cross(So).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xo.subVectors(this.c,this.b),So.subVectors(this.a,this.b),xo.cross(So).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;To.subVectors(r,n),Eo.subVectors(i,n),ts.subVectors(e,n);let s=To.dot(ts),c=Eo.dot(ts);if(s<=0&&c<=0)return t.copy(n);ns.subVectors(e,r);let l=To.dot(ns),u=Eo.dot(ns);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(To,a);rs.subVectors(e,i);let f=To.dot(rs),p=Eo.dot(rs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Eo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return es.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(es,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(To,a).addScaledVector(Eo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ls={h:0,s:0,l:0},us={h:0,s:0,l:0};function ds(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ii.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ii.workingColorSpace){return this.r=e,this.g=t,this.b=n,ii.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ii.workingColorSpace){if(e=gr(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ds(i,r,e+1/3),this.g=ds(i,r,e),this.b=ds(i,r,e-1/3)}return ii.colorSpaceToWorking(this,r),this}setStyle(e,t=nr){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nr){let n=cs[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nr){return ii.workingToColorSpace(fs.copy(this),e),Math.round(R(fs.r*255,0,255))*65536+Math.round(R(fs.g*255,0,255))*256+Math.round(R(fs.b*255,0,255))}getHexString(e=nr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ii.workingColorSpace){ii.workingToColorSpace(fs.copy(this),t);let n=fs.r,r=fs.g,i=fs.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ii.workingColorSpace){return ii.workingToColorSpace(fs.copy(this),t),e.r=fs.r,e.g=fs.g,e.b=fs.b,e}getStyle(e=nr){ii.workingToColorSpace(fs.copy(this),e);let t=fs.r,n=fs.g,r=fs.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(us);let n=_r(ls.h,us.h,t),r=_r(ls.s,us.s,t),i=_r(ls.l,us.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fs=new U;U.NAMES=cs;var ps=0,ms=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=hr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hs=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new no,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=new B,_s=new z,vs=0,ys=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sr,this.updateRanges=[],this.gpuType=Te,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix4(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyNormalMatrix(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.transformDirection(e),this.setXYZ(t,gs.x,gs.y,gs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yr(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=yr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=yr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=yr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yr(t,this.array),n=yr(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=yr(t,this.array),n=yr(n,this.array),r=yr(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=yr(t,this.array),n=yr(n,this.array),r=yr(r,this.array),i=yr(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},bs=class extends ys{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xs=class extends ys{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ss=class extends ys{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cs=0,ws=new H,Ts=new bo,Es=new B,ec=new bi,tc=new bi,nc=new B,rc=class e extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cs++}),this.uuid=hr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tr(e)?xs:bs)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ws.makeRotationFromQuaternion(e),this.applyMatrix4(ws),this}rotateX(e){return ws.makeRotationX(e),this.applyMatrix4(ws),this}rotateY(e){return ws.makeRotationY(e),this.applyMatrix4(ws),this}rotateZ(e){return ws.makeRotationZ(e),this.applyMatrix4(ws),this}translate(e,t,n){return ws.makeTranslation(e,t,n),this.applyMatrix4(ws),this}scale(e,t,n){return ws.makeScale(e,t,n),this.applyMatrix4(ws),this}lookAt(e){return Ts.lookAt(e),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ss(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ec.setFromBufferAttribute(n),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,ec.min),this.boundingBox.expandByPoint(nc),nc.addVectors(this.boundingBox.max,ec.max),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(ec.min),this.boundingBox.expandByPoint(ec.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ec.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tc.setFromBufferAttribute(n),this.morphTargetsRelative?(nc.addVectors(ec.min,tc.min),ec.expandByPoint(nc),nc.addVectors(ec.max,tc.max),ec.expandByPoint(nc)):(ec.expandByPoint(tc.min),ec.expandByPoint(tc.max))}ec.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)nc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(nc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)nc.fromBufferAttribute(a,t),o&&(Es.fromBufferAttribute(e,t),nc.add(Es)),r=Math.max(r,n.distanceToSquared(nc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ys(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let c=new B,l=new B,u=new B,d=new z,f=new z,p=new z,m=new B,h=new B;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new B,y=new B,b=new B,x=new B;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ys(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nc.fromBufferAttribute(e,t),nc.normalize(),e.setXYZ(t,nc.x,nc.y,nc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ys(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},ic=new H,ac=new ya,oc=new da,sc=new B,cc=new B,lc=new B,uc=new B,dc=new B,fc=new B,pc=new B,mc=new B,W=class extends bo{constructor(e=new rc,t=new hs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(dc.fromBufferAttribute(s,e),a?fc.addScaledVector(dc,r):fc.addScaledVector(dc.sub(t),r))}t.add(fc)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(i),ac.copy(e.ray).recast(e.near),oc.containsPoint(ac.origin)===!1&&(ac.intersectSphere(oc,sc)===null||ac.origin.distanceToSquared(sc)>(e.far-e.near)**2)||(ic.copy(i).invert(),ac.copy(e.ray).applyMatrix4(ic),(n.boundingBox===null||ac.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ac)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cc),e.getVertexPosition(c,lc),e.getVertexPosition(l,uc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mc.copy(s),mc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mc);return c<n.near||c>n.far?null:{distance:c,point:mc.clone(),object:e}}(e,t,n,r,cc,lc,uc,pc);if(u){let e=new B;ss.getBarycoord(pc,cc,lc,uc,e),i&&(u.uv=ss.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=ss.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=ss.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};ss.getNormal(cc,lc,uc,t.normal),u.face=t,u.barycoord=e}return u}var gc=class e extends rc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ss(c,3)),this.setAttribute(`normal`,new Ss(l,3)),this.setAttribute(`uv`,new Ss(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _c(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function vc(e){let t={};for(let n=0;n<e.length;n++){let r=_c(e[n]);for(let e in r)t[e]=r[e]}return t}function yc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ii.workingColorSpace}var bc={clone:_c,merge:vc},xc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cc=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xc,this.fragmentShader=Sc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_c(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wc=class extends bo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tc=new B,Ec=new z,el=new z,tl=class extends wc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tc.x,Tc.y).multiplyScalar(-e/Tc.z),Tc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tc.x,Tc.y).multiplyScalar(-e/Tc.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,el),t.subVectors(el,Ec)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nl=-90,rl=1,il=class extends bo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tl(nl,rl,e,t);r.layers=this.layers,this.add(r);let i=new tl(nl,rl,e,t);i.layers=this.layers,this.add(i);let a=new tl(nl,rl,e,t);a.layers=this.layers,this.add(a);let o=new tl(nl,rl,e,t);o.layers=this.layers,this.add(o);let s=new tl(nl,rl,e,t);s.layers=this.layers,this.add(s);let c=new tl(nl,rl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},al=class extends mi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ol=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gc(5,5,5),i=new Cc({name:`CubemapFromEquirect`,uniforms:_c(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=I),new il(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sl=class extends bo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cl={type:`move`},ll=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ul=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},dl=class extends bo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new no,this.environmentIntensity=1,this.environmentRotation=new no,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=sr,this.updateRanges=[],this.version=0,this.uuid=hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pl=new B,ml=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix4(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyNormalMatrix(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.transformDirection(e),this.setXYZ(t,pl.x,pl.y,pl.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yr(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yr(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yr(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yr(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yr(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yr(t,this.array),n=yr(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yr(t,this.array),n=yr(n,this.array),r=yr(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yr(t,this.array),n=yr(n,this.array),r=yr(r,this.array),i=yr(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ys(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hl=class extends ms{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gl,_l=new B,vl=new B,yl=new B,bl=new z,xl=new z,Sl=new H,Cl=new B,wl=new B,Tl=new B,El=new z,eu=new z,tu=new z,nu=class extends bo{constructor(e=new hl){if(super(),this.isSprite=!0,this.type=`Sprite`,gl===void 0){gl=new rc;let e=new fl(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);gl.setIndex([0,1,2,0,2,3]),gl.setAttribute(`position`,new ml(e,3,0,!1)),gl.setAttribute(`uv`,new ml(e,2,3,!1))}this.geometry=gl,this.material=e,this.center=new z(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),vl.setFromMatrixScale(this.matrixWorld),Sl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vl.multiplyScalar(-yl.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ru(Cl.set(-.5,-.5,0),yl,a,vl,r,i),ru(wl.set(.5,-.5,0),yl,a,vl,r,i),ru(Tl.set(.5,.5,0),yl,a,vl,r,i),El.set(0,0),eu.set(1,0),tu.set(1,1);let o=e.ray.intersectTriangle(Cl,wl,Tl,!1,_l);if(o===null&&(ru(wl.set(-.5,.5,0),yl,a,vl,r,i),eu.set(0,1),(o=e.ray.intersectTriangle(Cl,Tl,wl,!1,_l))===null))return;let s=e.ray.origin.distanceTo(_l);s<e.near||s>e.far||t.push({distance:s,point:_l.clone(),uv:ss.getInterpolation(_l,Cl,wl,Tl,El,eu,tu,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ru(e,t,n,r,i,a){bl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?xl.copy(bl):(xl.x=a*bl.x-i*bl.y,xl.y=i*bl.x+a*bl.y),e.copy(t),e.x+=xl.x,e.y+=xl.y,e.applyMatrix4(Sl)}var iu=new B,au=new hi,ou=new hi,su=new B,cu=new H,lu=new B,uu=new da,du=new H,fu=new ya,pu=class extends W{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=pe,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lu),this.boundingBox.expandByPoint(lu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new da),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lu),this.boundingSphere.expandByPoint(lu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(r),e.ray.intersectsSphere(uu)!==!1&&(du.copy(r).invert(),fu.copy(e.ray).applyMatrix4(du),this.boundingBox===null||fu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fu))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new hi,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;au.fromBufferAttribute(r.attributes.skinIndex,e),ou.fromBufferAttribute(r.attributes.skinWeight,e),iu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=ou.getComponent(e);if(r!==0){let i=au.getComponent(e);cu.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(su.copy(iu).applyMatrix4(cu),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},mu=class extends bo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},hu=class extends mi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ge,l=ge,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gu=new H,_u=new H,vu=class e{constructor(e=[],t=[]){this.uuid=hr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_u;gu.multiplyMatrices(i,t[r]),gu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hu(t,e,e,st,Te);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new mu),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yu=class extends ys{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bu=new H,xu=new H,Su=[],Cu=new bi,wu=new H,Tu=new W,Eu=new da,ed=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bu),Cu.copy(e.boundingBox).applyMatrix4(bu),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new da),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bu),Eu.copy(e.boundingSphere).applyMatrix4(bu),this.boundingSphere.union(Eu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tu.geometry=this.geometry,Tu.material=this.material,Tu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eu.copy(this.boundingSphere),Eu.applyMatrix4(n),e.ray.intersectsSphere(Eu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bu),xu.multiplyMatrices(n,bu),Tu.matrixWorld=xu,Tu.raycast(e,Su);for(let e=0,n=Su.length;e<n;e++){let n=Su[e];n.instanceId=i,n.object=this,t.push(n)}Su.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(r*this.count),r,this.count,ut,Te));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},td=new B,nd=new B,rd=new V,id=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=td.subVectors(n,t).cross(nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(td),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),r=this.coplanarPoint(td).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ad=new da,od=new z(.5,.5),sd=new B,cd=class{constructor(e=new id,t=new id,n=new id,r=new id,i=new id,a=new id){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ad.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ad.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ad)}intersectsSprite(e){return ad.center.set(0,0,0),ad.radius=.7071067811865476+od.distanceTo(e.center),ad.applyMatrix4(e.matrixWorld),this.intersectsSphere(ad)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sd.x=r.normal.x>0?e.max.x:e.min.x,sd.y=r.normal.y>0?e.max.y:e.min.y,sd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=class extends mi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ud=class extends mi{constructor(e,t,n=we,r,i,a,o=ge,s=ge,c,l=ct,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dd=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fd=class e extends rc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ss(u,3)),this.setAttribute(`normal`,new Ss(d,3)),this.setAttribute(`uv`,new Ss(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pd=class e extends rc{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Ss(a,3)),this.setAttribute(`uv`,new Ss(o,2)),this.setAttribute(`normal`,new Ss(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},md=class e extends rc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ss(p,3)),this.setAttribute(`normal`,new Ss(m,3)),this.setAttribute(`uv`,new Ss(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hd=class e extends rc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Ss(s,3)),this.setAttribute(`normal`,new Ss(c,3)),this.setAttribute(`uv`,new Ss(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gd=class e extends rc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ss(p,3)),this.setAttribute(`normal`,new Ss(m,3)),this.setAttribute(`uv`,new Ss(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_d=class e extends rc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new B,u=new B,d=new B;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Ss(o,3)),this.setAttribute(`normal`,new Ss(s,3)),this.setAttribute(`uv`,new Ss(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},vd=class extends Cc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yd=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new no,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bd=class extends yd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return R(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xd=class extends ms{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Sd=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=er,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cd=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Td=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Ed=class extends Td{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wn,endingEnd:wn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tn:i=e,o=2*t-n;break;case En:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Tn:a=e,s=2*n-t;break;case En:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ef=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wd(t,this.TimeBufferType),this.values=wd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wd(e.times,Array),values:wd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ed(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xn:t=this.InterpolantFactoryMethodDiscrete;break;case Sn:t=this.InterpolantFactoryMethodLinear;break;case Cn:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xn;case this.InterpolantFactoryMethodLinear:return Sn;case this.InterpolantFactoryMethodSmooth:return Cn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};nf.prototype.ValueTypeName=``,nf.prototype.TimeBufferType=Float32Array,nf.prototype.ValueBufferType=Float32Array,nf.prototype.DefaultInterpolation=Sn;var rf=class extends nf{constructor(e,t,n){super(e,t,n)}};rf.prototype.ValueTypeName=`bool`,rf.prototype.ValueBufferType=Array,rf.prototype.DefaultInterpolation=xn,rf.prototype.InterpolantFactoryMethodLinear=void 0,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`color`;var of=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`number`;var sf=class extends Td{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xr.slerpFlat(i,0,a,c-o,a,c,s);return i}},cf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}};cf.prototype.ValueTypeName=`quaternion`,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends nf{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`string`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=xn,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`vector`;var df={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},ff=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pf=class{constructor(e){this.manager=e===void 0?ff:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var mf=new WeakMap,hf=class extends pf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=df.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=mf.get(a);e===void 0&&(e=[],mf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Er(`img`);function s(){l(),t&&t(this);let n=mf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}mf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),df.remove(`image:${e}`);let n=mf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}mf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),df.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},gf=class extends pf{constructor(e){super(e)}load(e,t,n,r){let i=new mi,a=new hf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},_f=class extends bo{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vf=class extends _f{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yf=new H,bf=new B,xf=new B,Sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=ye,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cd,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new hi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),yf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cf=new H,wf=new B,Tf=new B,Ef=class extends Sf{constructor(){super(new tl(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new z(4,2),this._viewportCount=6,this._viewports=[new hi(2,1,1,1),new hi(0,1,1,1),new hi(3,1,1,1),new hi(1,1,1,1),new hi(3,0,1,1),new hi(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),wf.setFromMatrixPosition(e.matrixWorld),n.position.copy(wf),Tf.copy(n.position),Tf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tf),n.updateMatrixWorld(),r.makeTranslation(-wf.x,-wf.y,-wf.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,n.coordinateSystem,n.reversedDepth)}},ep=class extends _f{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},tp=class extends wc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends Sf{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rp=class extends _f{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bo.DEFAULT_UP),this.updateMatrix(),this.target=new bo,this.shadow=new np}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ip=class extends rc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ap=class extends tl{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},op=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function gp(e,t,n,r){let i=function(e){switch(e){case ye:case be:return{byteLength:1,components:1};case Se:case xe:case Ee:return{byteLength:2,components:1};case et:case tt:return{byteLength:2,components:4};case we:case Ce:case Te:return{byteLength:4,components:1};case rt:case it:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case at:return e*t;case ut:case dt:return e*t/i.components*i.byteLength;case ft:case pt:return e*t*2/i.components*i.byteLength;case ot:return e*t*3/i.components*i.byteLength;case st:case mt:return e*t*4/i.components*i.byteLength;case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _t:case vt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bt:case St:return Math.max(e,16)*Math.max(t,8)/4;case yt:case xt:return Math.max(e,8)*Math.max(t,8)/2;case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case on:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case un:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mn:case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _n:case vn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yn:case bn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function _p(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vp(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},yp={basic:{uniforms:vc([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:vc([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:vc([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:vc([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:vc([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:vc([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:vc([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:vc([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:vc([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:vc([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:vc([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distanceRGBA:{uniforms:vc([K.common,K.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distanceRGBA_vert,fragmentShader:G.distanceRGBA_frag},shadow:{uniforms:vc([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};yp.physical={uniforms:vc([yp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var bp={r:0,b:0,g:0},xp=new no,Sp=new H;function Cp(e,t,n,r,i,a,o){let s=new U(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(bp,yc(e)),r.buffers.color.setClear(bp.r,bp.g,bp.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new W(new gc(1,1,1),new Cc({name:`BackgroundCubeMaterial`,uniforms:_c(yp.backgroundCube.uniforms),vertexShader:yp.backgroundCube.vertexShader,fragmentShader:yp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),xp.copy(n.backgroundRotation),xp.x*=-1,xp.y*=-1,xp.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(xp.y*=-1,xp.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(xp)),u.material.toneMapped=ii.getTransfer(r.colorSpace)!==ar,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new W(new md(2,2),new Cc({name:`BackgroundMaterial`,uniforms:_c(yp.background.uniforms),vertexShader:yp.background.vertexShader,fragmentShader:yp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=ii.getTransfer(r.colorSpace)!==ar,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function wp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Tp(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Ep(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function em(e){let t=this,n=null,r=0,i=!1,a=!1,o=new id,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function tm(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ol(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var nm=4,rm=[.125,.215,.35,.446,.526,.582],im=20,am=new tp,om=new U,sm=null,cm=0,lm=0,um=!1,dm=(1+Math.sqrt(5))/2,fm=1/dm,pm=[new B(-dm,fm,0),new B(dm,fm,0),new B(-fm,0,dm),new B(fm,0,dm),new B(0,dm,-fm),new B(0,dm,fm),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],mm=new B,hm=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mm}=i;sm=this._renderer.getRenderTarget(),cm=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sm,cm,lm),this._renderer.xr.enabled=um,e.scissorTest=!1,_m(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sm=this._renderer.getRenderTarget(),cm=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:I,minFilter:I,generateMipmaps:!1,type:Ee,format:st,colorSpace:rr,depthBuffer:!1},r=gm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-nm+1+rm.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-nm?s=rm[o-e+nm-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new rc;h.setAttribute(`position`,new ys(f,3)),h.setAttribute(`uv`,new ys(p,2)),h.setAttribute(`faceIndex`,new ys(m,1)),t.push(h),i>nm&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(im),i=new B(0,1,0);return new Cc({name:`SphericalGaussianBlur`,defines:{n:im,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new W(this._lodPlanes[0],e);this._renderer.compile(t,am)}_sceneToCubeUV(e,t,n,r,i){let a=new tl(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(om),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new hs({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new W(new gc,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(om),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;_m(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vm());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new W(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;_m(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,am)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=pm[(r-t-1)%pm.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new W(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):im;m>im&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${im}`);let h=[],g=0;for(let e=0;e<im;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];_m(t,3*v*(r>_-nm?r-_+nm:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,am)}};function gm(e,t,n){let r=new _i(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function _m(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function vm(){return new Cc({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ym(){return new Cc({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bm(){return`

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
	`}function xm(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let a=t.get(i),c=a===void 0?0:a.texture.pmremVersion;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new hm(e)),a=o?n.fromEquirectangular(i,a):n.fromCubemap(i,a),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),a.texture;if(a!==void 0)return a.texture;{let c=i.image;return o&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(n===null&&(n=new hm(e)),a=o?n.fromEquirectangular(i):n.fromCubemap(i),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),i.addEventListener(`dispose`,r),a.texture):null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Sm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ti(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Cm(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(Tr(n)?xs:bs)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function wm(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Tm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function Em(e,t,n){let r=new WeakMap,i=new hi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vi(h,p,m,u);g.type=Te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function eh(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var th=new mi,nh=new ud(1,1),rh=new vi,ih=new yi,ah=new al,oh=[],sh=[],ch=new Float32Array(16),lh=new Float32Array(9),uh=new Float32Array(4);function dh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=oh[i];if(a===void 0&&(a=new Float32Array(i),oh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ph(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mh(e,t){let n=sh[t];n===void 0&&(n=new Int32Array(t),sh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2fv(this.addr,t),ph(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fh(n,t))return;e.uniform3fv(this.addr,t),ph(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4fv(this.addr,t),ph(n,t)}}function yh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;uh.set(r),e.uniformMatrix2fv(this.addr,!1,uh),ph(n,r)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;lh.set(r),e.uniformMatrix3fv(this.addr,!1,lh),ph(n,r)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ph(n,t)}else{if(fh(n,r))return;ch.set(r),e.uniformMatrix4fv(this.addr,!1,ch),ph(n,r)}}function Sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2iv(this.addr,t),ph(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fh(n,t))return;e.uniform3iv(this.addr,t),ph(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4iv(this.addr,t),ph(n,t)}}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fh(n,t))return;e.uniform2uiv(this.addr,t),ph(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fh(n,t))return;e.uniform3uiv(this.addr,t),ph(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fh(n,t))return;e.uniform4uiv(this.addr,t),ph(n,t)}}function rg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(nh.compareFunction=515,a=nh):a=th,n.setTexture2D(t||a,i)}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ih,i)}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ah,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rh,i)}function sg(e,t){e.uniform1fv(this.addr,t)}function cg(e,t){let n=dh(t,this.size,2);e.uniform2fv(this.addr,n)}function lg(e,t){let n=dh(t,this.size,3);e.uniform3fv(this.addr,n)}function ug(e,t){let n=dh(t,this.size,4);e.uniform4fv(this.addr,n)}function dg(e,t){let n=dh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fg(e,t){let n=dh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pg(e,t){let n=dh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mg(e,t){e.uniform1iv(this.addr,t)}function hg(e,t){e.uniform2iv(this.addr,t)}function gg(e,t){e.uniform3iv(this.addr,t)}function _g(e,t){e.uniform4iv(this.addr,t)}function vg(e,t){e.uniform1uiv(this.addr,t)}function yg(e,t){e.uniform2uiv(this.addr,t)}function bg(e,t){e.uniform3uiv(this.addr,t)}function xg(e,t){e.uniform4uiv(this.addr,t)}function Sg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||th,a[e])}function Cg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ih,a[e])}function wg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ah,a[e])}function Tg(e,t,n){let r=this.cache,i=t.length,a=mh(n,i);fh(r,a)||(e.uniform1iv(this.addr,a),ph(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rh,a[e])}var Eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hh;case 35664:return gh;case 35665:return _h;case 35666:return vh;case 35674:return yh;case 35675:return bh;case 35676:return xh;case 5124:case 35670:return Sh;case 35667:case 35671:return Ch;case 35668:case 35672:return wh;case 35669:case 35673:return Th;case 5125:return Eh;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}(t.type)}},e_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return sg;case 35664:return cg;case 35665:return lg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return hg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return yg;case 36295:return bg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}(t.type)}},t_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n_=/(\w+)(\])?(\[|\.)?/g;function r_(e,t){e.seq.push(t),e.map[t.id]=t}function i_(e,t,n){let r=e.name,i=r.length;for(n_.lastIndex=0;;){let a=n_.exec(r),o=n_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r_(n,l===void 0?new Eg(s,e,t):new e_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t_(s),r_(n,e)),n=e}}}var a_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i_(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s_=37297,c_=0,l_=new V;function u_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var d_=new B;function f_(e){return e!==``}function p_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function m_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function g_(e){return e.replace(h_,v_)}var __=new Map;function v_(e,t){let n=G[t];if(n===void 0){let e=__.get(t);if(e!==void 0)n=G[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return g_(n)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b_(e){return e.replace(y_,x_)}function x_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function C_(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),d=function(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}(n),f=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),p=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f_).join(`
`),h=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(f_).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(f_).join(`
`)).length>0&&(v+=`
`)):(_=[S_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f_).join(`
`),v=[S_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){ii._getMatrix(l_,ii.workingColorSpace,e);let t=`mat3( ${l_.elements.map(e=>e.toFixed(4))} )`;switch(ii.getTransfer(e)){case ir:return[t,`LinearTransferOETF`];case ar:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ii.getLuminanceCoefficients(d_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d_.x.toFixed(4)}, ${d_.y.toFixed(4)}, ${d_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f_).join(`
`)),s=g_(s),s=p_(s,n),s=m_(s,n),c=g_(c),c=p_(c,n),c=m_(c,n),s=b_(s),c=b_(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=o_(a,a.VERTEX_SHADER,b),C=o_(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=u_(a,S,`vertex`),n=u_(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new a_(a,g),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,s_)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var w_=0,T_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E_(e),t.set(e,n)),n}},E_=class{constructor(e){this.id=w_++,this.code=e,this.usedTimes=0}};function e1(e,t,n,r,i,a,o){let s=new ro,c=new T_,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=yp[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,M=_.isBatchedMesh===!0,ne=!!a.map,re=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,N=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,P=a.dispersion>0,me=a.iridescence>0,he=a.sheen>0,ge=a.transmission>0,F=fe&&!!a.anisotropyMap,_e=pe&&!!a.clearcoatMap,I=pe&&!!a.clearcoatNormalMap,L=pe&&!!a.clearcoatRoughnessMap,ve=me&&!!a.iridescenceMap,ye=me&&!!a.iridescenceThicknessMap,be=he&&!!a.sheenColorMap,xe=he&&!!a.sheenRoughnessMap,Se=!!a.specularMap,Ce=!!a.specularColorMap,we=!!a.specularIntensityMap,Te=ge&&!!a.transmissionMap,Ee=ge&&!!a.thicknessMap,et=!!a.gradientMap,tt=!!a.alphaMap,nt=a.alphaTest>0,rt=!!a.alphaHash,it=!!a.extensions,at=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:M,batchingColor:M&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:rr,alphaToCoverage:!!a.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:N&&a.normalMapType===1,normalMapTangentSpace:N&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:F,clearcoat:pe,clearcoatMap:_e,clearcoatNormalMap:I,clearcoatRoughnessMap:L,dispersion:P,iridescence:me,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:he,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:ge,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:a.combine,mapUv:ne&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:se&&h(a.bumpMap.channel),normalMapUv:N&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:de&&h(a.roughnessMap.channel),anisotropyMapUv:F&&h(a.anisotropyMap.channel),clearcoatMapUv:_e&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:I&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:be&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:xe&&h(a.sheenRoughnessMap.channel),specularMapUv:Se&&h(a.specularMap.channel),specularColorMapUv:Ce&&h(a.specularColorMap.channel),specularIntensityMapUv:we&&h(a.specularIntensityMap.channel),transmissionMapUv:Te&&h(a.transmissionMap.channel),thicknessMapUv:Ee&&h(a.thicknessMap.channel),alphaMapUv:tt&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ne||tt),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:ne&&a.map.isVideoTexture===!0&&ii.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&ii.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:it&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&a.extensions.multiDraw===!0||M)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),n.push(s.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=yp[t];n=bc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new C_(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function t1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function n1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i1(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||n1),r.length>1&&r.sort(t||r1),i.length>1&&i.sort(t||r1)}}}function a1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new i1,e.set(t,[i])):n>=r.length?(i=new i1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function o1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var s1=0;function c1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l1(e){let t=new o1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(c1);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=s1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function u1(e){let t=new l1(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function d1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u1(e),t.set(n,[a])):r>=i.length?(a=new u1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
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
}`;function m1(e,t,n){let r=new cd,i=new z,a=new z,o=new hi,s=new Sd({depthPacking:tr}),c=new Cd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Cc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:f1,fragmentShader:p1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new rc;m.setAttribute(`position`,new ys(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:ge,magFilter:ge};d.map!==null&&d.map.dispose(),d.map=new _i(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new _i(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var h1={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function g1(e,t){let n=new function(){let t=!1,n=new hi,r=null,i=new hi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=h1[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new U(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=A>=1);let te=null,j={},M=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new hi().fromArray(M),ie=new hi().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(N(e.BLEND),f=!1);else if(f===!1&&(se(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(ce[n],ce[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function de(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function fe(t){t===0?N(e.CULL_FACE):(se(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function pe(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:N,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+O-1:te);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,j={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new U(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):Er(`canvas`)}function h(e,t,n){let r=1,i=le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?ir:ii.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&w(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t)}function C(t){let n=t.target;n.removeEventListener(`dispose`,C),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function w(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}let T=0;function E(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{j(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let D={[P]:e.REPEAT,[me]:e.CLAMP_TO_EDGE,[he]:e.MIRRORED_REPEAT},O={[ge]:e.NEAREST,[F]:e.NEAREST_MIPMAP_NEAREST,[_e]:e.NEAREST_MIPMAP_LINEAR,[I]:e.LINEAR,[L]:e.LINEAR_MIPMAP_NEAREST,[ve]:e.LINEAR_MIPMAP_LINEAR},k={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function A(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,D[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,D[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,D[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,O[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,O[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,k[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&w(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function j(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ee(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=ii.getPrimaries(ii.workingColorSpace),r=o.colorSpace===``?null:ii.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=ce(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);A(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===lt,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=te(n.start,r.width,4),c=te(t.start,r.width,4);n.start<=i+1&&a===c&&te(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=gp(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=gp(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=le(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=le(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function M(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=se(n);N(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=se(n);r&&N(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):N(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),E(i.depthTexture,0);let o=a.__webglTexture,c=se(i);if(i.depthTexture.format===1026)N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)N(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function ie(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?re(i.__webglFramebuffer[0],t):re(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ne(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ne(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ae=[],oe=[];function se(e){return Math.min(i.maxSamples,e.samples)}function N(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ii.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=T;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),T+=1,e},this.resetTextureUnits=function(){T=0},this.setTexture2D=E,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?j(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?j(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ee(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ii.getPrimaries(ii.workingColorSpace),r=o.colorSpace===``?null:ii.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ce(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(A(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&M(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ie(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&N(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),A(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)M(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else M(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),A(c,a),M(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),A(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)M(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else M(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&ie(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(N(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ae.length=0,oe.length=0,ae.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ae.push(l),oe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=M,this.useMultisampledRTT=N}function v1(e,t){return{convert:function(n,r=``){let i,a=ii.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,x1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cc({vertexShader:y1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new md(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S1=class extends ur{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=new tl;w.viewport=new hi;let T=new tl;T.viewport=new hi;let E=[w,T],D=new ap,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ll,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ll,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ll,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lt:ct,a=_.stencil?nt:we);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _i(d.textureWidth,d.textureHeight,{format:st,type:ye,depthTexture:new ud(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _i(f.framebufferWidth,f.framebufferHeight,{format:st,type:ye,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let j=new B,M=new B;function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;ne(D,i);for(let e=0;e<a.length;e++)ne(a[e],i);a.length===2?function(e,t,n){j.setFromMatrixPosition(t.matrixWorld),M.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(M),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new _p;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new tl,o.layers.enable(n),o.viewport=new hi,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new dd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},C1=new no,w1=new H;function T1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,C1.copy(o),C1.x*=-1,C1.y*=-1,C1.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(C1.y*=-1,C1.z*=-1),e.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(C1)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function E1(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var e0=class{constructor(e={}){let{canvas:t=function(){let e=Er(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=nr;let x=0,S=0,C=null,w=-1,T=null,E=new hi,D=new hi,O=null,k=new U(0),A=0,ee=t.width,te=t.height,j=1,M=null,ne=null,re=new hi(0,0,ee,te),ie=new hi(0,0,ee,te),ae=!1,oe=new cd,se=!1,N=!1,ce=new H,le=new B,ue=new hi,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return C===null?j:1}let P=n;function me(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),P===null){let t=`webgl2`;if((P=me(t,e))===null)throw me(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let he,ge,F,_e,I,L,be,xe,Se,Ce,we,Te,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;function ft(){he=new Sm(P),he.init(),lt=new v1(P,he),ge=new Ep(P,he,e,lt),F=new g1(P,he),ge.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),_e=new Tm(P),I=new t1,L=new _1(P,he,F,I,ge,lt,_e),be=new tm(y),xe=new xm(y),Se=new vp(P),ut=new wp(P,Se),Ce=new Cm(P,Se,_e,ut),we=new eh(P,Ce,Se,_e),ot=new Em(P,ge,L),rt=new em(I),Te=new e1(y,be,xe,he,ge,ut,rt),et=new T1(y,I),tt=new a1,nt=new d1(he),at=new Cp(y,be,xe,F,we,f,s),it=new m1(y,we,ge),dt=new E1(P,_e,ge,F),st=new Tp(P,he,_e),ct=new wm(P,he,_e),_e.programs=Te.programs,y.capabilities=ge,y.extensions=he,y.properties=I,y.renderLists=tt,y.shadowMap=it,y.state=F,y.info=_e}ft();let pt=new S1(y,P);function mt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function ht(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=_e.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ft(),_e.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function gt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Te.releaseProgram(e)}),e.isShaderMaterial&&Te.releaseShaderCache(e))})(e),I.remove(e)}(t)}function vt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tn(e,t,n),e.side=0,e.needsUpdate=!0,tn(e,t,n),e.side=2):tn(e,t,n)}this.xr=pt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&(j=e,this.setSize(ee,te,!1))},this.getSize=function(e){return e.set(ee,te)},this.setSize=function(e,n,r=!0){pt.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ee=e,te=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ee*j,te*j).floor()},this.setDrawingBufferSize=function(e,n,r){ee=e,te=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(re)},this.setViewport=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),F.viewport(E.copy(re).multiplyScalar(j).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),F.scissor(D.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){F.setScissorTest(ae=e)},this.setOpaqueSort=function(e){M=e},this.setTransparentSort=function(e){ne=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,P.clearBufferuiv(P.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,P.clearBufferiv(P.COLOR,0,m))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),at.dispose(),tt.dispose(),nt.dispose(),I.dispose(),be.dispose(),xe.dispose(),we.dispose(),ut.dispose(),dt.dispose(),Te.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),St.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=de);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=de),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rr,c=(r.isMeshStandardMaterial?xe:be).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=I.get(r),b=g.state.lights;if(se===!0&&(N===!0||e!==T)){let t=e===T&&r.id===w;rt.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=tn(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(F.useProgram(S.program)&&(O=D=E=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,le.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,L),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,L),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ot.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(P,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&et.refreshFogUniforms(A,a),et.refreshMaterialUniforms(A,r,j,te,g.state.transmissionRenderTarget[e.id]),a_.upload(P,nn(v),A,L)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a_.upload(P,nn(v),A,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,S),dt.bind(n,S)}}return S}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ce.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,_=st;if(c!==null&&(h=Se.get(c),(_=ct).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*pe()),_.setMode(P.LINES)):_.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*pe()),i.isLineSegments?_.setMode(P.LINES):i.isLineLoop?_.setMode(P.LINE_LOOP):_.setMode(P.LINE_STRIP)}else i.isPoints?_.setMode(P.POINTS):i.isSprite&&_.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)ti(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),_.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(he.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Se.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),g=nt.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];vt(a,n,e),r.add(a)}else vt(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new _p;function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&ue.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ce);let t=we.update(e),i=e.material;i.visible&&h.push(e,t,i,n,ue.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=we.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ue.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ue.copy(e.boundingSphere.center)),ue.applyMatrix4(e.matrixWorld).applyMatrix4(ce)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,ue.z,o)}}else i.visible&&h.push(e,t,i,n,ue.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),se===!0&&rt.setGlobalState(y.clippingPlanes,n),r&&F.viewport(E.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new _i(1,1,{generateMipmaps:!0,type:he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`)?Ee:ye,minFilter:ve,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ii.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),(A=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),fe&&at.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),se===!0&&rt.setGlobalState(y.clippingPlanes,r),Et(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),he.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,en(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function tn(e,t,n){t.isScene!==!0&&(t=de);let r=I.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Te.getParameters(e,i.state,a,t,n),c=Te.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?xe:be).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return rn(e,s),u}else s.uniforms=Te.getUniforms(e),e.onBeforeCompile(s,y),u=Te.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=rt.uniform),rn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function nn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?St.stop():St.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=nt.get(e,v.length),g.init(t),v.push(g),ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(ce,lr,t.reversedDepth),N=this.localClippingEnabled,se=rt.init(this.clippingPlanes,N),h=tt.get(e,_.length),h.init(),_.push(h),pt.enabled===!0&&pt.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,y.sortObjects)}Ct(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(M,ne),(fe=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&at.addToRenderList(h,e),this.info.render.frame++,se===!0&&rt.beginShadows();let n=g.state.shadowsArray;it.render(n,e,t),se===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)Tt(r,i,e,n[t]);fe&&at.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];wt(h,e,r,r.viewport)}}else i.length>0&&Tt(r,i,e,t),fe&&at.render(e),wt(h,e,t);C!==null&&S===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),ut.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],se===!0&&rt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let an=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=I.get(e);if(s.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(P.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(s.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(re).multiplyScalar(j).floor(),D.copy(ie).multiplyScalar(j).floor(),O=ae;if(n!==0&&(i=an),F.bindFramebuffer(P.FRAMEBUFFER,i)&&r&&F.drawBuffers(e,i),F.viewport(E),F.scissor(D),F.setScissorTest(O),a){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ge.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ge.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a))}finally{let e=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ge.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,lt.convert(l),lt.convert(u),0);let f=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,f);let p=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,p,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(d),P.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let on=P.createFramebuffer(),sn=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ti(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(P.UNPACK_ROW_LENGTH),b=P.getParameter(P.UNPACK_IMAGE_HEIGHT),x=P.getParameter(P.UNPACK_SKIP_PIXELS),S=P.getParameter(P.UNPACK_SKIP_ROWS),C=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,l),P.pixelStorei(P.UNPACK_SKIP_ROWS,u),P.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,on),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,sn);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(P.UNPACK_ROW_LENGTH,y),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(P.UNPACK_SKIP_PIXELS,x),P.pixelStorei(P.UNPACK_SKIP_ROWS,S),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,F.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ii._getDrawingBufferColorSpace(e),t.unpackColorSpace=ii._getUnpackColorSpace()}},t0={time:{value:0},wet:{value:.6},rain:{value:0},moss:{value:0},edge:{value:1},bounce:{value:new U(.1,.1,.12)}},n0={redlead:[`redlead`,2,.25,.9,0],steel:[`steel`,2,.85,.8,0],rust:[`rust`,1.5,.35,1,0],concrete:[`concrete`,2,0,.9,0],brick:[`brick`,2,0,1,0],planks:[`planks`,2,0,1,0],cobble:[`cobble`,2,0,1.2,0],stone:[`stone`,2,0,.9,0],canvas:[`canvas`,1.5,0,.8,0],plate:[`plate`,1,.8,1,0],corr:[`corr`,1.4,.7,1,0],plaster:[`plaster`,2,0,.8,0],belt:[`belt`,1,0,1,0],paint:[`steel`,2,.15,.5,.05],brass:[`steel`,1,1,.35,-.16],chrome:[`steel`,1,1,.25,-.25],wood:[`planks`,1.2,0,.7,0],rubber:[`belt`,1,0,.3,.05],cloth:[`canvas`,.7,0,.7,.05]},r0={},i0=new gf,a0=8;async function o0(e=`./`,t=1){let n=[...new Set(Object.values(n0).map(e=>e[0]))];await Promise.all(n.flatMap(t=>[`c`,`n`].map(n=>new Promise((r,i)=>{if(r0[t+n])return r();i0.load(`${e}tex/${t}_${n}.webp`,e=>{e.wrapS=e.wrapT=P,e.colorSpace=n===`c`?nr:``,e.anisotropy=a0,r0[t+n]=e,r()},void 0,i)}))))}var s0=e=>{a0=e,Object.values(r0).forEach(t=>{t.anisotropy=e})},c0=`float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,l0=new Map;function u0(e,t={}){let n=e+JSON.stringify(t);if(l0.has(n))return l0.get(n);if(e===`glow`){let e=new hs({color:0xffffff,vertexColors:!0,toneMapped:!0,fog:!1});return e.color.setScalar(t.k||3),l0.set(n,e),e}if(e===`glass`){let e=new bd({color:0x9fb4b8,roughness:.08,metalness:0,transparent:!0,opacity:.35,envMapIntensity:1.6,vertexColors:!0});return l0.set(n,e),e}let[r,i,a,o,s]=n0[e],c=new yd({color:0xffffff,vertexColors:!0,metalness:a,roughness:1});t.double&&(c.side=2);let l={tC:{value:r0[r+`c`]},tN:{value:r0[r+`n`]},uS:{value:1/i},uNs:{value:o},uRa:{value:s},uScroll:t.scroll||{value:0}};return c.userData.u=l,c.customProgramCacheKey=()=>`site`+(t.ground?`g`:``)+(t.scroll?`s`:``)+(t.sway?`w`:``)+(t.tint?`t`:``),c.onBeforeCompile=e=>{Object.assign(e.uniforms,l,{gT:t0.time,gWet:t0.wet,gRain:t0.rain,gMoss:t0.moss}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vOP;varying vec3 vON;varying vec3 vWN;varying vec3 vWPp;uniform float gT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOP=position;vON=normal;${t.sway?`float sw=color.g*0.;transformed.z+=sin(gT*1.7+position.x*.6+position.y*.4)*.10*clamp(uv.y,0.,1.);`:``}
#ifdef USE_INSTANCING
vWN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vWPp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vWN=normalize(mat3(modelMatrix)*normal);vWPp=(modelMatrix*vec4(transformed,1.)).xyz;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vOP;varying vec3 vON;varying vec3 vWN;varying vec3 vWPp;uniform sampler2D tC,tN;uniform float uS,uNs,uRa,gT,gWet,gRain,gMoss,uScroll;vec3 sN;float sR,sWet,sPud;${c0}
      vec4 tri(sampler2D t,vec3 p,vec3 w){vec4 c=vec4(0.);if(w.x>.01)c+=texture2D(t,p.zy)*w.x;if(w.y>.01)c+=texture2D(t,p.xz)*w.y;if(w.z>.01)c+=texture2D(t,p.xy)*w.z;return c;}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 bw=pow(abs(normalize(vON)),vec3(8.));bw/=bw.x+bw.y+bw.z;vec3 tp=vOP*uS;${t.scroll?`tp.x-=uScroll*uS;`:``}
      vec3 tc=tri(tC,tp,bw).rgb;vec4 nr=tri(tN,tp,bw);float mac=vn2(vOP.xy*.23+vOP.z*.31)*.6+vn2(vOP.xy*1.1+vOP.zx*.7)*.4;tc*=.80+.42*mac;
      vec3 nn=nr.xyz*2.-1.;vec3 sg=sign(vON);sN=vec3(0.);sN+=vec3(0.,nn.y,nn.x)*bw.x;sN+=vec3(nn.x,0.,nn.y)*bw.y;sN+=vec3(nn.x,nn.y,0.)*bw.z;sR=nr.b+uRa;
      float up=smoothstep(.35,.95,vWN.y);sWet=gWet*mix(.45,1.,up);sPud=0.;${t.ground?`sPud=up*gWet*smoothstep(.52,.66,vn2(vWPp.xz*.42)+.12*vn2(vWPp.xz*2.3));`:`sPud=up*gWet*.55*smoothstep(.60,.80,vn2(vWPp.xz*.9+3.)*.8+.2*vn2(vWPp.xz*4.));`}
      if(gMoss>.01){float ms=smoothstep(.50,.72,vn2(vOP.xz*1.3+vOP.y)*.55+vn2(vOP.xy*3.1+vOP.z*2.)*.45+up*.10-(1.-gMoss)*.35)*max(up,.30*step(vWN.y,.35));vec3 mc=mix(vec3(.035,.075,.018),vec3(.13,.21,.05),vn2(vOP.xz*26.+vOP.y*21.));tc=mix(tc,mc,ms);sR=mix(sR,.98,ms);sWet*=1.-ms*.8;sPud*=1.-ms;}
      tc*=mix(1.,.60,sWet*.85);tc*=mix(1.,.62,sPud);diffuseColor.rgb*=tc;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(sR,.04,1.);roughnessFactor=mix(roughnessFactor,roughnessFactor*.42,sWet);roughnessFactor=mix(roughnessFactor,.035,sPud);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=metalness*(1.-sPud*.6);`).replace(`#include <normal_fragment_maps>`,`vec3 pn=sN*uNs*(1.-sPud*.93);${t.ground?`if(sPud>.02&&gRain>.01){vec2 rq=vWPp.xz*2.6;vec2 ri=floor(rq);float ph=h21(ri);vec2 rc=fract(rq)-.5-(vec2(h21(ri+7.),h21(ri+3.))-.5)*.5;float rt=fract(gT*1.4+ph);float rd=length(rc);float rg=sin((rd-rt*.5)*46.)*smoothstep(.08,.0,abs(rd-rt*.5))*(1.-rt);pn+=vec3(rc.x,0.,rc.y)*rg*2.2*sPud*gRain;}`:``} normal=normalize(normal+(viewMatrix*vec4(pn,0.)).xyz);`)},l0.set(n,c),c}var d0=new Map,f0=(e,t)=>(d0.has(e)||d0.set(e,t()),d0.get(e)),p0=new H,m0=new H,h0=new V,g0=new B,_0=new xr,v0=new no;new B(1,1,1);var y0=new U,b0=class{constructor(e=0){this.b=new Map,this.st=[new H],this.cell=e,this.count=0}push(e=0,t=0,n=0,r=0,i=0,a=0,o=1){return p0.compose(g0.set(e,t,n),_0.setFromEuler(v0.set(r,i,a)),new B(o,o,o)),this.st.push(this.st[this.st.length-1].clone().multiply(p0)),this}pop(){return this.st.pop(),this}add(e,t,n,r,i,a=0,o=0,s=0,c=0xffffff,l=1,u=1,d=1){p0.compose(g0.set(n,r,i),_0.setFromEuler(v0.set(a,o,s)),new B(l,u,d)),m0.multiplyMatrices(this.st[this.st.length-1],p0),h0.getNormalMatrix(m0);let f=this.cell?`${typeof e==`string`?e:e.id}|${Math.floor(m0.elements[12]/this.cell)}|${Math.floor(m0.elements[13]/this.cell)}`:typeof e==`string`?e:e.id,p=this.b.get(f);p||this.b.set(f,p={m:e,p:[],n:[],c:[],i:[],v:0});let m=t.attributes.position,h=t.attributes.normal,g=t.index;y0.set(c);let _=m0.elements,v=h0.elements,y=m0.determinant()<0;for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getY(e),r=m.getZ(e),i=h.getX(e),a=h.getY(e),o=h.getZ(e);p.p.push(_[0]*t+_[4]*n+_[8]*r+_[12],_[1]*t+_[5]*n+_[9]*r+_[13],_[2]*t+_[6]*n+_[10]*r+_[14]);let s=v[0]*i+v[3]*a+v[6]*o,c=v[1]*i+v[4]*a+v[7]*o,l=v[2]*i+v[5]*a+v[8]*o,u=1/(Math.hypot(s,c,l)||1);p.n.push(s*u,c*u,l*u),p.c.push(y0.r,y0.g,y0.b)}let b=g?g.count:m.count;for(let e=0;e<b;e+=3){let t=g?g.getX(e):e,n=g?g.getX(e+1):e+1,r=g?g.getX(e+2):e+2;y?p.i.push(p.v+t,p.v+r,p.v+n):p.i.push(p.v+t,p.v+n,p.v+r)}return p.v+=m.count,this}box(e,t,n,r,i,a,o,s,c,l,u,d=.018){let f=f0(`b${i.toFixed(3)},${a.toFixed(3)},${o.toFixed(3)},${d}`,()=>function(e,t,n,r){r=Math.min(r,e*.45,t*.45,n*.45);let i=[],a=[],o=e/2,s=t/2,c=n/2,l=(e,t,n)=>{let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[r[1]*o[2]-r[2]*o[1],r[2]*o[0]-r[0]*o[2],r[0]*o[1]-r[1]*o[0]],c=[e[0]+t[0]+n[0],e[1]+t[1]+n[1],e[2]+t[2]+n[2]],l=Math.hypot(...s)||1;(s=s.map(e=>e/l))[0]*c[0]+s[1]*c[1]+s[2]*c[2]<0&&(s=s.map(e=>-e),[t,n]=[n,t]),i.push(...e,...t,...n),a.push(...s,...s,...s)},u=(e,t,n,r)=>{l(e,t,n),l(e,n,r)},d=(e,t,n)=>[e*o,t*(s-r),n*(c-r)],f=(e,t,n)=>[t*(o-r),e*s,n*(c-r)],p=(e,t,n)=>[t*(o-r),n*(s-r),e*c];for(let e of[1,-1])u(d(e,1,1),d(e,1,-1),d(e,-1,-1),d(e,-1,1)),u(f(e,1,1),f(e,1,-1),f(e,-1,-1),f(e,-1,1)),u(p(e,1,1),p(e,1,-1),p(e,-1,-1),p(e,-1,1));for(let e of[1,-1])for(let t of[1,-1]){u(d(e,t,1),d(e,t,-1),f(t,e,-1),f(t,e,1)),u(d(e,1,t),d(e,-1,t),p(t,e,-1),p(t,e,1)),u(f(e,1,t),f(e,-1,t),p(t,-1,e),p(t,1,e));for(let n of[1,-1])l(d(e,t,n),f(t,e,n),p(n,e,t))}let m=new rc;return m.setAttribute(`position`,new Ss(i,3)),m.setAttribute(`normal`,new Ss(a,3)),m}(i,a,o,d));return this.add(e,f,t,n,r,c,l,u,s)}cyl(e,t,n,r,i,a,o,s=0,c=0,l=0,u=i,d=16){return this.add(e,f0(`c${i},${u},${a.toFixed(3)},${d}`,()=>new fd(u,i,a,d,1)),t,n,r,s,c,l,o)}tube(e,t,n,r,i,a,o,s=0,c=0,l=0,u=.05,d=24){let f=i-u;return this.add(e,f0(`t${i},${a},${u}`,()=>new pd([[f,-a/2],[i,-a/2],[i,-a/2],[i,a/2],[i,a/2],[f,a/2],[f,a/2],[f,-a/2]].map(e=>new z(...e)),d)),t,n,r,s,c,l,o)}sph(e,t,n,r,i,a,o=1,s=16,c=1,l=1){return this.add(e,f0(`s${s}`,()=>new gd(1,s,Math.max(6,s/2))),t,n,r,0,0,0,a,i*c,i*o,i*l)}dome(e,t,n,r,i,a,o=0,s=0,c=0,l=8){return this.add(e,f0(`d${l}`,()=>new gd(1,l,4,0,Math.PI*2,0,Math.PI/2)),t,n,r,o,s,c,a,i,i*.7,i)}tor(e,t,n,r,i,a,o,s=0,c=0,l=0,u=6.2832,d=28){return this.add(e,f0(`o${i},${a},${u},${d}`,()=>new _d(i,a,8,d,u)),t,n,r,s,c,l,o)}lathe(e,t,n,r,i,a,o=24,s=0,c=0,l=0){return this.add(e,f0(`l`+i.join()+o,()=>new pd(i.map(e=>new z(...e)),o)),t,n,r,s,c,l,a)}line(e,t,n,r,i,a=8){let o=new B(n[0]-t[0],n[1]-t[1],n[2]-t[2]),s=o.length();_0.setFromUnitVectors(new B(0,1,0),o.normalize());let c=new no().setFromQuaternion(_0);return this.add(e,f0(`u${a}`,()=>new fd(1,1,1,a,1)),(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2,c.x,c.y,c.z,i,r,s,r)}chain(e,t,n,r,i=9080982){let a=Math.max(2,Math.round((n-t)/.17));for(let o=0;o<a;o++)this.add(`steel`,f0(`ch`,()=>new _d(.062,.02,5,9)),e,t+(o+.5)/a*(n-t),r,0,o%2*1.57,0,i,.8,1.45,1);return this}rope(e,t,n,r){for(let i=0;i<t.length-1;i++)this.line(e,t[i],t[i+1],n,r,6);return this}rivets(e,t,n,r,i,a,o,s=1){let c=Math.max(1,Math.round((t-e)/i));for(let i=0;i<=c;i++)this.dome(`steel`,e+(t-e)*i/c,n,r,a,o,s>0?Math.PI/2:-Math.PI/2,0,0,7);return this}ibeam(e,t,n,r,i,a,o,s,c=0,l=0,u=0){return this.push(t,n,r,c,l,u),this.box(e,0,a/2-.03,0,i,.06,o,s),this.box(e,0,-a/2+.03,0,i,.06,o,s),this.box(e,0,0,0,i,a-.1,.05,s),this.pop(),this}lattice(e,t,n,r,i,a,o,s=a){for(let[c,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.box(e,t+c*a/2,(n+r)/2,i+l*s/2,.1,r-n,.1,o);let c=Math.max(1,Math.round((r-n)/(a*1.1))),l=(r-n)/c;for(let r=0;r<c;r++){let c=n+r*l,u=c+l,d=r%2?1:-1;for(let n of[1,-1])this.line(e,[t-d*a/2,c,i+n*s/2],[t+d*a/2,u,i+n*s/2],.028,o,5),this.line(e,[t+n*a/2,c,i-d*s/2],[t+n*a/2,u,i+d*s/2],.028,o,5);this.box(e,t,u,i+s/2,a,.07,.05,o)}return this}bake(e={}){let t=new sl;for(let n of this.b.values()){if(!n.v)continue;let r=new rc;r.setAttribute(`position`,new Ss(n.p,3)),r.setAttribute(`normal`,new Ss(n.n,3)),r.setAttribute(`color`,new Ss(n.c,3)),r.setIndex(n.v>65535?new xs(n.i,1):new bs(n.i,1));let i=typeof n.m==`string`?u0(n.m):n.m,a=new W(r,i),o=i.isMeshBasicMaterial;a.castShadow=!o&&e.cast!==!1,a.receiveShadow=!o,t.add(a),this.count+=n.i.length/3}return this.b.clear(),t}},q=e=>{let t=new b0;return e(t),t.bake()},x0=null,S0=null,C0=B,w0=xr;async function T0(e=`./`){if(x0)return;let[t,n]=await Promise.all([fetch(e+`data/plush.bin`).then(e=>{if(!e.ok)throw Error(`plush `+e.status);return e.arrayBuffer()}),fetch(e+`data/motion.json`).then(e=>e.json())]);{let e=t,r=n,i=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i)));a.buf=e,a.off=4+i,x0=a,S0=r;for(let e of Object.values(r.clips))e.q=Float32Array.from(e.q),e.hp=Float32Array.from(e.hp)}}var E0=new Uint16Array(256).map((e,t)=>Math.round((t/255)**2.2*65535)),ev=new Map,tv=`float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);} float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`,nv={uWet:{value:.35},uRim:{value:new U(1,.95,.88)}};function rv(e,t){let n=new yd({vertexColors:!0,roughness:.96,metalness:0,envMapIntensity:.9});n.customProgramCacheKey=()=>`fur`+ +(e>0);let r={uH:{value:e/t},uLag:{value:new C0},...nv};return n.userData.u=r,e&&(n.side=0),n.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float fur;varying vec3 vRest;varying float vFur;uniform float uH;uniform vec3 uLag;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest=position;vFur=fur;`).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
#ifdef USE_SKINNING
vec3 nn=normalize(objectNormal);float hh=uH*fur;transformed+=nn*hh+(vec3(0.,-.35,0.)+uLag)*hh*uH*.9;
#endif`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest;varying float vFur;uniform float uH;uniform float uWet;uniform vec3 uRim;${tv}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 rp=vRest*230.;rp.xz+=uH*vec2(vn(vRest*22.)-.5,vn(vRest*22.+9.)-.5)*5.;vec3 ci=floor(rp);float rr=h31(ci);${e?`if(vFur<.0008)discard;vec3 cf=fract(rp)-.5;float dd=length(cf);float ln=.45+.55*rr*(.6+.8*vn(vRest*30.));if(uH>ln||dd>.62*(1.-uH/ln*.75))discard;`:``}
      float clump=vn(vRest*34.);diffuseColor.rgb*=mix(.42,1.12,${e?`pow(uH,.55)`:`smoothstep(.004,.0,vFur)*.8+.0`})*(.78+.34*rr)*(.86+.26*clump);diffuseColor.rgb*=1.-uWet*.25;`).replace(`#include <opaque_fragment>`,`float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=fr*uRim*diffuseColor.rgb*${e?`.55*uH`:`.1`}*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*2.;
#include <opaque_fragment>`)},n}var iv={denim:[.86,0,520,.3,1],canvas:[.92,0,300,.28,2],cotton:[.85,0,380,.18,2],wool:[.97,0,190,.32,3],felt:[.98,0,240,.25,3],leather:[.62,0,150,.12,3],yarn:[.95,0,160,.5,1],horn:[.6,0,60,.3,3],thread:[.8,0,700,.3,1],gloss:[.12,0,1,0,0],brass:[.28,1,90,.12,3]},av=new Map,ov=new w0,sv=new w0,cv=new C0,lv=new C0,uv=new no,dv=.15,fv=class{constructor(e,{shells:t=14,shadow:n=!0}={}){let r=x0.toys.find(t=>t.name===e);this.name=e,this.root=new sl,this.body=new sl,this.root.add(this.body),this.bones={};let i=[];for(let[e,t]of Object.entries(x0.joints)){let n=new mu;n.name=e;let r=x0.parents[e];n.position.fromArray(t),r?(n.position.sub(cv.fromArray(x0.joints[r])),this.bones[r].add(n)):this.body.add(n),this.bones[e]=n,n.userData.rest=n.position.clone(),i.push(n)}this.body.updateMatrixWorld(!0),this.skel=new vu(i),this.furs=[],this.meshes=[],r.mats.forEach((e,i)=>{let a=function(e,t){let n=e.name+t;if(ev.has(n))return ev.get(n);let r=e.mats[t],i=x0.off+e.at+r.at,a=x0.buf,o=r.v,s=new rc,c=i,l=e=>{let t=a.slice(c,c+e);return c+=e,t},u=new Uint16Array(l(o*8)),d=new Int8Array(l(o*4)),f=new Uint8Array(l(o*4)),p=new Uint8Array(l(o*4)),m=new Uint8Array(l(o*4)),h=new Uint32Array(l(r.t*12)),g=new Float32Array(o*3),_=new Uint16Array(o*3),v=new Float32Array(o);for(let e=0;e<o;e++){g[e*3]=u[e*4]/65535*3-1,g[e*3+1]=u[e*4+1]/65535*3-.2,g[e*3+2]=u[e*4+2]/65535*3-1;for(let t=0;t<3;t++)_[e*3+t]=E0[f[e*4+t]];v[e]=f[e*4+3]/255*.06}return s.setAttribute(`position`,new ys(g,3)),s.setAttribute(`normal`,new ys(d,4,!0)),s.setAttribute(`color`,new ys(_,3,!0)),s.setAttribute(`fur`,new ys(v,1)),s.setAttribute(`skinIndex`,new ys(p,4)),s.setAttribute(`skinWeight`,new ys(m,4,!0)),s.setIndex(new ys(h,1)),s.boundingSphere=new da(new C0(0,.8,0),1.6),ev.set(n,s),s}(r,i),o=(e,t)=>{let r=new pu(a,e);return r.frustumCulled=!1,r.castShadow=n&&!t,r.receiveShadow=!0,r.bind(this.skel,new H),this.body.add(r),this.meshes.push(r),r};if(e.mat===`fur`){o(rv(0,1),0);for(let e=1;e<=t;e++){let n=o(rv(e,t),e);n.renderOrder=e,this.furs.push(n)}}else o(function(e){if(av.has(e))return av.get(e);let[t,n,r,i,a]=iv[e]||iv.cotton,o=new yd({vertexColors:!0,roughness:t,metalness:n,envMapIntensity:e===`gloss`?.45:1,shadowSide:0});o.customProgramCacheKey=()=>`cloth`+a;let s={uF:{value:r},uA:{value:i}};return o.onBeforeCompile=e=>{Object.assign(e.uniforms,s,nv),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest;uniform float uF,uA,uWet;uniform vec3 uRim;${tv}
float weave(vec3 p){vec3 q=p*uF;float fd=1.-smoothstep(.35,1.6,length(fwidth(q)));${a===1?`float t=q.x+q.y+q.z*.7;return .5+fd*.35*sin(t*2.6)+.3*(vn(q*.5)-.5)+.4*(vn(q*.08)-.5);`:a===2?`return .5+fd*.22*(sin(q.x*2.6)*sin(q.y*2.6)+sin(q.z*2.6)*.5)+.35*(vn(q*.12)-.5);`:`return mix(.5,vn(q),fd)*.6+vn(q*.35)*.4;`}}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float wv=weave(vRest);float ao=vn(vRest*14.);diffuseColor.rgb*=1.+uA*1.5*(wv-.5)+.22*(ao-.5);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(wv-.5)*.25-uWet*.12,.05,1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${a?`vec3 dpx=dFdx(vViewPosition),dpy=dFdy(vViewPosition);float hx=dFdx(wv),hy=dFdy(wv);vec3 rx=cross(dpy,normal),ry=cross(normal,dpx);float dt=dot(dpx,rx);normal=normalize(abs(dt)*normal-sign(dt)*(hx*rx+hy*ry)*uA*.004);`:``}`)},av.set(e,o),o}(e.mat),0)}),this.lids=[];let a=r.eyes;a.p.forEach((t,n)=>{let r=new sl,i=cv.fromArray(a.n[n]).normalize().clone();r.position.fromArray(t).sub(lv.fromArray(x0.joints.head)),i.z+=.5,i.normalize(),r.quaternion.setFromUnitVectors(new C0(0,0,1),i);let o=new W(vv,Sv);o.scale.set(a.r,a.r,a.r*.62),o.castShadow=!0;let s=new W(yv,Cv);s.scale.setScalar(a.r);let c=new W(bv,wv);c.position.set(-a.r*.3+0,a.r*.34,a.r*.52),c.scale.setScalar(a.r*.2);let l=new W(xv,new yd({color:Tv[e]||0xd4622a,roughness:.95}));l.scale.set(a.r*1.16,a.r*1.16,a.r*.8),r.add(o,s,c,l),this.bones.head.add(r),this.lids.push(l)}),this.clip=`idle`,this.t=Math.random()*3,this.prev=null,this.pt=0,this.f=1,this.blink=1+Math.random()*3,this.tail=[0,1,2,3].map(()=>new C0),this.ear=[new C0,new C0],this.lastPos=new C0,this.vel=new C0,this.look=new C0,this.squash=1,this.sv=0,this.lid=1,this.rate=1,this.hold=!1,this.first=!0}setShells(e){this.furs.forEach((t,n)=>{t.visible=n<e||e>=this.furs.length})}play(e,t=dv,n=!1){(this.clip!==e||n)&&(this.prev=this.clip,this.pt=this.t,this.f=0,this.fd=t,this.clip=e,this.t=0)}sample(e,t,n){let r=S0.clips[e]||S0.clips.idle,i=(pv.has(e)?Math.min(t,r.dur-.001):(t%r.dur+r.dur)%r.dur)/r.dur*(r.n-1),a=Math.floor(i),o=i-a,s=Math.min(a+1,r.n-1),c=S0.bones.length;for(let e=0;e<c;e++){let t=n[e];t.fromArray(r.q,(a*c+e)*4),ov.fromArray(r.q,(s*c+e)*4),t.slerp(ov,o)}return n.hip.set(r.hp[a*3],r.hp[a*3+1],r.hp[a*3+2]).lerp(cv.set(r.hp[s*3],r.hp[s*3+1],r.hp[s*3+2]),o),n}update(e,t={}){this.t+=e*this.rate,this.f=Math.min(1,this.f+e/(this.fd||dv));let n=gv,r=_v;if(this.sample(this.clip,this.t,n),this.f<1&&this.prev){this.sample(this.prev,this.pt+0,r);let e=this.f*this.f*(3-2*this.f);for(let t=0;t<n.length;t++)n[t].copy(r[t].slerp(n[t],e));n.hip.lerp(r.hip,1-e)}S0.bones.forEach((e,t)=>this.bones[e].quaternion.copy(n[t]));let i=this.bones.hips;if(i.position.copy(i.userData.rest),i.position.y+=n.hip.y*.5*!mv.has(this.clip),i.position.z+=mv.has(this.clip)?0:n.hip.z*.5*.4,t.twist&&this.bones.chest.quaternion.multiply(ov.setFromAxisAngle(cv.set(0,1,0),t.twist)),this.bones.head.quaternion.multiply(ov.setFromEuler(uv.set(-this.look.y,this.look.x,0))),this.body.position.y=0,this.body.updateMatrixWorld(!0),t.ground!==!1&&!mv.has(this.clip)){let e=9;for(let t of[`footL`,`footR`]){let n=this.bones[t];for(let[t,r]of[[-.11,.12],[-.11,-.05]])cv.set(0,t,r),n.localToWorld(cv),this.root.worldToLocal(cv),e=Math.min(e,cv.y)}this.body.position.y=-e+.005}this.sv+=(1-this.squash)*420*e-this.sv*17*e,this.squash+=this.sv*e;let a=br.clamp(this.squash,.7,1.3);this.body.scale.set(1/Math.sqrt(a),a,1/Math.sqrt(a)),this.root.getWorldPosition(lv),(this.first||e===0)&&(this.lastPos.copy(lv),this.first=!1);let o=this.root.getWorldQuaternion(sv).clone().invert();e>0&&(cv.copy(lv).sub(this.lastPos).divideScalar(e),cv.lengthSq()>900&&cv.set(0,0,0),this.vel.lerp(cv,Math.min(1,e*14))),this.lastPos.copy(lv);let s=cv.copy(this.vel).applyQuaternion(o);performance.now()/1e3+this.blink*0,this.time=(this.time||0)+e;let c=this.time,l=br.clamp(-s.z*.085,-.9,.9),u=br.clamp(-s.y*.05,-.8,.8),d=Math.min(1,Math.abs(s.z)/5);for(let t=0;t<4;t++){let n=this.tail[t],r=this.bones[`tail`+t],i=(t===0?.15:0)+u*(.35+t*.12)-l*.12*(t+1)*.6+Math.sin(c*2.2-t*.8)*.06,a=Math.sin(c*(1.7+d*9)-t*.9)*(.13+d*.12);n.x+=(i-n.x)*Math.min(1,e*(13-t*2)),n.y+=(a-n.y)*Math.min(1,e*(13-t*2)),r.quaternion.setFromEuler(uv.set(n.x,n.y,0))}[`earL`,`earR`].forEach((t,n)=>{let r=this.ear[n],i=l*.5+u*.5+(Math.sin(c*1.3+n*2)>.985?.25:0),a=(n?1:-1)*u*.35;r.x+=(i-r.x)*Math.min(1,e*12),r.z+=(a-r.z)*Math.min(1,e*12),this.bones[t].quaternion.setFromEuler(uv.set(r.x,0,r.z))}),this.blink-=e,this.blink<-.14&&(this.blink=1.5+c*7.3%3.2);let f=t.shut?1:+(this.blink<0);this.lid+=(f-this.lid)*Math.min(1,e*34),this.lids.forEach(e=>{e.rotation.x=-1.65+this.lid*1.65,e.visible=this.lid>.04});for(let e of this.furs)e.material.userData.u.uLag.value.set(0,br.clamp(-s.y*.07,-1,1),br.clamp(-s.z*.09,-1,1))}bounce(e){this.squash=e,this.sv=0}},pv=new Set([`jumpStart`,`land`,`runJump`,`fall`,`hit`,`pick`,`point`,`slide`]),mv=new Set([`climb`,`air`,`runJump`,`hang`,`fall`]),hv=()=>{let e=Array.from({length:16},()=>new w0);return e.hip=new C0,e},gv=hv(),_v=hv(),vv=new gd(1,28,20),yv=new _d(1.02,.1,8,28),bv=new gd(1,10,8),xv=new gd(1,24,12,0,Math.PI*2,0,Math.PI/2),Sv=new bd({envMapIntensity:.55,color:1182215,roughness:.08,clearcoat:1,clearcoatRoughness:.03}),Cv=new yd({color:2759186,roughness:.5}),wv=new hs({color:0xffffff}),Tv={nell:0xb24e1e,otis:2894378,barnaby:8808538,joss:6963750,mags:0xc6baa8,ivo:2829360,bea:9337972,dov:5916732,adair:0xe2d4ae,lunt:0xd8c8a6,rosa:3288111,davy:0xc49456,quill:0xb8946c},Ev={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ey=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ty=new tp(-1,1,1,-1,0,1),ny=new class extends rc{constructor(){super(),this.setAttribute(`position`,new Ss([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Ss([0,2,0,0,2,0],2))}},ry=class{constructor(e){this._mesh=new W(ny,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},iy=class extends ey{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cc?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bc.clone(e.uniforms),this.material=new Cc({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ry(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ay=class extends ey{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},oy=class extends ey{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},sy=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ee}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iy(Ev),this.copyPass.material.blending=0,this.clock=new op}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ay!==void 0&&(r instanceof ay?n=!0:r instanceof oy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},cy=class extends ey{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ly={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},uy=class e extends ey{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(i,a,{type:Ee}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new _i(i,a,{type:Ee});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new _i(i,a,{type:Ee});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=ly;this.highPassUniforms=bc.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cc({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bc.clone(Ev.uniforms),this.blendMaterial=new Cc({uniforms:this.copyUniforms,vertexShader:Ev.vertexShader,fragmentShader:Ev.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new hs,this._fsQuad=new ry(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Cc({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Cc({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};uy.BlurDirectionX=new z(1,0),uy.BlurDirectionY=new z(0,1);var dy={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},fy=class extends ey{constructor(){super(),this.uniforms=bc.clone(dy.uniforms),this.material=new vd({name:dy.name,uniforms:this.uniforms,vertexShader:dy.vertexShader,fragmentShader:dy.fragmentShader}),this._fsQuad=new ry(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ii.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},py={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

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

		}`},my={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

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

		}`},hy={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new z(1/1024,1/512)}},vertexShader:`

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

		}`},gy=class extends ey{constructor(){super(),this._edgesRT=new _i(1,1,{depthBuffer:!1,type:Ee}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new _i(1,1,{depthBuffer:!1,type:Ee}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new mi,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=I,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new mi,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=ge,this._searchTexture.minFilter=ge,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=bc.clone(py.uniforms),this._materialEdges=new Cc({defines:Object.assign({},py.defines),uniforms:this._uniformsEdges,vertexShader:py.vertexShader,fragmentShader:py.fragmentShader}),this._uniformsWeights=bc.clone(my.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Cc({defines:Object.assign({},my.defines),uniforms:this._uniformsWeights,vertexShader:my.vertexShader,fragmentShader:my.fragmentShader}),this._uniformsBlend=bc.clone(hy.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Cc({uniforms:this._uniformsBlend,vertexShader:hy.vertexShader,fragmentShader:hy.fragmentShader}),this._fsQuad=new ry(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear()),this._fsQuad.render(e)}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},_y={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new z},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new H},cameraProjectionMatrixInverse:{value:new H},cameraWorldMatrix:{value:new H},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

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
		}`},vy={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},yy={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function by(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=function(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new B(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new hu(i,t,t);return a.wrapS=P,a.wrapT=P,a.needsUpdate=!0,a}var xy={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Sy(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new z},cameraProjectionMatrixInverse:{value:new H},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Sy(e,t,n){let r=function(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new B(Math.cos(a),Math.sin(a),o))}return r}(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}var Cy=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):(g>=v?(y=1,x=b=0,S=1):(b=y=0,S=x=1),C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,j=v-1+3*d,M=c&255,ne=l&255,re=u&255,ie=this.perm[M+this.perm[ne+this.perm[re]]]%12,ae=this.perm[M+y+this.perm[ne+b+this.perm[re+x]]]%12,oe=this.perm[M+S+this.perm[ne+C+this.perm[re+w]]]%12,se=this.perm[M+1+this.perm[ne+1+this.perm[re+1]]]%12,N=.6-g*g-_*_-v*v;N<0?r=0:(N*=N,r=N*N*this._dot3(this.grad3[ie],g,_,v));let ce=.6-T*T-E*E-D*D;ce<0?i=0:(ce*=ce,i=ce*ce*this._dot3(this.grad3[ae],T,E,D));let le=.6-O*O-k*k-A*A;le<0?a=0:(le*=le,a=le*le*this._dot3(this.grad3[oe],O,k,A));let ue=.6-ee*ee-te*te-j*j;return ue<0?o=0:(ue*=ue,o=ue*ue*this._dot3(this.grad3[se],ee,te,j)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,j=+(E>D),M=O+k+A+ee+te+j,ne=+(a[M][0]>=3),re=+(a[M][1]>=3),ie=+(a[M][2]>=3),ae=+(a[M][3]>=3),oe=+(a[M][0]>=2),se=+(a[M][1]>=2),N=+(a[M][2]>=2),ce=+(a[M][3]>=2),le=+(a[M][0]>=1),ue=+(a[M][1]>=1),de=+(a[M][2]>=1),fe=+(a[M][3]>=1),pe=w-ne+c,P=T-re+c,me=E-ie+c,he=D-ae+c,ge=w-oe+2*c,F=T-se+2*c,_e=E-N+2*c,I=D-ce+2*c,L=w-le+3*c,ve=T-ue+3*c,ye=E-de+3*c,be=D-fe+3*c,xe=w-1+4*c,Se=T-1+4*c,Ce=E-1+4*c,we=D-1+4*c,Te=h&255,Ee=g&255,et=_&255,tt=v&255,nt=o[Te+o[Ee+o[et+o[tt]]]]%32,rt=o[Te+ne+o[Ee+re+o[et+ie+o[tt+ae]]]]%32,it=o[Te+oe+o[Ee+se+o[et+N+o[tt+ce]]]]%32,at=o[Te+le+o[Ee+ue+o[et+de+o[tt+fe]]]]%32,ot=o[Te+1+o[Ee+1+o[et+1+o[tt+1]]]]%32,st=.6-w*w-T*T-E*E-D*D;st<0?l=0:(st*=st,l=st*st*this._dot4(i[nt],w,T,E,D));let ct=.6-pe*pe-P*P-me*me-he*he;ct<0?u=0:(ct*=ct,u=ct*ct*this._dot4(i[rt],pe,P,me,he));let lt=.6-ge*ge-F*F-_e*_e-I*I;lt<0?d=0:(lt*=lt,d=lt*lt*this._dot4(i[it],ge,F,_e,I));let ut=.6-L*L-ve*ve-ye*ye-be*be;ut<0?f=0:(ut*=ut,f=ut*ut*this._dot4(i[at],L,ve,ye,be));let dt=.6-xe*xe-Se*Se-Ce*Ce-we*we;return dt<0?p=0:(dt*=dt,p=dt*dt*this._dot4(i[ot],xe,Se,Ce,we)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},wy=class e extends ey{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=by(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new _i(this.width,this.height,{type:Ee}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Cc({defines:Object.assign({},_y.defines),uniforms:bc.clone(_y.uniforms),vertexShader:_y.vertexShader,fragmentShader:_y.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xd,this.normalMaterial.blending=0,this.pdMaterial=new Cc({defines:Object.assign({},xy.defines),uniforms:bc.clone(xy.uniforms),vertexShader:xy.vertexShader,fragmentShader:xy.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Cc({defines:Object.assign({},vy.defines),uniforms:bc.clone(vy.uniforms),vertexShader:vy.vertexShader,fragmentShader:vy.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Cc({uniforms:bc.clone(Ev.uniforms),vertexShader:Ev.vertexShader,fragmentShader:Ev.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new Cc({uniforms:bc.clone(yy.uniforms),vertexShader:yy.vertexShader,fragmentShader:yy.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new ry(null),this._originalClearColor=new U,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new ud,this.depthTexture.format=lt,this.depthTexture.type=nt,this.normalRenderTarget=new _i(this.width,this.height,{minFilter:ge,magFilter:ge,type:Ee,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Sy(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Cy,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new hu(r,e,e,st,ye);return i.wrapS=P,i.wrapT=P,i.needsUpdate=!0,i}};wy.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ty=e=>new U(e),Ey={1:{name:`Street Hoarding`,top:`#070d1c`,mid:`#1a2740`,low:`#4a4350`,glow:`#e08a4a`,sun:[-.5,.55,.65],sunC:`#9db8e6`,sunI:1.15,hemi:[`#38507c`,`#3a2a22`,.75],fog:`#1d2536`,fogD:.011,wet:.95,rain:1,exp:1.32,lamp:`#ffb765`,stars:.15,cloud:.75,win:.42,moss:.35,cityY:-3,env:.75},2:{name:`Tenth Floor`,top:`#4a7bb0`,mid:`#e0a878`,low:`#ffcf8a`,glow:`#ffd9a0`,sun:[-.72,.42,.55],sunC:`#ffc27a`,sunI:4.3,hemi:[`#a8b8d8`,`#8a6a4a`,.9],fog:`#d8a27a`,fogD:.006,wet:.12,rain:0,exp:.98,lamp:`#ffd08a`,stars:0,cloud:.35,win:.05,moss:0,cityY:-42,env:.9},3:{name:`Crane Deck`,top:`#3f86a8`,mid:`#9fd0d6`,low:`#e2f0e6`,glow:`#fff6dc`,sun:[.45,.8,.5],sunC:`#fff2d8`,sunI:3.9,hemi:[`#bfe4ee`,`#4f8a8a`,1.05],fog:`#a9d0d4`,fogD:.0065,wet:.45,rain:0,exp:.95,lamp:`#fff0c8`,stars:0,cloud:.55,win:0,moss:.12,cityY:-30,sea:1,env:1},4:{name:`Spire`,top:`#0d1738`,mid:`#2c3f78`,low:`#7a6a98`,glow:`#c08ab0`,sun:[.55,.5,.65],sunC:`#a9b9f0`,sunI:1.55,hemi:[`#5468a8`,`#5a4560`,.95],fog:`#2f3c6a`,fogD:.0085,wet:.35,rain:0,exp:1.25,lamp:`#ffc878`,stars:.8,cloud:.3,win:.55,moss:.1,cityY:-55,env:.9},5:{name:`Storm Top`,top:`#31416e`,mid:`#c0708a`,low:`#ffb07a`,glow:`#ffd6a0`,sun:[.75,.28,.6],sunC:`#ffb083`,sunI:3.6,hemi:[`#8a94c8`,`#a0607a`,.9],fog:`#c08a96`,fogD:.0075,wet:.7,rain:.45,exp:1,lamp:`#ffd9a0`,stars:.1,cloud:.8,win:.1,moss:0,cityY:-70,cloudsea:1,env:.95},6:{name:`After Hours`,top:`#05060d`,mid:`#141c38`,low:`#2f3f5a`,glow:`#6fa0c0`,sun:[-.3,.8,.55],sunC:`#b8d0ff`,sunI:1.7,hemi:[`#3a4c78`,`#20242e`,.85],fog:`#121a2c`,fogD:.01,wet:.6,rain:.25,exp:1.3,lamp:`#9fe0ff`,stars:1,cloud:.25,win:.5,moss:0,cityY:-40,env:.85}};function e2(e,t=0){let n={...Ey[e]};return t===1&&[2,3,5].includes(e)&&Object.assign(n,{top:`#060b1a`,mid:`#16244a`,low:`#3f4468`,glow:`#7f8ac0`,sunC:`#a8c0f4`,sunI:1.5,hemi:[`#40588c`,`#2c2c38`,.85],fog:`#1a2440`,fogD:n.fogD+.003,exp:1.3,stars:.9,win:.5,wet:Math.max(.4,n.wet),lamp:`#ffc070`}),t===1&&[1,4,6].includes(e)&&Object.assign(n,{top:`#02040a`,mid:`#0a1530`,low:`#26304e`,glow:`#5a70a8`,sunI:n.sunI*.8,stars:1,rain:0,cloud:.15,exp:1.4,fog:`#0e1628`}),t===2&&Object.assign(n,{top:`#1a2028`,mid:`#3a454e`,low:`#6a7478`,glow:`#8a9a94`,sunC:`#c8d8dc`,sunI:1.25,hemi:[`#7f909c`,`#3f4240`,1],fog:`#48545c`,fogD:n.fogD+.006,exp:1.18,stars:0,rain:1,wet:1,cloud:1,win:Math.max(.3,n.win),storm:1}),n}var t2={value:0};function n2(e){let t=new Cc({side:1,depthWrite:!1,depthTest:!0,uniforms:{cT:{value:Ty(e.top)},cM:{value:Ty(e.mid)},cL:{value:Ty(e.low)},cG:{value:Ty(e.glow)},sun:{value:new B(e.sun[0],e.sun[1]*.55,-Math.abs(e.sun[2])).normalize()},t:t0.time,cl:{value:e.cloud},st:{value:e.stars},fl:t2,sc:{value:Ty(e.sunC).multiplyScalar(Math.min(1.6,.4+e.sunI*.35))}},fog:!1,vertexShader:`varying vec3 d;void main(){d=normalize((modelMatrix*vec4(position,0.)).xyz);vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);gl_Position=p.xyww;}`,fragmentShader:`varying vec3 d;uniform vec3 cT,cM,cL,cG,sun,sc;uniform float t,cl,st,fl;
    float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<6;i++){s+=a*n(p);p=r*p*2.03+3.1;a*=.5;}return s;}
    void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(cL,cM,smoothstep(-.02,.22,y));c=mix(c,cT,smoothstep(.16,.85,y));float sd=max(dot(v,sun),0.);c+=cG*(pow(sd,6.)*.32+pow(sd,60.)*.6)+sc*pow(sd,2600.)*9.*(1.-cl*.6);c=mix(c,cL*.55+cG*.08,smoothstep(.0,-.35,y));
    if(st>.01&&y>0.){vec2 g=v.xy/max(abs(v.z),.12)*60.;vec2 i=floor(g);float r=h(i);vec2 f=fract(g)-.5;c+=st*step(.965,r)*smoothstep(.13,.0,length(f))*(.6+.4*sin(t*2.+r*90.))*smoothstep(.03,.3,y)*1.3;}
    if(y>-.02){vec2 p=v.xz/(y+.16);p=v.xz/(y+.18)*1.15+vec2(t*.010,0.);float q=fb(p*1.6),q2=fb(p*1.6+sun.xz*.16);float k=smoothstep(.62-cl*.32,.98-cl*.24,q);float lit=clamp(.5+(q-q2)*4.,0.,1.);vec3 cc=mix(mix(cT,cM,.55)*.62,mix(cL,cG,.45)*1.15+sc*.12,lit);cc+=cG*pow(sd,4.)*.5;c=mix(c,cc,k*smoothstep(-.01,.16,y)*.94);c+=fl*k*vec3(.8,.9,1.2)*1.8;}
    c+=fl*vec3(.25,.3,.45);gl_FragColor=vec4(c,1.);}`}),n=new W(new gd(400,48,32),t);return n.frustumCulled=!1,n.renderOrder=-10,n}var r2=(e,t=0)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},J={},i2=(e,t=0)=>{let n=Math.sin(e*91.7+t*47.3)*9311.7;return n-Math.floor(n)};function a2(e,t,n,r,i,a,o,s=0){e.box(`wood`,t,n+a/2,r,i*.95,a*.95,o*.95,[0xb8926a,0xa8845c,0xc09c74][Math.floor(i2(s)*3)]);for(let s of[-1,1])for(let c of[-1,1])e.box(`wood`,t+s*(i-.07)/2,n+a/2,r+c*(o-.07)/2,.07,a,.07,9859658,0,0,0,.008),e.box(`wood`,t,n+a/2+s*(a-.07)/2,r+c*(o-.042)/2,i,.07,.042,9859658,0,0,0,.008);let c=Math.hypot(i,a);for(let l of[-1,1])e.box(`wood`,t,n+a/2,r+l*(o-.03)/2,c*.86,.07,.025,0x9e7a52,0,0,Math.atan2(a,i)*(i2(s,3)>.5?1:-1),.006)}J.keg=(e,t,n,r,i)=>{e.lathe(`wood`,t,n,r,[[.17,0],[.21,.12],[.225,.25],[.21,.38],[.17,.5],[0,.5]],0x9a7450);for(let i of[.07,.2,.32,.44])e.tor(`steel`,t,n+i,r,.205+.018*(1-Math.abs(i-.25)*4),.012,9080724,Math.PI/2);for(let a=0;a<6;a++)e.sph(`rust`,t+(i2(i,a)-.5)*.22,n+.51,r+(i2(i,a+9)-.5)*.22,.03,0xc09070,.7,6)},J.bucket=(e,t,n,r,i)=>{e.lathe(`steel`,t,n,r,[[0,.01],[.12,0],[.165,.3],[.175,.31],[.16,.3],[.115,.03],[0,.03]],0xaab0b4),e.tor(`steel`,t,n+.3,r,.165,.008,7830656,0,.4+i,0,Math.PI),e.cyl(`concrete`,t,n+.2,r,.14,.02,0xcfcac0)},J.toolbox=(e,t,n,r)=>{e.box(`redlead`,t,n+.13,r,.55,.26,.26,0xd88a5a),e.box(`redlead`,t,n+.29,r,.55,.05,.2,0xc87a4a),e.tor(`steel`,t,n+.32,r,.1,.012,0xcccccc,0,0,0,Math.PI),e.box(`brass`,t,n+.2,r+.135,.07,.07,.02,0xe0b060)},J.rope=(e,t,n,r,i)=>{for(let i=0;i<4;i++)e.tor(`cloth`,t,n+.04+i*.06,r,.24-i*.012,.032,0xc8a878,Math.PI/2);e.rope(`cloth`,[[t+.24,n+.03,r],[t+.42,n+.02,r+.1],[t+.6,n+.02,r+.02]],.028,0xc8a878)},J.reel=(e,t,n,r,i)=>{for(let i of[-.22,.22])e.cyl(`wood`,t,n+.42,r+i,.42,.05,0xb08a60,Math.PI/2),e.tor(`steel`,t,n+.42,r+i,.42,.014,7830656);e.cyl(`steel`,t,n+.42,r,.3024,.38,5264730,Math.PI/2),e.cyl(`steel`,t,n+.42,r,.05,.52,0x999999,Math.PI/2)},J.pipes=(e,t,n,r,i)=>{for(let[i,a]of[[-.24,.12],[0,.12],[.24,.12],[-.12,.32],[.12,.32],[0,.52]])e.tube(`steel`,t,n+a,r+i,.115,2.2,9075312,0,0,Math.PI/2,.018,14)},J.cement=(e,t,n,r,i)=>{for(let a=0;a<6;a++)e.box(`cloth`,t+(a%3-1)*.02+(a>3?.1:0),n+.08+Math.floor(a/2)*.15,r+(a%2?.2:-.2),.6,.15,.36,[0xbfb39c,0xb0a48e][a%2],0,i2(i,a)*.2-.1,0,.06)},J.barrow=(e,t,n,r,i)=>{e.push(t,n,r,0,i>.5?Math.PI:0,0),e.box(`steel`,0,.42,0,.75,.05,.5,8028808,0,0,.1);for(let t of[-1,1])e.box(`steel`,0,.55,t*.27,.85,.26,.03,8028808,t*-.3,0,.1),e.line(`wood`,[.6,.3,t*.12],[-.95,.5,t*.27],.025,0xb08a60),e.line(`steel`,[-.25,.38,t*.24],[-.32,0,t*.26],.02,5592405);e.tor(`rubber`,.6,.19,0,.15,.045,5592405),e.cyl(`steel`,.6,.19,0,.05,.3,8947848,Math.PI/2),e.pop()},J.sawhorse=(e,t,n,r)=>{e.box(`wood`,t,n+.75,r,1.2,.09,.12,0xc09a68);for(let i of[-.5,.5])for(let a of[-1,1])e.line(`wood`,[t+i,n+.72,r],[t+i*1.15,n,r+a*.28],.032,0xb08a58,5)},J.sign=(e,t,n,r,i)=>{e.line(`wood`,[t,n,r],[t,n+1.3,r],.035,0xa08058,5),e.box(`paint`,t,n+1.35,r+.03,.75,.5,.03,0xffd23a),e.box(`paint`,t,n+1.35,r+.05,.66,.41,.012,1579032),e.box(`paint`,t,n+1.42,r+.06,.44,.07,.008,0xffd23a),e.box(`paint`,t,n+1.28,r+.06,.32,.05,.008,0xffd23a)},J.lantern=(e,t,n,r)=>{e.cyl(`paint`,t,n+.05,r,.1,.09,0xb02a20),e.cyl({id:`g`}.x||`glow`,t,n+.17,r,.05,.13,0xff5a20),e.cyl(`paint`,t,n+.28,r,.075,.05,0xb02a20,0,0,0,.04),e.tor(`steel`,t,n+.3,r,.07,.008,0xcccccc,0,0,0,Math.PI);for(let i=0;i<4;i++)e.line(`steel`,[t+.075*Math.cos(i*1.57),n+.09,r+.075*Math.sin(i*1.57)],[t+.06*Math.cos(i*1.57),n+.27,r+.06*Math.sin(i*1.57)],.006,0xaaaaaa,4)},J.pail=(e,t,n,r)=>{e.box(`steel`,t,n+.09,r,.28,.18,.17,8364200,0,.3,0,.03),e.cyl(`steel`,t,n+.19,r,.085,.27,8364200,0,.3,Math.PI/2),e.lathe(`steel`,t+.32,n,r,[[.045,0],[.05,.02],[.05,.2],[.03,.23],[.03,.26],[0,.26]],0x9a3a30)},J.crate=(e,t,n,r,i)=>a2(e,t,n,r,.75,.62,.6,i),J.drum=(e,t,n,r,i)=>{e.lathe(`redlead`,t,n,r,[[0,0],[.29,0],[.29,.28],[.305,.3],[.29,.32],[.29,.58],[.305,.6],[.29,.62],[.29,.88],[.27,.86],[0,.86]],[0xffffff,8036528,0xb0b46a][Math.floor(i2(i)*3)])},J.planks=(e,t,n,r,i)=>{for(let a=0;a<7;a++)e.box(`wood`,t+(i2(i,a)-.5)*.3,n+.03+Math.floor(a/2)*.055,r+(a%2?.14:-.14),2.3,.05,.24,[0xc8a478,0xb48e62,0xd0b088][a%3],0,(i2(i,a+5)-.5)*.06,0,.006)},J.bricks=(e,t,n,r,i)=>{for(let a=0;a<4;a++)for(let o=0;o<4-(a>2);o++)for(let s=0;s<2;s++)e.box(`paint`,t-.36+o*.24+a%2*.03,n+.045+a*.085,r-.1+s*.2,.22,.078,.11,[0xa85a40,9324082,0xb8664a][(a+o+s)%3],0,(i2(i,a*9+o)-.5)*.1,0,.008)},J.vise=(e,t,n,r)=>{e.box(`wood`,t,n+.78,r,1.3,.08,.6,0xa07c54);for(let i of[-.55,.55])for(let a of[-.22,.22])e.box(`wood`,t+i,n+.38,r+a,.08,.76,.08,9333830);e.box(`steel`,t+.3,n+.92,r+.1,.16,.2,.14,4872802),e.cyl(`steel`,t+.3,n+.92,r+.28,.02,.3,0xbbbbbb,Math.PI/2),e.line(`steel`,[t-.4,n+.84,r],[t-.1,n+.84,r+.1],.02,0xcccccc)},J.jack=(e,t,n,r)=>{e.lathe(`redlead`,t,n,r,[[.17,0],[.16,.05],[.07,.12],[.06,.35],[.08,.38],[0,.4]],0xffffff),e.cyl(`steel`,t,n+.48,r,.035,.22,0xcccccc),e.cyl(`steel`,t,n+.6,r,.08,.04,0x999999)},J.anvil=(e,t,n,r)=>{e.box(`wood`,t,n+.2,r,.4,.4,.4,8019004),e.box(`steel`,t,n+.45,r,.22,.12,.16,3949126),e.box(`steel`,t,n+.56,r,.5,.12,.17,5265502),e.cyl(`steel`,t+.34,n+.57,r,.07,.24,5265502,0,0,-Math.PI/2,.01)},J.hydrant=(e,t,n,r)=>{e.lathe(`paint`,t,n,r,[[.17,0],[.17,.06],[.11,.08],[.11,.5],[.14,.53],[.13,.6],[.06,.7],[0,.71]],0xc03426),e.cyl(`paint`,t,n+.4,r+.12,.06,.1,0xb02c20,Math.PI/2);for(let i of[-1,1])e.cyl(`brass`,t+i*.13,n+.42,r,.045,.08,0xd8a850,0,0,Math.PI/2)},J.manhole=(e,t,n,r)=>{e.cyl(`plate`,t,n+.012,r,.42,.03,9079432),e.tor(`steel`,t,n+.02,r,.43,.025,6710886,Math.PI/2)},J.paper=(e,t,n,r,i)=>{for(let a=0;a<5;a++)e.box(`cloth`,t+a%2*.02,n+.03+a*.05,r,.36,.045,.28,0xe8e2d2,0,i2(i,a)*.3,0,.004);e.rope(`cloth`,[[t-.19,n+.28,r],[t+.19,n+.28,r]],.006,9071168)},J.ashcan=(e,t,n,r)=>{e.lathe(`corr`,t,n,r,[[0,0],[.22,0],[.26,.6],[.27,.61]],0xffffff),e.lathe(`steel`,t,n+.6,r,[[.285,0],[.28,.03],[.1,.09],[0,.09]],0xb0b4b8)},J.bathtub=(e,t,n,r)=>{e.lathe(`paint`,t,n+.12,r,[[0,0],[.24,.02],[.34,.3],[.37,.42],[.39,.44],[.37,.45],[.33,.42],[0,.4]],0xf4f0e8,28);for(let i of[-1,1])for(let a of[-1,1])e.sph(`brass`,t+i*.2,n+.06,r+a*.18,.055,0xd0a040)},J.radiator=(e,t,n,r)=>{for(let i=0;i<9;i++)e.box(`paint`,t-.4+i*.1,n+.4,r,.075,.66,.2,0xb8b4a8,0,0,0,.03);e.cyl(`brass`,t+.5,n+.15,r,.03,.12,0xd0a040,0,0,Math.PI/2)},J.door=(e,t,n,r)=>{e.box(`wood`,t,n+1,r,.9,2,.06,9067064,-.12);for(let[i,a]of[[-.2,1.45],[.2,1.45],[-.2,.55],[.2,.55]])e.box(`wood`,t+i,n+a,r+.04+(1-a)*-.12,.3,.7,.03,0x9a6a44,-.12);e.sph(`brass`,t+.36,n+.95,r+.07,.04,0xe0b050)},J.window=(e,t,n,r)=>{e.push(t,n+.75,r,-.14,0,0),e.box(`wood`,0,.72,0,1,.07,.06,0xe8e2d4),e.box(`wood`,0,-.72,0,1,.07,.06,0xe8e2d4);for(let t of[-.48,0,.48])e.box(`wood`,t,0,0,.05,1.44,.05,0xe8e2d4);e.box(`wood`,0,0,0,.96,.05,.05,0xe8e2d4),e.pop()},J.easel=(e,t,n,r,i)=>{for(let i of[-.35,.35])e.line(`wood`,[t+i,n,r+.1],[t+i*.2,n+1.7,r-.1],.025,0xa88458,5);e.line(`wood`,[t,n,r-.5],[t,n+1.6,r-.1],.025,0xa88458,5),e.box(`paint`,t,n+1.05,r+.02,.95,.7,.02,3493998,-.12);for(let a=0;a<5;a++)e.box(`paint`,t+(i2(i,a)-.5)*.6,n+.85+i2(i,a+4)*.4,r+.045,a%2?.02:.3,a%2?.3:.015,.006,0xdfe8f0,-.12)},J.plaster=(e,t,n,r,i)=>{J.bucket(e,t,n,r,i),J.bucket(e,t+.4,n,r+.1,i+1),e.box(`wood`,t+.2,n+.34,r,.4,.02,.4,0xc0a070,0,.4),e.sph(`concrete`,t+.2,n+.36,r,.13,0xeae4d8,.4)},J.ladderA=(e,t,n,r)=>{for(let i of[-1,1]){for(let a of[-.22,.22])e.line(`wood`,[t+a*(i>0?1.1:1),n,r+i*.4],[t+a*.8,n+1.7,r],.024,0xc09858,5);if(i>0)for(let i=1;i<6;i++)e.box(`wood`,t,n+i*.28,r+.4*(1-i/6.1),.44,.03,.08,0xb08848)}},J.bollard=(e,t,n,r)=>{e.lathe(`paint`,t,n,r,[[.24,0],[.24,.06],[.14,.12],[.13,.4],[.2,.48],[.21,.55],[.14,.62],[0,.63]],2896952);for(let i=0;i<3;i++)e.tor(`cloth`,t,n+.18+i*.06,r,.16,.03,0xd0b480,Math.PI/2)},J.winch=(e,t,n,r)=>{for(let i of[-1,1])e.box(`redlead`,t+i*.4,n+.4,r,.06,.8,.5,0xffffff),e.cyl(`steel`,t+i*.36,n+.5,r,.32,.05,0x9aa0a4,0,0,Math.PI/2);e.cyl(`steel`,t,n+.5,r,.2,.7,6971480,0,0,Math.PI/2),e.line(`steel`,[t+.5,n+.5,r],[t+.5,n+.95,r+.1],.025,0xcccccc),e.cyl(`wood`,t+.62,n+.95,r+.1,.03,.2,0xb08050,0,0,Math.PI/2)},J.lifering=(e,t,n,r)=>{e.line(`wood`,[t,n,r],[t,n+1.4,r],.04,0xe8e4da,6),e.tor(`paint`,t,n+1.1,r+.08,.27,.075,0xf4f0e8);for(let i=0;i<4;i++)e.tor(`paint`,t,n+1.1,r+.08,.27,.08,0xd03a28,0,0,i*1.57+.6,.4,6)},J.fishbox=(e,t,n,r,i)=>{for(let a=0;a<3;a++){e.push(t,n+a*.24,r,0,(i2(i,a)-.5)*.3,0);for(let t of[-1,1])e.box(`wood`,0,.12,t*.22,.8,.2,.03,0xa8b0a8);for(let t of[-1,1])e.box(`wood`,t*.39,.12,0,.03,.22,.46,0x98a098);e.box(`wood`,0,.02,0,.78,.03,.44,9080968),e.pop()}},J.net=(e,t,n,r,i)=>{for(let a=0;a<9;a++)e.tor(`cloth`,t+(i2(i,a)-.5)*.5,n+.05+a*.03,r+(i2(i,a+3)-.5)*.3,.2+i2(i,a+6)*.14,.02,[4881002,3828314][a%2],Math.PI/2+(i2(i,a)-.5)*.5);for(let i=0;i<4;i++)e.sph(`paint`,t+(i-1.5)*.24,n+.28,r+.14,.075,0xe08030)},J.tank=(e,t,n,r)=>{e.cyl(`corr`,t,n+1.3,r,.75,1.5,0xb0b8b8,0,0,0,.75,24),e.cyl(`steel`,t,n+2.2,r,.8,.35,8018504,0,0,0,.05,24);for(let i=0;i<4;i++)e.line(`steel`,[t+.6*Math.cos(i*1.57+.78),n,r+.6*Math.sin(i*1.57+.78)],[t+.6*Math.cos(i*1.57+.78),n+.6,r+.6*Math.sin(i*1.57+.78)],.05,6965820,6)},J.urn=(e,t,n,r)=>{e.lathe(`stone`,t,n,r,[[.24,0],[.24,.08],[.1,.14],[.12,.24],[.32,.52],[.35,.68],[.3,.72],[0,.66]],0xffffff);for(let i=0;i<7;i++)e.sph(`cloth`,t+.2*Math.cos(i),n+.78+i%2*.08,r+.2*Math.sin(i),.16,[4880954,3828272,5933636][i%3],.8,8)},J.eagle=(e,t,n,r)=>{e.box(`stone`,t,n+.3,r,.6,.6,.6,0xffffff);for(let i=0;i<5;i++)e.box(`brass`,t,n+.75+i*.16,r,.5-i*.09,.15,.34-i*.05,0xd8b468);for(let i of[-1,1])for(let a=0;a<5;a++)e.box(`brass`,t+i*(.34+a*.1),n+1+a*.11,r,.09,.8-a*.12,.08,0xe0bc70,0,0,i*-.28);e.sph(`brass`,t,n+1.62,r+.04,.13,0xe8c47c),e.cyl(`brass`,t,n+1.6,r+.18,.05,.14,0xe8c47c,Math.PI/2,0,0,.005)},J.clock=(e,t,n,r)=>{e.lathe(`paint`,t,n,r,[[.2,0],[.2,.1],[.07,.2],[.05,1.8],[.1,1.86],[0,1.9]],2376764),e.cyl(`paint`,t,n+2.2,r,.38,.2,2376764,Math.PI/2,0,0,.38,28),e.cyl(`glow`,t,n+2.2,r+.105,.32,.01,0xffe6b0,Math.PI/2,0,0,.32,28),e.box(`paint`,t,n+2.29,r+.12,.025,.2,.01,1118481),e.box(`paint`,t+.06,n+2.2,r+.12,.14,.025,.01,1118481)},J.antenna=(e,t,n,r)=>{e.lattice(`redlead`,t,n,n+3.4,r,.4,0xffffff),e.cyl(`steel`,t,n+4.4,r,.03,2,0xcccccc),e.sph(`glow`,t,n+5.45,r,.09,16724e3);for(let i of[1.2,2.2,3])e.cyl(`steel`,t,n+i+1.4,r,.015,1.1,0xbbbbbb,0,0,Math.PI/2)},J.rod=(e,t,n,r)=>{e.cyl(`stone`,t,n+.15,r,.18,.3,0xffffff),e.cyl(`brass`,t,n+1.6,r,.025,2.7,0xc89050),e.sph(`glass`,t,n+1.1,r,.14,8446160),e.sph(`brass`,t,n+3,r,.06,0xe0b060)},J.speaker=(e,t,n,r)=>{e.line(`wood`,[t,n,r],[t,n+2.1,r],.05,9071176,6),e.lathe(`paint`,t,n+2.1,r+.1,[[.05,0],[.07,.15],[.16,.35],[.34,.5],[.33,.5],[.14,.33],[.03,.1]],6978160,20,1.3)},J.compressor=(e,t,n,r)=>{e.cyl(`redlead`,t,n+.62,r,.36,1.4,0xffffff,0,0,Math.PI/2,.36,22);for(let i of[-.7,.7])e.sph(`redlead`,t+i,n+.62,r,.36,0xffffff,1,18,.35);e.box(`steel`,t,n+1.12,r,.5,.35,.36,5923432);for(let i of[-.45,.45])e.tor(`rubber`,t+i,n+.2,r+.34,.16,.05,6710886),e.cyl(`steel`,t+i,n+.2,r+.34,.1,.06,0xaa4030,Math.PI/2);e.cyl(`brass`,t+.3,n+1.38,r,.07,.04,0xf0e0b0,1.2)},J.brazier=(e,t,n,r)=>{e.lathe(`rust`,t,n+.35,r,[[.12,0],[.24,.06],[.28,.4],[.3,.42]],10128e3);for(let i=0;i<3;i++)e.line(`rust`,[t+.14*Math.cos(i*2.1),n+.4,r+.14*Math.sin(i*2.1)],[t+.3*Math.cos(i*2.1),n,r+.3*Math.sin(i*2.1)],.022,8022624,5);for(let i=0;i<9;i++)e.sph(`glow`,t+.17*Math.cos(i*2.4)*(i%3)/2,n+.74,r+.17*Math.sin(i*2.4)*(i%3)/2,.075,[0xff6a18,0xff9a30,0xd03a08][i%3],.8,6)},J.moss=(e,t,n,r,i)=>{for(let a=0;a<9;a++)e.sph(`cloth`,t+(i2(i,a)-.5)*.9,n+.01,r+(i2(i,a+4)-.5)*.3,.06+i2(i,a+8)*.09,[5208620,4088868,6590522][a%3],.5,7)},J.ivy=(e,t,n,r,i)=>{for(let a=0;a<26;a++){let o=i2(i,a);e.sph(`cloth`,t+(i2(i,a+40)-.5)*.8*(1-o*.5),n-o*1.5,r+.05+i2(i,a+70)*.08,.05+.05*i2(i,a+90),[4024876,5078582,3102242][a%3],1,5,1.2,.5)}},J.pigeon=(e,t,n,r,i)=>{let a=i2(i)>.5?1:-1;e.sph(`cloth`,t,n+.13,r,.1,9080472,.85,12,1.35,.8),e.sph(`cloth`,t+a*.11,n+.24,r,.055,5929584,1,10),e.cyl(`paint`,t+a*.18,n+.235,r,.014,.05,0xd8a060,0,0,-a*Math.PI/2,.002,6),e.box(`cloth`,t-a*.16,n+.13,r,.14,.03,.08,5922408,0,0,a*.2);for(let i of[-.03,.03])e.line(`paint`,[t,n+.06,r+i],[t,n,r+i],.008,0xd06a50,4)},J.tea=(e,t,n,r)=>{e.box(`wood`,t,n+.6,r,.9,.05,.5,0xb89468);for(let i of[-.4,.4])e.box(`wood`,t+i,n+.3,r,.05,.6,.45,0xa88458);e.lathe(`chrome`,t-.2,n+.63,r,[[.13,0],[.16,.2],[.15,.34],[.05,.42],[0,.43]],0xffffff);for(let i=0;i<4;i++)e.lathe(`paint`,t+.1+i%2*.13,n+.63,r-.1+Math.floor(i/2)*.16,[[.025,0],[.045,.02],[.05,.08]],0xf4eee2,12)};var o2=J,s2={1:[`keg`,`bucket`,`crate`,`drum`,`sign`,`lantern`,`hydrant`,`manhole`,`paper`,`ashcan`,`sawhorse`,`planks`,`barrow`,`brazier`,`moss`,`rope`,`pail`,`bricks`,`pigeon`,`cement`,`clock`,`tea`],2:[`plaster`,`bathtub`,`radiator`,`door`,`window`,`easel`,`ladderA`,`bricks`,`cement`,`toolbox`,`bucket`,`planks`,`pail`,`vise`,`barrow`,`sawhorse`,`keg`,`pipes`,`crate`,`speaker`,`jack`,`anvil`],3:[`bollard`,`winch`,`lifering`,`fishbox`,`net`,`rope`,`reel`,`crate`,`tank`,`drum`,`pipes`,`toolbox`,`lantern`,`pigeon`,`keg`,`speaker`,`jack`,`compressor`,`bucket`,`sign`],4:[`urn`,`eagle`,`rod`,`antenna`,`crate`,`toolbox`,`keg`,`pigeon`,`ivy`,`lantern`,`window`,`easel`,`pipes`,`compressor`,`reel`,`pail`,`moss`,`anvil`,`rope`,`clock`],5:[`rod`,`antenna`,`compressor`,`winch`,`keg`,`anvil`,`reel`,`pipes`,`toolbox`,`lantern`,`jack`,`crate`,`brazier`,`rope`,`planks`,`pail`,`drum`,`sign`,`speaker`,`bucket`],6:[`lantern`,`keg`,`toolbox`,`reel`,`jack`,`compressor`,`antenna`,`pail`,`crate`,`rope`,`sign`,`pipes`,`clock`,`pigeon`,`drum`,`anvil`]},c2=(e,t=0)=>{let n=Math.sin(e*91.3+t*47.9)*7351.13;return n-Math.floor(n)},l2={1:0xffc84a,2:0xfff0c0,3:0xffffff,4:0xffd98a,5:0xffe0a0,6:9431295},u2=new Map,d2=e=>(u2.has(e)||u2.set(e,{value:0}),u2.get(e)),f2=[[`CIRCUS`,`THE FLYING
FERRETS`,`#b5281e`,`#f6d98a`],[`SODA`,`FIZZ-O
5 CENTS`,`#1d5c4a`,`#f4e6c0`],[`RADIO`,`TUNE IN
TONIGHT`,`#24395e`,`#f0b45a`],[`BOOTS`,`STRONG AS
A BADGER`,`#6a3a1c`,`#ffe6b8`],[`DANCE`,`ROSA
PLAYS FRIDAY`,`#7a1f48`,`#ffd9a8`],[`TEA`,`ADAIR'S
HOT TEA`,`#2c4a7a`,`#fff0d0`],[`VOTE`,`STROUD
TRUST THE HAT`,`#4a4a1e`,`#ffe28a`],[`SAIL`,`MOONLIGHT
FERRY`,`#123a52`,`#d8f0e8`]],p2=null;function m2(e,t,n,r,i){let{x0:a,y0:o,x1:s,y1:c,st:l,v:u}=t,d=Math.hypot(s-a,c-o),f=Math.atan2(c-o,s-a),p=(a+s)/2,m=(o+c)/2,h=l2[n];e.push(p,m,0,0,0,f);let g=(t,n=h)=>e.box(`paint`,0,-.03,t,d,.065,.05,n,0,0,0,.012);if(l===`ground`){e.box(u0(`cobble`,{ground:1}),0,-.6,-2.2,d,1.2,8.4,0xffffff,0,0,0,.03),e.box(`stone`,0,-.1,2.05,d,.24,.34,0xe8e2d4,0,0,0,.04),e.box(`brick`,0,-2.6,-1.4,d,3,6.8,0xb8a8a0),g(2.235,h);for(let t=-d/2+1.5;t<d/2;t+=5.3)e.cyl(`corr`,t,-1.7,2.02,.28,.12,8947848,Math.PI/2,0,0,.28,18)}else if(l===`slab`){e.box(`concrete`,0,-.17,0,d,.34,2.5,0xffffff,0,0,0,.02),e.box(`corr`,0,-.37,0,d-.1,.07,2.4,0xd0c8c0),g(1.255);for(let t=-d/2+.6;t<d/2;t+=2.4)e.ibeam(`redlead`,t,-.52,0,2.3,.24,.16,0xffffff,0,Math.PI/2,0);for(let t of[-1,1])for(let n=0;n<5;n++)e.line(`rust`,[t*(d/2-.05),-.12-n%2*.1,-.9+n*.42],[t*(d/2+.16+c2(r,n)*.14),-.12-n%2*.1+.03,-.9+n*.42],.013,0xb08870,5)}else if(l===`plank`){for(let t=0;t<5;t++){let n=Math.max(1,Math.round(d/3.6));for(let i=0;i<n;i++)e.box(`wood`,-d/2+(i+.5)*d/n,-.03-c2(r,t*9+i)*.012,-.72+t*.36,d/n-.015,.055,.335,[0xc8a274,0xb58d60,0xd4b48a,0xa8845e][Math.floor(c2(r,t+i*7)*4)],0,0,0,.008)}g(.915);for(let t=-d/2+.35;t<=d/2-.3;t+=Math.max(1.6,(d-.7)/Math.max(1,Math.round((d-.7)/2.2))))e.cyl(`steel`,t,-.115,0,.045,2.1,0x9aa0a4,Math.PI/2),e.cyl(`steel`,t,-.115,1,.065,.1,8022616,0,0,0);for(let t of[-.85,.85])e.cyl(`steel`,0,-.2,t,.04,d,9409946,0,0,Math.PI/2)}else if(l===`belt`){let t=d2(u);e.box(u0(`belt`,{scroll:t}),0,-.05,0,d,.1,1.5,0xffffff);for(let t of[-.82,.82])e.box(`redlead`,0,-.13,t,d+.3,.24,.07,0xffffff),e.rivets(-d/2,d/2,-.13,t+Math.sign(t)*.035,.6,.03,0xc09080,t);g(.87);for(let t of[-1,1])e.cyl(`steel`,t*d/2,-.17,0,.16,1.56,9080980,Math.PI/2),e.cyl(`brass`,t*d/2,-.17,.86,.07,.08,0xd8a850,Math.PI/2);for(let t=-d/2+.7;t<d/2;t+=.9)e.cyl(`steel`,t,-.2,0,.07,1.5,7765120,Math.PI/2,0,0,.07,10)}else if(l===`stone`){e.box(`stone`,0,-.16,0,d,.32,2.3,0xffffff,0,0,0,.03),e.box(`stone`,0,-.42,0,d-.24,.22,2,0xded4be),g(1.17);for(let t=-d/2+.3;t<d/2-.15;t+=.42)e.box(`stone`,t,-.39,1.06,.2,.18,.14,0xf0e8d6,0,0,0,.012);e.box(`brass`,0,-.225,1.165,d-.2,.035,.02,0xd8b058)}else if(l===`deck`){let t=Math.round(d/.3);for(let n=0;n<t;n++)e.box(`wood`,-d/2+(n+.5)*d/t,-.035,0,d/t-.02,.07,2.2,[0xb8a488,0xa08c70,0xc4b296,9733228][Math.floor(c2(r,n)*4)],0,0,0,.01);g(1.12);for(let t of[-.8,.8])e.ibeam(`redlead`,0,-.25,t,d,.32,.18,0xe8d8d0);e.rivets(-d/2+.1,d/2-.1,-.25,.84,.55,.026,0xb09080);for(let t=-d/2+.2;t<=d/2;t+=Math.max(1.5,(d-.4)/Math.max(1,Math.round(d/2.4))))e.cyl(`brass`,t,.45,-1,.03,.95,0xb89860),e.sph(`brass`,t,.94,-1,.05,0xd8b060);e.rope(`cloth`,Array.from({length:Math.max(3,Math.round(d*1.4))},(e,t,n=Math.max(3,Math.round(d*1.4))-1)=>[-d/2+.2+(d-.4)*t/n,.82-.09*Math.abs(Math.sin(t/n*Math.PI*Math.round(d/2.4))),-1]),.022,0xd8c49a)}else if(l===`spar`){e.cyl(`wood`,0,-.17,0,.2,d,0xb89468,0,0,Math.PI/2,.2,18),e.box(`wood`,0,-.03,0,d,.06,.62,0xc8a87c,0,0,0,.012),g(.33);for(let t=-d/2+.25;t<d/2;t+=1.5)e.tor(`steel`,t,-.17,0,.21,.025,4870228,0,Math.PI/2);for(let t of[-1,1])e.sph(`brass`,t*d/2,-.17,0,.2,0xc8a050,1,14,.5)}else{let t=l===`shaky`,i=t?0xd8b0a0:[0xffffff,0xf0dcd4,0xffeae0][r%3],a=n===4||n===6?`steel`:`redlead`,o=n===4?0xa8b0c8:n===6?0x98b0c4:i;e.box(`plate`,0,-.03,0,d,.06,1.7,0xd0d4d6,0,0,0,.01),g(.875,t?0xff7a3a:h);for(let t of[-.72,.72])e.ibeam(a,0,-.29,t,d,.46,.22,o),e.rivets(-d/2+.12,d/2-.12,-.12,t+Math.sign(t)*.028,.32,.026,o,t),e.rivets(-d/2+.12,d/2-.12,-.45,t+Math.sign(t)*.028,.32,.026,o,t);for(let t=-d/2+.04;t<=d/2;t+=Math.max(1.2,(d-.08)/Math.max(1,Math.round(d/1.6))))e.box(a,t,-.29,0,.05,.4,1.62,o);if(t)for(let t=-d/2+.6;t<d/2;t+=1.3)e.box(`paint`,t,-.29,.84,.9,.09,.02,0xffd23a,0,0,.5)}e.pop()}function h2(e,t,n,r={}){let i=k(e),a=new sl,o=new b0(26),s=[],c=[],l=[],u=[],[d,f]=e.w,p=-1e9,m=1e9;i.G.forEach(e=>{p=Math.max(p,e.y0,e.y1),m=Math.min(m,e.y0,e.y1)});let h=s2[t],g=new Set,_=(n,r,a)=>{let o=r.x1-r.x0,s=Math.floor(o/(r.st===`ground`?3.4:4.6));for(let c=0;c<s;c++){let l=a*13+c*7+e.id.charCodeAt(2);if(c2(l)<.22)continue;let u=h[Math.floor(c2(l,2)*h.length)],d=[`tank`,`antenna`,`clock`,`eagle`,`compressor`,`rod`].includes(u);if(d&&(o<9||c%2)||[`manhole`,`hydrant`,`ashcan`,`clock`].includes(u)&&r.st!==`ground`&&t===1||u===`ivy`&&r.st!==`stone`)continue;let f=r.x0+(c+.5+(c2(l,3)-.5)*.5)*o/s,p={ground:-2,slab:-.85,stone:-.8,deck:-.62,plank:-.62,beam:-.6,shaky:-.6}[r.st];p!==void 0&&(i.lad.some(e=>Math.abs(e.x-f)<.9&&Math.abs(e.y1-r.y0)<1)||(g.add(u),o2[u](n,f,A(r,f),d?p-.7:p,c2(l,4))))}};i.G.forEach((n,r)=>{if(!(n.solid>=0)){if((t=>e.chase&&!e._nofall?e.chase.ax===`x`?e.chase.dir>0?t.x1>e.chase.s&&t.x1<e.chase.e+1:t.x0<e.chase.s&&t.x0>e.chase.e-1:Math.max(t.y0,t.y1)>e.chase.s&&Math.max(t.y0,t.y1)<e.chase.e+1:t.st===`shaky`)(n)){let e=new b0,i=(n.x0+n.x1)/2,o=(n.y0+n.y1)/2;m2(e,{...n,x0:n.x0-i,x1:n.x1-i,y0:n.y0-o,y1:n.y1-o},t,r);let s=e.bake();s.position.set(i,o,0),s.userData={i:r,ox:i,oy:o},a.add(s),l.push(s)}else m2(o,n,t,r),_(o,n,r)}}),i.S.forEach((e,n)=>{let r=e.x1-e.x0,i=e.y1-e.y0,a=(e.x0+e.x1)/2;if(e.st===`wall`)o.box(`brick`,a,(e.y0+e.y1)/2,0,r,i,2.2,0xffffff),o.box(`plaster`,a,e.y0+.06,0,r+.12,.12,2.3,0xffffff);else{let s=Math.max(1,Math.round(i/1.1));for(let t=0;t<s;t++)a2(o,a,e.y0+t*i/s,0,r,i/s,1.2,n+t);o.box(`paint`,a,e.y1-.02,.61,r,.05,.03,l2[t])}}),i.lad.forEach(e=>function(e,t,n){let r=n===3?0xc8a878:n===4?0xd8b468:0xffd23a,i=n===3?`wood`:`paint`;for(let n of[-1,1])e.box(i,t.x+n*.3,(t.y0+t.y1)/2+.25,.98,.055,t.y1-t.y0+.5,.075,r);let a=Math.round((t.y1-t.y0)/.32);for(let n=0;n<=a;n++)e.cyl(i,t.x,t.y0+.16+n*(t.y1-t.y0-.1)/a,.98,.024,.6,r,0,0,Math.PI/2,.024,8);for(let n of[t.y0+.3,t.y1-.12])for(let r of[-1,1])e.box(`steel`,t.x+r*.3,n,.9,.09,.09,.16,9080980)}(o,e,t)),function(e,t,n,r,i,a){let{wx0:o,wx1:s,top:c,bot:l,lamps:u}=a,d=n.G.filter(e=>e.solid<0),f=(e,t)=>{let n=null,r=-1e9;for(let i of d)if(e>i.x0&&e<i.x1){let a=A(i,e);a<t-.3&&a>r&&(r=a,n=i)}return n?r:null},p={1:`steel`,2:`redlead`,3:`redlead`,4:`stone`,5:`redlead`,6:`steel`}[r],m={1:0x9aa0a4,2:0xffffff,3:0xf0e0d8,4:0xffffff,5:0xf0dcd4,6:0x9ab0c0}[r];d.forEach((n,i)=>{if(n.st===`ground`)return;let a=n.x1-n.x0,o=n.st===`spar`?-.5:-1.25,s=a>7?[n.x0+.5,(n.x0+n.x1)/2,n.x1-.5]:a>2.6?[n.x0+.4,n.x1-.4]:[(n.x0+n.x1)/2];n.st===`spar`?r!==3&&s.forEach(t=>e.chain(t,A(n,t),A(n,t)+3.4,-.2)):s.forEach((i,c)=>{let u=A(n,i)-.3,d=f(i,u);d===null&&(d=t.chase||u-l<1?u-3.2:Math.max(l-2,u-9));let h=u-d;h<.4||(n.st===`plank`?(e.cyl(`steel`,i,(u+d)/2,o,.05,h,0x9aa0a4,0,0,0,.05,10),e.cyl(`steel`,i,d+.03,o,.13,.05,7830656),c&&e.line(`steel`,[s[c-1],d+.2,o],[i,u-.1,o],.032,8817808,6)):a>7&&c===1&&h>3||(r===4&&n.st===`stone`?(e.box(`stone`,i,(u+d)/2,o-.5,.75,h,.75,0xe8dcc4),e.box(`stone`,i,u-.14,o-.5,1,.28,1,0xf6ecd8),e.box(`brass`,i,u-.32,o-.5,.8,.04,.8,0xd8b058)):(e.ibeam(p,i,(u+d)/2,o,h,.32,.3,m,0,0,Math.PI/2),e.box(p,i,d+.05,o,.5,.06,.5,m),h>2.4&&(e.line(p,[i+.9,u,o],[i,u-.9,o],.045,m,5),e.line(p,[i-.9,u,o],[i,u-.9,o],.045,m,5)))))})});let h=s-o,g=r===3?9.5:7,_=Math.ceil(h/g)+1,v=Math.max(i.cityY>-5?-.6:l-14,l-14),y=c+(t.chase&&t.chase.ax===`x`?1:5),b=e=>{let t=-1e9;for(let n of d)e>n.x0-4&&e<n.x1+4&&(t=Math.max(t,n.y0,n.y1));return t>-1e8?t+2.4+c2(e)*3:l+2};if(r===3){for(let n of t.id===`3-1`?[8,36,58]:Array.from({length:Math.ceil(h/24)},(e,t)=>o+8+t*24)){let t=b(n)+4;e.lattice(`redlead`,n,v+4,t,-3.2,1.1,0xfff0e8),e.sph(`brass`,n,t+.2,-3.2,.22,0xe0b860);for(let r of[-1,1])e.line(`steel`,[n,t-.4,-3.2],[n+r*11,v+7,-5],.022,5922916,4),e.line(`steel`,[n,t*.62+v*.38,-3.2],[n+r*7,v+7,-4.4],.022,5922916,4);a.swing.push({k:`flag`,x:n,y:t-.2,z:-3.2})}e.box(`redlead`,(o+s)/2,v+2.2,-5,h+30,3.4,5,0xd0a898),e.rivets(o-14,s+14,v+3.4,-2.48,.8,.05,0xb08878),e.rivets(o-14,s+14,v+1.2,-2.48,.8,.05,0xb08878)}else for(let[t,n]of[[-4.2,1],[-8.4,.75]])for(let n=0;n<_;n++){let i=o-1+n*g+(t<-5?3:0),s=Math.min(y,b(i));if(s-v<3)continue;let c=t<-5?{1:6053992,2:7234656,4:6973560,5:6970472,6:4872294}[r]:{1:7370108,2:9073768,4:9078428,5:8810620,6:6058112}[r];r===4?(e.box(`stone`,i,(v+s)/2,t-1,1.1,s-v,1.1,c),e.box(`stone`,i,(v+s)/2,t-.42,.5,s-v,.2,0xf8eed8)):e.ibeam(p,i,(v+s)/2,t,s-v,.5,.42,c,0,0,Math.PI/2);for(let o=v+4.2-1.6;o<s-.5;o+=4.2){let s=Math.min(y,b(i+g));if(n<_-1&&o<s&&!(c2(n,Math.round(o))>.9&&t>-5)){e.ibeam(r===4?`redlead`:p,i+g/2,o,t,g-.4,.44,.24,c);let s=c2(n*3+t,Math.round(o));if(r===2&&t<-5&&s>.42)e.box(s>.75?`plaster`:`brick`,i+g/2,o-2.1,t-.3,g-.5,3.7600000000000002,.3,0xffffff);else if(r===4&&t<-5)for(let r=0;r<3;r++){let a=i+1.6+r*1.9,s=c2(n*7+r,Math.round(o))>.35;e.box(`stone`,a,o-2.1,t-.8,1.9,3.8000000000000003,.2,0xcabfa8),e.box(s?`glow`:`glass`,a,o-2.1,t-.66,1,2.3,.04,s?[6965792,8018476,4864540][r]:0xffffff);for(let n of[-.5,0,.5])e.box(`brass`,a+n,o-2.1,t-.62,.05,2.35,.05,0xb89850);for(let n of[-1.17,0,1.17])e.box(`brass`,a,o-2.1+n,t-.62,1.05,.05,.05,0xb89850)}else r===1&&t<-5&&s>.5?e.box(`brick`,i+g/2,o-2.1,t-.6,g,4.2,.3,0xc8b8b0):s>.72?(e.line(p,[i+.3,o-4.2+.3,t],[i+g-.3,o-.3,t],.06,c,6),s>.86&&e.line(p,[i+g-.3,o-4.2+.3,t],[i+.3,o-.3,t],.06,c,6)):s<.1&&t>-5&&a.swing.push({k:`tarp`,x:i+g/2,y:o-.3,z:t+.3,w:g-1.4,h:2.8,c:[6978138,0xa88a5a,5925498][n%3]})}e.box(r===4?`brass`:p,i,o,t+.28,.62,.7,.05,r===4?0xb89850:c);for(let[n,r]of[[-.2,-.22],[.2,-.22],[-.2,.22],[.2,.22]])e.dome(`steel`,i+n,o+r,t+.31,.035,c,Math.PI/2,0,0,6)}}if(r===1){let t=d.filter(e=>e.st===`ground`);t.forEach((t,n)=>{for(let r=t.x0+.2,i=0;r<t.x1-2;r+=2.6,i++)if(!(c2(n,i)<.12)){for(let a=0;a<7;a++)e.box(`wood`,r+.18+a*.37,t.y0+1.35+(c2(n*7+i,a)-.5)*.12,-2.9,.35,2.7,.05,[8227440,7635306,8951162][(a+i)%3]);for(let n of[.5,2.1])e.box(`wood`,r+1.3,t.y0+n,-2.97,2.6,.12,.08,9071176)}});for(let n=o+6,r=0;n<s;n+=11,r++){let r=t.find(e=>n>e.x0+.5&&n<e.x1-.5);r&&(e.lathe(`paint`,n,r.y0,-1.75,[[.2,0],[.2,.25],[.1,.4],[.07,.8],[.055,3.4],[.09,3.5],[.04,3.6],[0,3.6]],2042922),e.tor(`paint`,n+.42,r.y0+3.55,-1.75,.42,.035,2042922,0,0,0,Math.PI),e.lathe(`paint`,n+.84,r.y0+3.1,-1.75,[[.34,0],[.3,.1],[.1,.24],[0,.44]],2376764),e.sph(`glow`,n+.84,r.y0+3.06,-1.75,.15,0xffc070),u.push([n+.84,r.y0+2.9,-1.5,1.2]))}}else for(let n=o+5,i=0;n<s;n+=r===4?9:13,i++){let n=d[(i*5+2)%d.length],r=n.x0+(n.x1-n.x0)*(.25+c2(i,3)*.5),a=A(n,r);t.chase&&n.x1-n.x0<8||(e.line(`steel`,[r,a,-.95],[r,a+2.5,-.95],.03,6712432,6),e.lathe(`paint`,r,a+2.4,-.95,[[.22,0],[.2,.05],[.06,.2],[0,.22]],2902596),e.sph(`glow`,r,a+2.36,-.95,.1,0xffd890),u.push([r,a+2.25,-.8,1]))}}(o,e,i,t,n,{wx0:d,wx1:f,top:p,bot:m,lamps:s,swing:u}),i.A.forEach((e,t)=>{let n=new sl,r=e.x1-e.x0,i=new b0;for(let e of[-r/2,r/2])i.line(`steel`,[e,0,.9],[e,-.7,-1],.03,7830656),i.line(`steel`,[e,0,.9],[e,.35,-1],.03,7830656);i.cyl(`steel`,0,-.02,.9,.035,r,0xa0a6aa,0,0,Math.PI/2);for(let e=0;e<7;e++){let n=-r/2+(e+.5)*r/7;i.box(`cloth`,n,.14,-.05,r/7,.035,2.02,e%2?0xf6ecd4:[0xc8342a,3112838,0xd9a02c][t%3],.18),i.box(`cloth`,n,-.13,.94,r/7-.01,.22,.02,e%2?0xf6ecd4:[0xc8342a,3112838,0xd9a02c][t%3],0,0,0,.01)}n.add(i.bake()),n.position.set((e.x0+e.x1)/2,e.y,0),a.add(n),c.push({k:`awn`,g:n,a:e})});for(let[t,n]of e.c||[])s.push([t,n+2,-.7,1]);return a.add(o.bake()),{root:a,lamps:s,anim:c,pieces:l,swing:u,top:p,bot:m,tris:o.count,used:g}}var Y=Math.PI,g2=(...e)=>{let t=new sl;return e.forEach(e=>t.add(e)),t},_2=new Map,X=(e,t)=>(_2.has(e)||_2.set(e,q(t)),_2.get(e).clone()),v2=(e,t,n,r,i,a=9080980)=>{e.cyl(`steel`,t,n,r,i,.09,5264986,Y/2,0,0,i,20),e.tor(`steel`,t,n,r,i,.03,a),e.cyl(`redlead`,t,n,r+Math.sign(r||1)*.05,i*.4,.05,0xffffff,Y/2)},y2=(e,t,n,r,i=.11,a=0xffb040)=>{e.cyl(`brass`,t,n,r,i*1.25,.1,0xd8a850,Y/2,0,0,i*1.25,16),e.sph(`glow`,t,n,r+.05,i,a,1,12,1,.5)},b2={buggy(){let e=X(`buggy`,e=>{e.lathe(`corr`,0,.34,0,[[0,0],[.34,.02],[.56,.42],[.58,.44],[.52,.42],[0,.36]],0xffffff,18),e.cyl(`concrete`,0,.72,0,.5,.06,0xd8d4ca,0,0,0,.5,18),e.box(`redlead`,0,.3,0,.9,.12,.6,0xffffff);for(let t of[-.12,.2])y2(e,t+.12,.56,.5,.085);e.line(`steel`,[-.55,.7,.2],[-.85,.95,.25],.025,0xaaaaaa),e.line(`steel`,[-.55,.7,-.2],[-.85,.95,-.25],.025,0xaaaaaa),e.line(`wood`,[-.85,.95,.27],[-.85,.95,-.27],.03,0xb08050)}),t=[-.3,.32].map(e=>{let t=X(`wh.2`,e=>{for(let t of[-.32,.32])v2(e,0,0,t,.21)});return t.position.set(e,.21,0),t});return{g:g2(e,...t),upd(n,r){t.forEach(e=>{e.rotation.z=-n.x/.21}),e.position.y=Math.abs(Math.sin(n.x*5))*.02,e.rotation.z=Math.sin(r*17)*.012}}},hotpot(){let e=X(`hotpot`,e=>{e.lathe(`rust`,0,.3,0,[[0,0],[.3,.02],[.4,.3],[.42,.62],[.45,.65],[.38,.64],[0,.5]],9075314,18);for(let t=0;t<10;t++)e.box(`glow`,.405*Math.cos(t*.628),.55,.405*Math.sin(t*.628),.06,.14,.06,0xff5a14,0,-t*.628);e.line(`steel`,[-.45,.5,0],[-.8,.95,0],.03,8947848);for(let t=0;t<8;t++)e.sph(`glow`,.24*Math.cos(t*2.4)*(t%3)/2,.92,.24*Math.sin(t*2.4)*(t%3)/2,.09,[0xff7a20,0xffb040,0xe04008][t%3],.7,6)}),t=X(`wh.17`,e=>{for(let t of[-.3,.3])v2(e,0,0,t,.17)});t.position.y=.17;let n=x2();return n.position.y=.95,{g:g2(e,t,n),upd(e,r){t.rotation.z=-e.x/.17;let i=e.hot===1?1:e.hot?.45:.16;n.scale.set(.8+i*.4,i*1.3,1),n.userData.t(r)},light:[0,1,0,0xff7a30]}},tamper(){let e=X(`tamper`,e=>{e.cyl(`redlead`,0,.72,0,.27,.42,0xffffff,0,0,0,.27,20),e.sph(`redlead`,0,.93,0,.27,0xffffff,.5,18),e.cyl(`steel`,0,1.1,0,.05,.12,0xaaaaaa),e.tor(`brass`,0,.62,0,.275,.022,0xd8a850,Y/2),y2(e,.1,.78,.24,.07),y2(e,-.1,.78,.24,.07);for(let t of[-.36,.36])e.line(`steel`,[0,.9,t*.6],[0,.98,t*1.25],.025,0xaaaaaa)});return{g:g2(e,X(`tfoot`,e=>{e.cyl(`steel`,0,.38,0,.09,.4,0xb8bcc0),e.cyl(`steel`,0,.09,0,.32,.18,5922916,0,0,0,.26,20)})),upd(t,n){let r=t.st===1?.18:t.st===2?-.1:Math.sin(n*22)*.012;e.position.y=-r}}},jackjaw(){let e=X(`jackjaw`,e=>{e.cyl(`steel`,0,.85,0,.19,.55,0xffffff,0,0,0,.22,16),e.box(`redlead`,0,1.16,0,.42,.2,.34,0xffd050),e.cyl(`steel`,0,1.24,0,.05,.85,0x999999,Y/2),e.lathe(`steel`,0,0,0,[[0,0],[.03,.05],[.07,.32],[.1,.55],[0,.6]],0xd0d4d8,12),y2(e,.09,.95,.2,.065,0xff5030),y2(e,-.09,.95,.2,.065,0xff5030),e.rope(`rubber`,[[0,1.2,-.1],[-.25,1.35,-.2],[-.4,1,-.3],[-.35,.6,-.3]],.03,4473924)});return{g:g2(e),upd(t,n){e.position.x=t.st===1?Math.sin(n*90)*.035:0,e.rotation.z=t.st===2?-t.vx*.045:0}}},gull(){let e=X(`gull`,e=>{e.sph(`cloth`,0,.2,0,.21,0xf6f4ee,.85,18,1.5,.85),e.sph(`cloth`,.3,.34,0,.13,0xffffff,1,16),e.cyl(`paint`,.45,.31,0,.05,.16,0xf0a030,0,0,-Y/2,.008,10);for(let t of[-.1,.1])e.sph(`gloss`in{}?`paint`:`chrome`,.36,.39,t,.03,1052688,1,10);e.box(`cloth`,-.36,.2,0,.26,.05,.2,5922920,0,0,.15,.02)}),t=e=>{let t=X(`wing`+e,t=>{t.box(`cloth`,0,0,e*.3,.32,.05,.6,0xe8e6e0,0,0,0,.022),t.box(`cloth`,-.05,0,e*.68,.2,.04,.3,5264990,0,e*.2,0,.018)});return t.position.set(0,.28,e*.12),t},n=t(1),r=t(-1);return{g:g2(e,n,r),flip:1,upd(t,i){let a=t.st===2?.5:Math.sin(i*9)*.65;n.rotation.x=-a,r.rotation.x=a,e.rotation.z=t.st===2?-.5:0}}},trolley(){let e=X(`trolley`,e=>{e.box(`steel`,0,.75,0,.75,.16,.5,5923432);for(let t of[-.25,.25])for(let n of[-.2,.2])e.cyl(`steel`,t,.62,n,.1,.07,0xb0b4b8,Y/2);e.box(`paint`,0,.35,0,.5,.42,.34,0xffc52e,0,0,0,.06),e.tor(`steel`,0,.03,0,.15,.05,9080980,0,0,-1.2,4.6),y2(e,.11,.4,.17,.06),y2(e,-.11,.4,.17,.06),e.box(`rubber`,0,.87,0,.8,.07,.6,0x9a3a30)});return{g:g2(e),upd(t,n){e.rotation.z=Math.sin(n*3)*.05,e.scale.y=1+(t.n,0)},rail:1}},spitter(){let e=X(`sleg`,e=>{for(let t=0;t<3;t++)e.line(`steel`,[0,.62,0],[.42*Math.cos(t*2.09+.5),0,.42*Math.sin(t*2.09+.5)],.035,8028292)}),t=X(`spitter`,e=>{e.cyl(`steel`,.05,0,0,.15,.62,6976120,0,0,Y/2,.15,18),e.cyl(`brass`,.5,0,0,.075,.4,0xd8a850,0,0,Y/2,.095,16),e.tor(`brass`,.7,0,0,.09,.025,0xe8c070,0,Y/2),e.box(`redlead`,-.15,.2,0,.32,.22,.26,0xffffff),e.sph(`glow`,-.15,.32,0,.09,0xff7a20,.8,8),y2(e,.1,.1,.15,.06,0xff6030),e.rope(`rubber`,[[-.3,0,0],[-.55,-.15,-.1],[-.6,-.5,-.2]],.035,4473924)});return t.position.y=.92,{g:g2(e,t),upd(e,n){t.position.x=e.st===1?Math.sin(n*80)*.02-.05:0;let r=e.st===1?1.3:1;t.scale.setScalar(1+(r-1)*.12)}}},slopper(){let e=X(`slopper`,e=>{e.box(`redlead`,0,.2,0,1,.16,.8,0xffffff);for(let t of[-.36,.36])for(let n of[-.4,.4])v2(e,t,.14,n,.14);e.lathe(`steel`,0,.3,0,[[.08,0],[.3,.1],[.5,.62],[.53,.64],[.46,.6],[0,.5]],0x9aa2a6,20),e.cyl(`concrete`,0,.86,0,.44,.08,0xd8d4ca,0,0,0,.44,20),y2(e,.16,.6,.4,.085),y2(e,-.16,.6,.4,.085)}),t=X(`spoon`,e=>{e.line(`steel`,[0,0,0],[0,.62,0],.035,0xaaaaaa),e.lathe(`steel`,0,.62,0,[[0,0],[.13,.04],[.17,.14]],9080980,14)});return t.position.set(-.2,.7,0),{g:g2(e,t),upd(e){t.rotation.z=e.st===1?1.1:e.t<.2?-.9+e.t*6:.3}}},plate(){let e=X(`plate`,e=>{e.box(`steel`,-.1,.42,0,.8,.4,.6,5923432,0,0,0,.06),e.cyl(`redlead`,-.15,.74,0,.22,.5,0xffffff,0,0,Y/2,.22,18),y2(e,.05,.5,.3,.08,0xff5030),e.cyl(`steel`,-.4,.95,.1,.05,.4,4473924)}),t=X(`wh.19`,e=>{for(let t of[-.3,.3])v2(e,0,0,t,.19)});t.position.set(-.3,.19,0);let n=t.clone();n.position.x=.2;let r=X(`shield`,e=>{e.box(`plate`,.5,.62,0,.09,1.15,1,0xffffff);for(let t=0;t<4;t++)e.box(`paint`,.552,.25+t*.27,0,.012,.11,.98,t%2?1579032:0xffc52e)}),i=X(`hood`,e=>{e.box(`plate`,0,.06,0,1.1,.08,1,0xffffff),e.rivets(-.5,.5,.06,.5,.2,.03,0xc0c4c8)});return i.position.set(-.05,1.15,0),{g:g2(e,t,n,r,i),upd(r,a,o){t.rotation.z=n.rotation.z=-r.x/.19*r.d;let s=+!!r.open;i.rotation.z+=((s?1.9:0)-i.rotation.z)*Math.min(1,o*12),i.position.x=-.05-i.rotation.z*.32,e.position.x=r.st===1?Math.sin(a*70)*.02:0}}},welder(){let e=X(`welder`,e=>{e.cyl(`steel`,0,.12,0,.42,.24,5923432,0,0,0,.36,22),e.cyl(`brass`,0,.5,0,.13,.55,0xd0a050),e.sph(`glow`,0,.86,0,.14,0x9fe0ff,1,14);for(let t of[-1,1])e.cyl(`steel`,t*.2,.86,0,.03,.2,3355443,0,0,Y/2)}),t=[-1,1].map(e=>{let t=X(`clam`+e,e=>{e.lathe(`plate`,0,0,0,[[.42,0],[.44,.02],[.4,.3],[.2,.42],[0,.45]],0xffffff,22),e.tor(`brass`,0,.02,0,.42,.025,0xd8a850,Y/2)});return t.position.y=.72,t});return t[1].visible=!1,{g:g2(e,...t),upd(e,n,r){let i=e.open?.42:0;t[0].position.y+=(.72+i-t[0].position.y)*Math.min(1,r*14),t[0].rotation.z+=((e.open?-.7:0)-t[0].rotation.z)*Math.min(1,r*14)},light:[0,.9,0,9427199],arc:1}},wire(){let e=[],t=new sl;for(let n=0;n<9;n++){let r=X(n===0?`whead`:`wseg`+n%2,e=>{n===0?(e.sph(`brass`,0,0,0,.17,0xd8a850,.8,14,1.3),e.cyl(`brass`,.2,.03,.06,.02,.16,0xffe0a0,0,0,Y/2),e.cyl(`brass`,.2,.03,-.06,.02,.16,0xffe0a0,0,0,Y/2),e.sph(`glow`,.08,.1,.1,.035,0xff5030),e.sph(`glow`,.08,.1,-.1,.035,0xff5030)):e.sph(n%2?`rubber`:`cloth`,0,0,0,.125,n%2?5263440:0xd0402c,.9,10,1.25)});e.push(r),t.add(r)}return{g:t,upd(t,n){e.forEach((e,r)=>{e.position.set(.55-r*.17,.15+Math.max(0,Math.sin(n*(t.hot===1?20:8)-r*.9))*.1,Math.sin(n*(t.hot===1?16:6)-r*.7)*.1)})},light:[0,.4,0,8376575],arc:1}},kettle(){let e=X(`kettle`,e=>{e.lathe(`brass`,0,.14,0,[[.2,0],[.36,.06],[.4,.26],[.3,.5],[.12,.58],[0,.59]],0xe0935a,24),e.sph(`brass`,0,.78,0,.055,3810328),e.rope(`brass`,[[.32,.3,0],[.5,.42,0],[.56,.62,0]],.05,0xe0935a),e.tor(`steel`,0,.66,0,.26,.022,3355443,0,0,0,Y),y2(e,.13,.42,.33,.065),y2(e,-.13,.42,.33,.065)}),t=[-1,1].map(e=>{let t=X(`kft`,e=>{e.sph(`brass`,.04,.05,0,.09,9067066,.6,10,1.4)});return t.position.set(e*.13,0,e*.1),t});return{g:g2(e,...t),upd(n,r){let i=n.st===1?.12:.03;e.rotation.z=Math.sin(r*(n.st===1?45:11))*i,e.scale.setScalar(n.st===1?1+n.t*.25:1),t.forEach((e,t)=>{e.position.y=Math.max(0,Math.sin(n.x*9+t*Y))*.08,e.position.x=(t?.13:-.13)+Math.cos(n.x*9+t*Y)*.07})}}}};function x2(){let e=new Cc({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float sx=length(modelMatrix[0].xyz),sy=length(modelMatrix[1].xyz);gl_Position=projectionMatrix*(c+vec4(position.x*sx,position.y*sy,.3,0.));}`,fragmentShader:`varying vec2 u;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=u;p.x+=(n(vec2(p.x*4.,p.y*3.-t*3.4))-.5)*.35*p.y;float d=1.-abs(p.x-.5)*2.6;float q=n(vec2(p.x*7.,p.y*4.-t*5.))*.6+n(vec2(p.x*15.,p.y*8.-t*8.))*.4;float a=smoothstep(.0,.55,d*(1.05-p.y)+q*.45-.32);vec3 c=mix(vec3(1.2,.18,.02),vec3(3.2,1.7,.5),smoothstep(.25,.95,a*(1.1-p.y)));gl_FragColor=vec4(c*a,a);}`}),t=new md(.9,1.4);t.translate(0,.65,0);let n=new W(t,e);return n.frustumCulled=!1,n.userData.t=t=>{e.uniforms.t.value=t},n.renderOrder=4,n}function S2(e){switch(e){case`spool`:return X(e,e=>{for(let t of[-.42,.42]){e.cyl(`wood`,0,0,t,.5,.09,0xc09a6c,Y/2,0,0,.5,26),e.tor(`steel`,0,0,t,.495,.024,6975604);for(let n=0;n<4;n++)e.box(`wood`,.25*Math.cos(n*1.57+.4),.25*Math.sin(n*1.57+.4),t+Math.sign(t)*.055,.44,.11,.03,0x9a7448,0,0,n*1.57+.4,.008);e.cyl(`steel`,0,0,t+Math.sign(t)*.06,.1,.05,0x9aa0a4,Y/2)}for(let t=0;t<7;t++)e.tor(`steel`,0,0,-.3+t*.1,.33,.055,t%2?4080712:5396572)});case`pipe`:return X(e,e=>{e.tube(`redlead`,0,0,0,.42,1.5,0xffffff,Y/2,0,0,.05,28);for(let t of[-.7,.7])e.tor(`steel`,0,0,t,.43,.045,0x9aa0a4);e.box(`paint`,0,.42,0,.12,.02,1.2,0xffd23a)});case`drum`:return X(e,e=>{e.push(0,0,-.44,Y/2,0,0),e.lathe(`redlead`,0,0,0,[[0,.02],[.42,.02],[.44,0],[.44,.27],[.46,.3],[.44,.33],[.44,.56],[.46,.59],[.44,.62],[.44,.88],[.42,.86],[0,.86]],8369344,26),e.cyl(`brass`,.25,.88,0,.05,.04,0xd8a850),e.pop(),e.box(`paint`,0,.3,.445,.3,.16,.01,0xffd23a)});case`brick`:return X(e,e=>{e.box(`paint`,0,0,0,.42,.18,.2,0xb05a3e,0,0,.3,.014),e.box(`paint`,.1,.17,.05,.4,.17,.2,0x9a4a34,0,.5,-.2,.014)});case`bolt`:return X(e,e=>{e.cyl(`steel`,0,0,0,.09,.42,0xc0c4c8),e.cyl(`steel`,0,.22,0,.18,.12,0x9aa0a4,0,0,0,.18,6)});case`bucket`:return X(e,e=>{e.lathe(`steel`,0,-.35,0,[[0,0],[.3,.01],[.4,.66],[.43,.68],[.37,.66],[0,.55]],0x9aa2a6,20),e.cyl(`concrete`,0,.22,0,.36,.05,0xd8d4ca,0,0,0,.36,18)});case`crate`:return X(e,e=>{e.box(`wood`,0,0,0,1,1,1,0xb08a60);for(let t of[-1,1])for(let n of[-1,1])e.box(`wood`,t*.45,0,n*.5,.12,1.04,.05,9070660),e.box(`wood`,0,t*.45,n*.5,1.04,.12,.05,9070660);e.box(`paint`,0,0,.53,.3,.3,.01,0xd03a28,0,0,.785)});case`coal`:return X(e,e=>{for(let t=0;t<5;t++)e.sph(`rust`,Math.cos(t*1.3)*.12,Math.sin(t*2.1)*.1,Math.sin(t*1.3)*.12,.14,2499103,.9,5)});case`rivet`:return X(e,e=>{e.cyl(`glow`,0,0,0,.055,.3,0xff7a20,0,0,Y/2),e.sph(`glow`,.13,0,0,.11,0xffb050,1,10)});case`slop`:return X(e,e=>{e.sph(`concrete`,0,0,0,.27,0xe0dcd2,.85,10),e.sph(`concrete`,.12,.12,.05,.14,0xe0dcd2,1,8),e.sph(`concrete`,-.14,-.05,.08,.13,0xe0dcd2,1,8)});case`wave`:{let e=x2();e.scale.set(.9,.5,1);let t=g2(e);return t.userData.t=e.userData.t,t}default:return X(`hail`,e=>e.sph(`glass`,0,0,0,.18,0xffffff))}}var C2={rivet:()=>{let e=new b0;return e.cyl(`brass`,0,-.07,0,.075,.26,0xffc85a,0,0,0,.075,12),e.dome(`brass`,0,.06,0,.17,0xffd878,0,0,0,14),e.cyl(`brass`,0,.05,0,.17,.03,0xffd878,0,0,0,.17,14),e},secret:()=>q(e=>{e.cyl(`cloth`,0,0,0,.13,.75,4159672,0,0,Y/2.6,.13,18),e.cyl(`cloth`,0,0,0,.09,.78,0xf0f4ff,0,0,Y/2.6,.09,14),e.tor(`cloth`,0,0,0,.14,.025,0xd03a28,Y/2,Y/2-1.2,0)}),hat:()=>q(e=>{e.sph(`paint`,0,0,0,.27,0xffd22e,.8,22),e.cyl(`paint`,0,-.03,.03,.36,.035,0xffd22e,0,0,0,.34,26),e.box(`paint`,0,.12,0,.06,.22,.52,0xf0b818,0,0,0,.025),e.cyl(`glow`,0,.08,.26,.05,.05,0xfff0c0,Y/2)}),whistle:()=>q(e=>{e.cyl(`brass`,0,0,0,.17,.62,0xe0b050,0,0,Y/2,.17,18),e.box(`brass`,.1,.2,0,.14,.18,.12,0xe8c070),e.lathe(`brass`,.28,0,0,[[.1,0],[.1,.1],[.24,.32],[.25,.32]],0xe8c070,20,0,0,-Y/2)}),canvas:()=>q(e=>{for(let t=0;t<6;t++)e.add(`cloth`,new gd(.4,8,6,t*Y/3,Y/3,0,Y/2.2),0,0,0,0,0,0,t%2?0xf6ecd4:3112838);for(let t=0;t<6;t++)e.line(`cloth`,[.39*Math.cos(t*Y/3),.05,.39*Math.sin(t*Y/3)],[0,-.35,0],.01,0xd8c8a8,4);e.box(`cloth`,0,-.4,0,.2,.14,.14,9067056)}),magnet:()=>q(e=>{e.tor(`paint`,0,0,0,.23,.08,0xd03024,0,0,0,Y,20);for(let t of[-1,1])e.cyl(`paint`,t*.23,-.09,0,.08,.18,0xd03024),e.cyl(`chrome`,t*.23,-.23,0,.082,.12,0xffffff)}),life:()=>q(e=>{e.sph(`cloth`,0,0,0,.24,0xe07028,.88,18);for(let t of[-1,1])e.cyl(`cloth`,t*.15,.2,0,.09,.2,0xe07028,0,0,-t*.3,.01,10),e.sph(`chrome`,t*.09,.02,.21,.035,1052688,1,10);e.sph(`cloth`,0,-.08,.17,.12,0xfff4e4,.7,12),e.sph(`chrome`,0,-.03,.29,.03,1576976,.8,8),e.cyl(`cloth`,0,.12,0,.225,.08,0xc83228,0,0,0,.17,18)}),favour:{1:()=>q(e=>{e.lathe(`brass`,0,-.2,0,[[.16,0],[.25,.05],[.26,.2],[.12,.34],[0,.36]],0xe0a070,20),e.tor(`steel`,0,.14,0,.16,.02,3355443,0,0,0,Y),e.line(`brass`,[.2,-.08,0],[.4,.08,0],.035,0xe0a070)}),2:()=>q(e=>{e.line(`wood`,[0,-.35,0],[0,.15,0],.03,0xc09050),e.box(`brass`,0,.2,0,.5,.05,.05,0xe0b050),e.box(`rubber`,0,.25,0,.5,.07,.02,3355443)}),3:()=>q(e=>{e.line(`wood`,[-.4,-.2,0],[.4,.2,0],.016,9062948),e.line(`cloth`,[-.38,-.24,.02],[.4,.15,.02],.008,0xffffff),e.sph(`brass`,-.4,-.21,0,.035,0xe0b050)}),4:()=>q(e=>{e.cyl(`brass`,0,0,0,.24,.07,0xe0b050,Y/2,0,0,.24,26),e.cyl(`paint`,0,0,.04,.2,.01,0xfff8e8,Y/2,0,0,.2,26),e.box(`paint`,0,.06,.05,.02,.13,.01,1118481),e.box(`paint`,.05,0,.05,.1,.02,.01,1118481),e.tor(`brass`,0,.28,0,.05,.015,0xe0b050)}),5:()=>q(e=>{e.box(`paint`,0,0,0,.5,.34,.28,2762274,0,0,0,.03),e.cyl(`brass`,0,0,.2,.12,.16,0xd8b050,Y/2),e.sph(`glass`,0,0,.27,.09,8956620,1,14),e.cyl(`chrome`,.32,.18,0,.13,.03,0xffffff,Y/2,0,0,.16,20)})}},w2=900,T2=class{constructor(e){let t=new ip;t.setAttribute(`position`,new Ss([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(w2*4),this.b=new Float32Array(w2*4),this.c=new Float32Array(w2*4);for(let[e,n]of[[`iP`,this.a],[`iC`,this.b],[`iV`,this.c]]){let r=new yu(n,4);r.setUsage(cr),t.setAttribute(e,r)}this.g=t;let n=new Cc({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 iP,iC,iV;varying vec2 u;varying vec4 c;varying float k;varying float sd;void main(){u=position.xy+.5;c=iC;k=iV.w;sd=iP.x*3.7+iP.y;vec4 v=modelViewMatrix*vec4(iP.xyz,1.);vec2 q=position.xy*iP.w;if(k<.5){vec2 d=(viewMatrix*vec4(iV.xyz,0.)).xy;float l=length(d);if(l>.01){d/=l;float s=1.+l*.55;q=vec2(d.x*position.x*s-d.y*position.y,d.y*position.x*s+d.x*position.y)*iP.w;}}v.xy+=q;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 u;varying vec4 c;varying float k;varying float sd;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(u-.5)*2.;float a;if(k<.5){a=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(c.rgb*a*c.a,0.);return;}a=smoothstep(1.,.15,d+ (n(u*4.+sd)-.5)*.9)*(k>1.5?1.:.75);gl_FragColor=vec4(c.rgb*a*c.a,a*c.a);}`});this.m=new W(t,n),this.m.frustumCulled=!1,this.m.renderOrder=6,e.add(this.m),this.p=Array.from({length:w2},()=>({on:0})),this.i=0,this.bits=[];let r=new gc(1,1,1);this.bm=new ed(r,new yd({roughness:.8}),160),this.bm.frustumCulled=!1,this.bm.castShadow=!0,this.bm.instanceColor=new yu(new Float32Array(480).fill(1),3),e.add(this.bm),this.bi=0;for(let e=0;e<160;e++)this.bits.push({on:0});this.M=new H,this.Z=new H().makeScale(0,0,0);for(let e=0;e<160;e++)this.bm.setMatrixAt(e,this.Z);this.density=1}one(e,t,n,r,i,a,o,s,c,l,u,d,f=0,p=0,m=0,h=0){let g=this.p[this.i=(this.i+1)%w2];Object.assign(g,{on:1,x:e,y:t,z:n,vx:r,vy:i,vz:a,s:o,life:s,max:s,r:c,g:l,b:u,a:d,kind:f,grow:p,grav:m,drag:h})}sparks(e,t,n=14,r=6,i=[4,1.8,.4]){n*=this.density;for(let a=0;a<n;a++){let n=Math.random()*6.28,a=r*(.3+Math.random());this.one(e,t,.5+Math.random()*.4,Math.cos(n)*a,Math.sin(n)*a+2,(Math.random()-.3)*a*.6,.06+Math.random()*.05,.3+Math.random()*.4,...i,1,0,0,16,1)}}puff(e,t,n=6,r=.5,i=[.6,.56,.5],a=.8,o=.4){n*=this.density;for(let s=0;s<n;s++)this.one(e+(Math.random()-.5)*r,t+Math.random()*r*.4,.3+Math.random()*.6,(Math.random()-.5)*2.4,a*(.4+Math.random()),.3,r*(.6+Math.random()*.6),.5+Math.random()*.5,...i,o,1,1.6,0,2.4)}fluff(e,t,n=16){for(let r=0;r<n;r++){let n=Math.random()*6.28,r=1+Math.random()*3.4;this.one(e,t,.5,Math.cos(n)*r,Math.sin(n)*r+1.5,.5,.12+Math.random()*.14,.9+Math.random()*.8,1,.97,.9,.95,2,.1,1.6,2.6)}}splash(e,t,n=6){for(let r=0;r<n*this.density;r++)this.one(e+(Math.random()-.5)*.4,t+.03,.4,(Math.random()-.5)*3,1.5+Math.random()*2,.4,.045,.35,.6,.72,.85,.7,1,0,12,0)}chunks(e,t,n=8,r=0x9a6a48,i=.14,a=5){let o=new U(r);for(let r=0;r<n;r++){let n=this.bi=(this.bi+1)%160,r=this.bits[n];Object.assign(r,{on:1.6,x:e,y:t,z:.3+Math.random()*.5,vx:(Math.random()-.5)*a*2,vy:Math.random()*a+1.5,vz:Math.random()*3,rx:Math.random()*6,ry:Math.random()*6,w:(Math.random()-.5)*14,sx:i*(.5+Math.random()),sy:i*(.4+Math.random()*.6),sz:i*(.5+Math.random())}),this.bm.setColorAt(n,o.clone().multiplyScalar(.7+Math.random()*.5))}this.bm.instanceColor.needsUpdate=!0}ring(e,t,n=[2.4,1.6,.5],r=22,i=5){for(let a=0;a<r;a++){let o=a/r*6.28;this.one(e,t,.6,Math.cos(o)*i,Math.sin(o)*i,0,.12,.45,...n,1,0,0,0,3)}}steam(e,t,n,r,i,a){let o=46*a*this.density;for(let a=0;a<o+Math.random();a++){let a=i*2.6;this.one(e+(Math.random()-.5)*.2,t+(Math.random()-.5)*.12,.2+Math.random()*.4,n*a+(Math.random()-.5)*1.1,r*a+(Math.random()-.5)*.9,0,.32,.42+Math.random()*.2,.92,.94,.97,.42,1,1.8,-1,1.2)}}update(e){let t=0;for(let n of this.p){if(!n.on)continue;if(n.life-=e,n.life<=0){n.on=0;continue}let r=Math.max(0,1-n.drag*e);n.vx*=r,n.vy=n.vy*r-n.grav*e,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=n.life/n.max,a=n.s*(1+n.grow*(1-i));this.a.set([n.x,n.y,n.z,a],t*4),this.b.set([n.r,n.g,n.b,n.a*(n.kind?Math.min(1,i*1.8)*Math.min(1,(1-i)*9+.2):i)],t*4),this.c.set([n.vx,n.vy,n.vz,n.kind],t*4),t++}this.g.instanceCount=t;for(let e of[`iP`,`iC`,`iV`]){let n=this.g.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,t*4),n.needsUpdate=t>0}let n=0,r=this.e||=new no,i=this.q||=new xr,a=this.v||=new B,o=this.s||=new B;this.bits.forEach((t,s)=>{if(!t.on)return;if(t.on-=e,n=1,t.on<=0){t.on=0,this.bm.setMatrixAt(s,this.Z);return}t.vy-=22*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rx+=t.w*e,t.ry+=t.w*.7*e;let c=Math.min(1,t.on*3);this.M.compose(a.set(t.x,t.y,t.z),i.setFromEuler(r.set(t.rx,t.ry,0)),o.set(t.sx*c,t.sy*c,t.sz*c)),this.bm.setMatrixAt(s,this.M)}),n&&(this.bm.instanceMatrix.needsUpdate=!0)}},E2=(e,t,n)=>e+(t-e)*n,e4=(e,t,n)=>Math.min(n,Math.max(t,e)),t4=(e,t,n,r)=>E2(e,t,1-Math.exp(-n*r)),n4=Math.PI,r4={laptop:{px:921600,shells:6,ao:0,shadow:1024,bloom:1,dens:.6,msaa:0,city:1},p1080:{px:2073600,shells:12,ao:0,shadow:2048,bloom:1,dens:1,msaa:4,city:1},p1440:{px:3686400,shells:14,ao:1,shadow:2048,bloom:1,dens:1,msaa:4,city:1},p2160:{px:8294400,shells:18,ao:1,shadow:4096,bloom:1,dens:1.2,msaa:4,city:1}},i4={"1-4":`adair`,"2-4":`lunt`,"3-2":`rosa`,"4-4":`quill`,"5-4":`davy`},a4={gobbler:`joss`,thumper:`mags`,twins:`ivo`,organ:`bea`,hobnail:`dov`},o4=class{constructor(e,t){this.set=t;let n=this.r=new e0({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!!window.__shots});n.shadowMap.enabled=!0,n.shadowMap.type=2,n.toneMapping=6,n.info.autoReset=!1,s0(Math.min(8,n.capabilities.getMaxAnisotropy())),this.cam=new tl(35,1,.5,900),this.cx=0,this.cy=0,this.cz=15.5,this.shake=0,this.scale=1,this.scene=new dl,this.time=0,this.hitstop=0,this.quality(t.quality||`auto`)}quality(e){this.qn=e;let t=e===`auto`?`p1080`:e;this.q=r4[t]||r4.p1080,this.auto=e===`auto`,this.resize()}resize(){let e=Math.max(2,window.innerWidth),t=Math.max(2,window.innerHeight),n=window.devicePixelRatio||1,r=this.auto?8294400:this.q.px,i=Math.min(1,Math.sqrt(r/(e*t*n*n)))*this.scale;this.r.setPixelRatio(n*i),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.build()}build(){let e=this.r,t=e.getDrawingBufferSize(new z);this.comp&&(this.comp.dispose(),this.rt?.dispose()),this.rt=new _i(t.x,t.y,{type:Ee,samples:this.q.msaa});let n=this.comp=new sy(e,this.rt);if(n.setPixelRatio(1),n.setSize(t.x,t.y),n.addPass(this.rp=new cy(this.scene,this.cam)),this.q.ao){let e=new wy(this.scene,this.cam,t.x,t.y);e.updateGtaoMaterial({radius:.55,distanceExponent:1.6,thickness:1.2,scale:1.25,samples:12}),e.blendIntensity=.9;let r=e.overrideVisibility.bind(e);e.overrideVisibility=()=>{r(),this.noAO?.forEach(e=>{e.userData._v=e.visible,e.visible=!1})};let i=e.restoreVisibility.bind(e);e.restoreVisibility=()=>{i(),this.noAO?.forEach(e=>{e.visible=e.userData._v})},n.addPass(e)}this.q.bloom&&(this.bloom=new uy(new z(t.x/2,t.y/2),.34,.55,1),n.addPass(this.bloom)),n.addPass(new fy),this.q.msaa||n.addPass(new gy(t.x,t.y)),this.grade=new iy({uniforms:{tDiffuse:{value:null},t:{value:0},v:{value:.3},sat:{value:1.12},con:{value:1.07},dark:{value:0},lp:{value:new z(.5,.5)},asp:{value:1.7},hurt:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,v,sat,con,dark,asp,hurt;uniform vec2 lp;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+t)*43758.5);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;vec2 d=u-.5;c*=1.-v*smoothstep(.25,.85,length(d*vec2(1.,.8))*1.25);if(dark>0.){vec2 q=(u-lp)*vec2(asp,1.);float k=smoothstep(.36,.10,length(q));c*=mix(1.,.10+.98*k,dark);}c=mix(c,c*vec3(1.1,.75,.7),hurt);c+=(h(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(max(c,0.),1.);}`}),this.grade.material.uniforms,n.addPass(this.grade)}clear(){let e=this.scene;e.traverse(e=>{e.isMesh&&e.geometry&&!e.isSkinnedMesh&&e.userData.own&&e.geometry.dispose()}),e.clear(),this.env?.dispose(),u2.clear()}load(e,t={}){this.clear();let n=this.scene,r=e.L,i=this.pl=r.place||+r.id[0]||1,a=this.look=e2(i,e.shift);this.w=e,this.opt=t,this.noAO=[],n.fog=new ul(a.fog,a.fogD),this.r.toneMappingExposure=a.exp,this.sky=n2(a),n.add(this.sky),this.env=function(e,t,n){let r=new dl,i=n2(t);i.material=i.material.clone(),i.material.depthTest=!1,r.add(i);let a=new W(new fd(60,60,30,40,1,!0),new hs({color:Ty(t.fog).multiplyScalar(.55),side:1}));a.position.y=-16,r.add(a);let o=Ty(t.lamp);for(let e=0;e<9;e++){let n=e*2.4,i=new W(new gc(2+e%3,5,1),new hs({color:o.clone().multiplyScalar(t.win>.2?5:1.6)}));i.position.set(Math.cos(n)*26,-1+e%4*3,Math.sin(n)*26),i.lookAt(0,0,0),r.add(i)}let s=new hm(e),c=s.fromScene(r,.02,.1,500);return s.dispose(),c.texture}(this.r,a),n.environment=this.env,n.environmentIntensity=a.env,t0.wet.value=a.wet,t0.rain.value=a.rain,t0.moss.value=a.moss,nv.uWet.value=a.rain*.5,this.hemi=new vf(a.hemi[0],a.hemi[1],a.hemi[2]*1.15),n.add(this.hemi);let o=this.sun=new rp(a.sunC,a.sunI);o.castShadow=!0,o.shadow.mapSize.setScalar(this.q.shadow),Object.assign(o.shadow.camera,{left:-19,right:19,top:15,bottom:-13,near:1,far:90}),o.shadow.bias=-4e-4,o.shadow.normalBias=.035,o.shadow.radius=3,n.add(o,o.target),this.sdir=new B(...a.sun).normalize();let s=new rp(a.glow,a.sunI*.28+.25);s.position.set(a.sun[0]*-20,9,-16),n.add(s,s.target),this.rim=s,n.add(function(e,t){let n=new sl,r=t[0]-70,i=t[1]+70,a=[],o=0;for(let[t,n,s,c]of[[-34,3.2,26,1],[-58,4.2,44,1.5],[-96,6,70,2.3],[-150,9,100,3.6]])for(let l=r-Math.abs(t)*.7;l<i+Math.abs(t)*.7;l+=n*3*(.8+r2(o,5)*.7)){o++;let r=s*(.35+r2(o)*.9),i=n*(1.4+r2(o,2)),u=e.cityY-30,d=i,f=r+(e.cityY<-20?30:34),p=1+Math.floor(r2(o,3)*3.4);for(let e=0;e<p;e++){let n=f/p*(e?.7:1.4);a.push([l+(r2(o,9)-.5)*3,u+n/2,t-r2(o,4)*8,d,n,d*.9,r2(o,6)]),u+=n,d*=.68}r2(o,7)>.55&&a.push([l,u+4*c,t,.35*c,8*c,.35*c,2])}let s=new yd({roughness:.85,metalness:.05}),c={uW:{value:e.win},uL:{value:Ty(e.lamp)},gT:t0.time};s.onBeforeCompile=e=>{Object.assign(e.uniforms,c),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aS;varying vec3 vB;varying vec4 vS;varying vec3 vNn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vB=position*aS.xyz;vS=aS;vNn=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vB;varying vec4 vS;varying vec3 vNn;uniform float uW,gT;uniform vec3 uL;float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 q=abs(vNn.x)>.5?vB.zy:vB.xy;float sz=vS.x>14.?1.7:1.15;vec2 gq=q/vec2(sz,sz*1.45);vec2 id=floor(gq),f=fract(gq);float wn=step(.27,f.x)*step(f.x,.73)*step(.2,f.y)*step(f.y,.74)*step(abs(vNn.y),.5)*step(vS.w,1.5);float pil=step(.9,fract(q.x/(sz*3.)))*.25;vec3 bc=mix(vec3(.16,.13,.12),vec3(.34,.30,.27),vS.w);bc=mix(bc,vec3(.22,.12,.09),step(.72,vS.w));diffuseColor.rgb=bc*(1.-pil)*(.8+.2*hq(id*.3));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.04,.06),wn);float on=step(1.-uW,hq(id+vS.w*77.))*wn;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=on*mix(uL,vec3(1.,.62,.30),hq(id+3.))*(.14+.62*hq(id+11.));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(roughness,.12,wn);`)};let l=new gc(1,1,1),u=new ed(l,s,a.length),d=new Float32Array(a.length*4),f=new H;if(a.forEach((e,t)=>{f.makeScale(e[3],e[4],e[5]),f.setPosition(e[0],e[1],e[2]),u.setMatrixAt(t,f),d.set([e[3],e[4],e[5],e[6]],t*4)}),l.setAttribute(`aS`,new yu(d,4)),u.frustumCulled=!1,n.add(u),e.sea){let r=new W(new md(1400,700,1,1),new yd({color:2054758,roughness:.12,metalness:.1}));r.material.onBeforeCompile=e=>{e.uniforms.gT=t0.time,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;uniform float gT;`).replace(`#include <normal_fragment_maps>`,`vec2 w=vP.xy;float a=0.,b=0.;for(int i=1;i<6;i++){float k=.05*pow(1.9,float(i));vec2 dd=vec2(cos(float(i)*2.3),sin(float(i)*2.3));float ph=dot(dd,w)*k+gT*(.5+.3*float(i));a+=dd.x*cos(ph)*.10;b+=dd.y*cos(ph)*.10;}float dk=1./(1.+length(vViewPosition)*.004);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*dk);`)},r.rotation.x=-Math.PI/2,r.position.set((t[0]+t[1])/2,e.cityY-6,-120),n.add(r)}return e.cloudsea&&n.add(function(e,t){let n=new sl,r=new Cc({transparent:!0,depthWrite:!1,uniforms:{t:t0.time,a:{value:Ty(e.low).lerp(Ty(`#ffffff`),.35)},b:{value:Ty(e.mid).multiplyScalar(.7)}},vertexShader:`varying vec2 u;varying float z;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);z=p.z;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 u;varying float z;uniform float t;uniform vec3 a,b;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,k=.5;for(int i=0;i<5;i++){s+=k*n(p);p=p*2.1+1.7;k*=.5;}return s;}void main(){vec2 p=u*vec2(26.,4.)+vec2(t*.05+z*.7,z);float q=fb(p),q2=fb(p+vec2(.25,.3));float e=smoothstep(1.,.35,u.y+(.5-q)*.9);vec3 c=mix(b,a,clamp(.5+(q-q2)*3.+u.y*.35,0.,1.));gl_FragColor=vec4(c,e*smoothstep(0.,.08,u.x)*smoothstep(1.,.92,u.x));}`});return[[-26,-20,22],[-44,-16,26],[-74,-10,34],[-120,-2,48],[-14,-26,18]].forEach(([e,i,a])=>{let o=new W(new md(t[1]-t[0]+160-e*2,a),r);o.position.set((t[0]+t[1])/2,i-6,e),o.renderOrder=2,n.add(o)}),n}(e,t)),n}(a,r.w)),this.stage=h2(r,i,a,t),n.add(this.stage.root),i===1&&n.add(function(e,t){let n=new sl,r=new yd({map:function(){if(p2)return p2;let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let t=e.getContext(`2d`);return f2.forEach(([e,n,r,i],a)=>{let o=a%4*512,s=Math.floor(a/4)*512;t.save(),t.translate(o,s),t.fillStyle=r,t.fillRect(0,0,512,512),t.strokeStyle=i,t.lineWidth=10,t.strokeRect(22,22,468,468),t.fillStyle=i,t.globalAlpha=.9;for(let e=0;e<14;e++)t.save(),t.translate(256,250),t.rotate(e/14*Math.PI*2),t.globalAlpha=.13,t.beginPath(),t.moveTo(0,0),t.lineTo(-30,-420),t.lineTo(30,-420),t.fill(),t.restore();t.globalAlpha=1,t.textAlign=`center`,t.font=`92px Bungee, Impact, sans-serif`,t.fillText(e,256,138),t.beginPath(),t.arc(256,252,82,0,7),t.fill(),t.fillStyle=r,t.beginPath(),a%4==0?(t.moveTo(256,190),t.lineTo(310,300),t.lineTo(202,300)):a%4==1?t.rect(222,205,68,100):a%4==2?t.arc(256,252,48,0,7):(t.arc(236,270,26,0,7),t.rect(256,190,12,84)),t.fill(),t.fillStyle=i,t.font=`52px Bungee, Impact, sans-serif`,n.split(`
`).forEach((e,n)=>t.fillText(e,256,394+n*54,440)),t.globalAlpha=.22;for(let e=0;e<90;e++)t.fillStyle=e%2?`#000`:`#fff`,t.fillRect(Math.random()*512,Math.random()*512,Math.random()*60,1+Math.random()*2);t.restore()}),p2=new ld(e),p2.colorSpace=nr,p2.anisotropy=8,p2}(),roughness:.75}),i=0;return t.G.filter(e=>e.st===`ground`&&e.solid<0).forEach(e=>{for(let t=e.x0+2;t<e.x1-1;t+=3.1){let a=(i*5+3)%8;i++;let o=new md(1.25,1.6),s=o.attributes.uv;for(let e=0;e<4;e++)s.setXY(e,(a%4+s.getX(e))/4,1-(Math.floor(a/4)+1-s.getY(e))/2);let c=new W(o,r);c.position.set(t,e.y0+1.5,-2.86),c.rotation.z=(c2(i)-.5)*.07,c.receiveShadow=!0,n.add(c)}}),n}(r,e.s)),this.rain=function(e){if(!e.rain)return null;let t=Math.round(2600*e.rain),n=new ip;n.setAttribute(`position`,new Ss([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t*4);for(let e=0;e<t;e++)r.set([r2(e),r2(e,1),r2(e,2),r2(e,3)],e*4);n.setAttribute(`r`,new yu(r,4)),n.instanceCount=t;let i=new W(n,new Cc({transparent:!0,depthWrite:!1,uniforms:{t:t0.time,w:{value:0},c:{value:Ty(e.sunC).lerp(Ty(e.lamp),.25).multiplyScalar(.75)}},vertexShader:`attribute vec4 r;uniform float t,w;varying float a;void main(){vec3 b=vec3(30.,24.,19.);vec3 p=r.xyz*b;p.y-=t*(19.+r.w*7.);p.x+=w*t*0.-(.12+w*.05)*p.y;vec3 o=cameraPosition+vec3(-15.,-12.,-24.);p=mod(p-o,b)+o;float l=.32+.5*r.w;vec3 q=p+vec3(position.x*.007*(1.+(cameraPosition.z-p.z)*.05)-(.12+w*.05)*position.y*l,position.y*l,0.);a=.07+.17*r.w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,fragmentShader:`uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a);}`}));return i.frustumCulled=!1,i.renderOrder=5,i}(a),this.rain&&(n.add(this.rain),this.noAO.push(this.rain)),this.fx=new T2(n),this.fx.density=this.q.dens,this.noAO.push(this.fx.m,this.sky),this.pool=Array.from({length:5},()=>{let e=new ep(a.lamp,0,13,1.7);return e.position.set(0,-999,0),n.add(e),e}),this.hero=new ep(0xfff0dc,a.sunI<2?16:5,8,1.7),n.add(this.hero);let c=new hl({map:function(){if(u4)return u4;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.12,`rgba(255,255,255,.45)`),n.addColorStop(.4,`rgba(255,255,255,.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),u4=new ld(e)}(),color:a.lamp,blending:2,transparent:!0,depthWrite:!1,opacity:a.sunI<2?.5:.14,fog:!1});this.halos=this.stage.lamps.map(([e,t,r,i],a)=>{let o=new nu(c);return o.position.set(e,t,r+.3),o.scale.setScalar(3.2*i),n.add(o),this.noAO.push(o),o});let l=new Cc({transparent:!0,depthWrite:!1,uniforms:{t:t0.time,c:{value:new U(a.fog).lerp(new U(a.low),.4)},a:{value:a.storm?.34:a.sunI<2?.26:.16}},vertexShader:`varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 u;varying vec3 w;uniform float t,a;uniform vec3 c;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=w.xy*vec2(.045,.09)+vec2(t*.05+w.z,0.);float q=n(p)*.6+n(p*2.3+4.)*.3+n(p*5.)*.1;float e=smoothstep(0.,.2,u.y)*smoothstep(1.,.7,u.y);gl_FragColor=vec4(c,smoothstep(.3,.85,q)*a*e);}`});for(let e of[-6.6,-14,-26]){let t=new W(new md(r.w[1]-r.w[0]+90-e*3,r.yr[1]-r.yr[0]+34),l);t.position.set((r.w[0]+r.w[1])/2,(r.yr[0]+r.yr[1])/2,e),t.renderOrder=1,n.add(t),this.noAO.push(t)}this.nell=new fv(`nell`,{shells:this.q.shells}),n.add(this.nell.root),this.nell.root.scale.setScalar(1.04),this.hatM=C2.hat(),this.hatM.scale.setScalar(1.18),this.hatM.position.set(0,.43,0),this.nell.bones.head.add(this.hatM),this.para=C2.canvas(),this.para.scale.setScalar(3.4),n.add(this.para),this.pz=0,this.ry=n4/2,this.otis=new fv(`otis`,{shells:Math.min(8,this.q.shells)}),this.otis.root.visible=!1,n.add(this.otis.root),this.crane=function(){let e=new sl,t=q(e=>{e.box(`redlead`,0,0,0,4.6,2.8,3.4,0xffffff,0,0,0,.1),e.box(`corr`,0,1.55,0,5,.22,3.8,0xffffff),e.box(`steel`,-3.2,-.3,0,2.2,1.8,3,6976120,0,0,0,.12);for(let t of[1.72])e.box(`steel`,1,.45,t,1.6,1,.1,3817540),e.rivets(-2,2.1,-1.1,t,.35,.06,0xc09080),e.rivets(-2,2.1,1.1,t,.35,.06,0xc09080),e.box(`paint`,-.9,-.2,t+.02,1.4,.7,.04,0xffd23a),e.box(`paint`,-.9,-.2,t+.05,1.25,.55,.02,1710618);e.cyl(`steel`,-1.5,2.8,-.5,.36,2.6,4868682,0,0,0,.44),e.cyl(`steel`,0,-1.7,0,1.6,.7,5922916,0,0,0,1.3,28)}),n=[.62,1.4].map(e=>{let n=new W(new gd(.26,20,14),new hs({color:0xffffff}));return n.position.set(e,.45,1.78),n.scale.z=.5,t.add(n),n}),r=q(e=>{e.push(0,0,0,0,0,-Y/2),e.lattice(`redlead`,0,0,13,0,.9,0xffffff),e.pop(),e.line(`steel`,[0,2.4,0],[12.6,.4,0],.03,6710886,5),e.line(`steel`,[0,2.4,0],[6.4,.4,0],.03,6710886,5),e.line(`redlead`,[0,0,0],[0,2.4,0],.12,0xffffff,8),e.cyl(`steel`,13,0,0,.34,.5,9080980,Y/2,0,0,.34,20)});r.position.set(1.6,1.2,.4);let i=q(e=>{e.cyl(`redlead`,0,.45,0,.42,.4,0xffffff,0,0,0,.34,20);for(let t=0;t<4;t++)e.push(0,.2,0,0,t*1.57+.78,0),e.box(`steel`,.4,0,0,.5,.13,.18,9081496,0,0,-.5,.03),e.box(`steel`,.56,-.32,0,.13,.5,.17,0x9aa2a8,0,0,-.28,.03),e.pop()}),a=q(e=>e.cyl(`steel`,0,.5,0,.035,1,6975604,0,0,0,.035,6)),o=q(e=>e.lattice(`redlead`,0,-60,-1.9,0,1.7,0xf0e0d8));return e.add(t,r,i,a,o),new B,{g:e,x:0,y:0,cx:0,cy:0,angry:0,upd(o,s,c,l){this.x+=(c.bx-this.x)*Math.min(1,s*.7),this.y+=(c.by-this.y)*Math.min(1,s*.8),e.position.set(this.x,this.y,-7.5);let u=c.x<this.x+1?-1:1;e.scale.x=1,this.a=(this.a??0)+((u<0?Y:0)-(this.a??0))*Math.min(1,s*2.4),r.rotation.set(0,this.a*.92-.35,.1+Math.sin(o*.7)*.02),this.cx+=(c.x-this.cx)*Math.min(1,s*5),this.cy+=(c.y+1-this.cy)*Math.min(1,s*5),i.position.set(this.cx-this.x,this.cy-this.y,7),i.rotation.y=o*.6,i.rotation.z=Math.sin(o*2)*.06,a.position.set(this.cx-this.x,this.cy-this.y+.5,7),a.scale.set(1,14,1),t.rotation.z=Math.sin(o*13)*.004,t.rotation.y=-.12+Math.sin(o*.5)*.05;let d=c.tell?1:.35+.1*Math.sin(o*2);n.forEach(e=>e.material.color.setRGB(4.2*d,(c.tell?.35:1.25)*d,.06*d)),i.visible=a.visible=c.on}}}(),n.add(this.crane.g),this.crane.x=e.p.x+10,this.crane.y=e.p.y+13,this.crane.cx=this.crane.x,this.crane.cy=this.crane.y,this.crane.g.visible=!t.title||t.crane!==!1,this.foes=e.E.map(e=>{let t=(e=>b2[e]())(e.k);if(n.add(t.g),t.g.position.set(e.x,e.y,0),e.k===`trolley`){let t=new b0;t.ibeam(`steel`,(e.a+e.b)/2,e.hy+1.15,-.1,e.b-e.a+1.6,.3,.3,0x9aa0a4),t.line(`steel`,[e.a,e.hy+1.3,-.1],[e.a,e.hy+9,-.1],.025,6710886,5),t.line(`steel`,[e.b,e.hy+1.3,-.1],[e.b,e.hy+9,-.1],.025,6710886,5),n.add(t.bake())}return t}),this.mov=e.s.M.map(e=>{let t=function(e,t){let n=e.w||e.x1-e.x0||2,r={1:0xffc84a,2:0xfff0c0,3:0xffffff,4:0xffd98a,5:0xffe0a0,6:9431295}[t],i=[e.k,n.toFixed(1),t].join();switch(e.k){case`hook`:return X(i,e=>{e.box(`wood`,0,-.06,0,n,.12,1.3,0xc8a478),e.box(`paint`,0,-.03,.67,n,.065,.05,r);for(let t of[-1,1])for(let r of[-.55,.55])e.line(`steel`,[t*n/2-t*.08,0,r],[0,1.25,0],.022,9080980,5);e.box(`paint`,0,1.5,0,.34,.5,.26,0xffc52e,0,0,0,.05),e.tor(`steel`,0,1.2,0,.12,.035,0x9aa0a4)});case`loop`:return X(i,e=>{e.lathe(`corr`,0,-.62,0,[[0,0],[n*.36,0],[n*.46,.42]],0xffffff,20),e.box(`plate`,0,-.05,0,n,.1,1.5,0xffffff),e.box(`paint`,0,-.03,.77,n,.065,.05,r);for(let t of[-1,1])e.line(`steel`,[t*n/2-t*.06,0,-.7],[0,1.9,-.75],.025,9080980,5)});case`beat`:return X(i,e=>{e.box(`plate`,0,-.04,0,n,.08,1.6,0xffffff),e.ibeam(`steel`,0,-.24,.6,n,.34,.2,0xa8b0c8),e.ibeam(`steel`,0,-.24,-.6,n,.34,.2,0xa8b0c8),e.box(`glow`,0,-.05,.83,n,.07,.03,4905152);for(let t=-n/2+.3;t<n/2;t+=.6)e.dome(`brass`,t,-.24,.7,.05,0xe0b050,Y/2,0,0,8)});case`drop`:return X(i,e=>{for(let t=0;t<4;t++)e.box(`wood`,0,-.04,-.6+t*.4,n,.07,.37,[0xa87850,9725504][t%2]);e.box(`paint`,0,-.03,.82,n,.065,.05,0xff8a4a);for(let t of[-1,1])e.box(`rust`,t*n/2-t*.2,-.1,0,.08,.06,1.6,0xc09070);e.line(`cloth`,[-n/3,0,.84],[-n/6,-.07,.84],.015,2759184),e.line(`cloth`,[-n/6,-.07,.84],[n/8,0,.84],.015,2759184)});default:return X(i,e=>{e.box(`plate`,0,-.05,0,n,.1,1.7,0xffffff),e.box(`paint`,0,-.03,.87,n,.065,.05,r);for(let t of[-.75,.75])e.ibeam(`redlead`,0,-.23,t,n,.28,.16,0xffe8e0);for(let t of[-1,1])for(let r of[-.75,.75])e.cyl(`steel`,t*n/2-t*.08,.05,r,.035,.2,0xaaaaaa)})}}(e,i),r=new sl;if(r.add(t),n.add(r),e.k===`hook`){let t=new b0;t.cyl(`steel`,0,e.R/2+.7,0,.028,e.R-1.4,6975604,0,0,0,.028,6);let i=t.bake();r.add(i);let a=new b0;a.box(`redlead`,e.x,e.y+.2,-.3,1.2,.5,.9,0xffffff),a.cyl(`steel`,e.x,e.y,0,.3,.5,0x9aa0a4,n4/2),a.line(`steel`,[e.x,e.y+.4,-.3],[e.x,e.y+14,-.6],.09,8022624,8),n.add(a.bake())}if(e.k===`lift`||e.k===`pair`){let t=new b0;for(let n of[-1,1])t.line(`steel`,[n*(e.w||2.2)/2-n*.1,0,-.78],[n*(e.w||2.2)/2-n*.1,16,-.78],.022,8028292,5);r.add(t.bake())}return r}),this.stage.swing.forEach(e=>{let t=new md(e.k===`flag`?3.4:e.w,e.k===`flag`?1.8:e.h,18,10),r=new W(t,new yd({color:e.k===`flag`?[0xd03a28,0xf0c040,3112838][Math.floor(Math.abs(e.x))%3]:e.c,roughness:.92,side:2}));r.position.set(e.k===`flag`?e.x+1.7:e.x,e.k===`flag`?e.y-1:e.y-e.h/2,e.z),r.castShadow=r.receiveShadow=!0,r.userData.b=t.attributes.position.array.slice(),n.add(r),e.o=r});let u=C2.rivet().bake().children[0];u.material=new yd({color:0xffc24a,metalness:.9,roughness:.28,emissive:0xff9a20,emissiveIntensity:a.sunI<2?.55:.22});let d=e.s.R.length;this.riv=new ed(u.geometry,u.material,Math.max(1,d)),this.riv.count=d,this.riv.castShadow=!0,this.riv.frustumCulled=!1,n.add(this.riv),this.rgot=new Float32Array(d),this.items=new Map,this.hz=(r.h||[]).map(e=>{let t=new b0;if(e.k===`jet`&&(t.push(e.x,e.y,0,0,0,e.d[0]?-n4/2*e.d[0]:0),t.cyl(`steel`,0,-.02,0,.24,.14,9080980,0,0,0,.2,16),t.tor(`brass`,0,.07,0,.16,.035,0xd8a850,n4/2),t.box(`paint`,0,.02,.5,.7,.05,.08,0xff7a3a),t.pop()),e.k===`wire`){t.box(`brass`,(e.x0+e.x1)/2,e.y+.02,.3,e.x1-e.x0,.03,.08,0xd8a050),t.box(`brass`,(e.x0+e.x1)/2,e.y+.02,-.3,e.x1-e.x0,.03,.08,0xd8a050);for(let n of[e.x0,e.x1])t.lathe(`paint`,n,e.y,.55,[[.09,0],[.12,.1],[.07,.14],[.11,.22],[.05,.3],[0,.32]],0x9ad0c8,14),t.lathe(`paint`,n,e.y,-.55,[[.09,0],[.12,.1],[.07,.14],[.11,.22],[.05,.3],[0,.32]],0x9ad0c8,14)}if(e.k===`ball`){let t=new sl,r=new b0;r.sph(`steel`,0,0,0,e.r,5264986,1,30),r.tor(`steel`,0,e.r+.1,0,.16,.05,0x9aa0a4),r.cyl(`steel`,0,e.R/2,0,.035,e.R-e.r,6975604,0,0,0,.035,6);for(let t=0;t<8;t++)r.dome(`steel`,e.r*.97*Math.cos(t*.785),0,e.r*.97*Math.sin(t*.785),.09,8028292,0,-t*.785,-n4/2,8);return t.add(r.bake()),n.add(t),{h:e,o:t}}e.k===`roll`&&e.ya===void 0&&t.box(`redlead`,e.x,e.y+.9,-1.2,1.6,.3,2.2,0xffffff);let r=t.bake();n.add(r);let i=null;return e.k===`bolt`&&(i=function(e){let t=new sl,n=new hs({color:0xffffff,transparent:!0,blending:2,depthWrite:!1,side:2}),r=new W(new hd(.85,1,36),n);r.rotation.x=-n4/2,r.position.y=.06;let i=new W(new md(1.8,30),new Cc({transparent:!0,depthWrite:!1,blending:2,uniforms:{f:{value:0},t:{value:0}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;uniform float f,t;float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float p){float i=floor(p),q=fract(p);return mix(h(i),h(i+1.),q);}void main(){float y=u.y*30.;float sd=floor(t*22.);float x=u.x-.5;float a=0.;if(f<1.){a=smoothstep(.5,.0,abs(x))*.10*f*(.6+.4*sin(t*30.))*smoothstep(1.,.2,u.y);}else{float o=(n(y*.9+sd*7.)-.5)*.34+(n(y*3.1+sd*3.)-.5)*.14;a=.018/abs(x-o)*.9;o=(n(y*1.3+sd*11.)-.5)*.6;a+=.006/abs(x-o);a=min(a,3.);a*=smoothstep(.5,.35,abs(x));}gl_FragColor=vec4(vec3(.65,.85,1.6)*a*(f<1.?1.:2.4),1.);}`}));return i.position.y=15,t.add(r,i),t.visible=!1,t.userData.set=(e,t)=>{r.scale.setScalar(1.9-Math.min(1,e)*.95),n.color.setRGB(1+e*2.5,1.6+e*2,3.5+e),n.opacity=.4+.6*e,i.material.uniforms.f.value=e,i.material.uniforms.t.value=t},t}(e),n.add(i),this.noAO.push(i)),{h:e,o:r,gl:i}}),this.cps=(r.c||[]).map(e=>{let t=function(){let e=q(e=>{e.lathe(`paint`,0,0,0,[[.2,0],[.18,.08],[.05,.16],[.04,1.9],[0,1.95]],2376764),e.rope(`paint`,[[0,1.8,0],[.18,2,0],[.36,1.92,0]],.025,2376764),e.cyl(`brass`,.36,1.86,0,.09,.05,0xd8a850),e.cyl(`brass`,.36,1.52,0,.1,.05,0xd8a850);for(let t=0;t<4;t++)e.line(`brass`,[.36+.09*Math.cos(t*1.57),1.5,.09*Math.sin(t*1.57)],[.36+.09*Math.cos(t*1.57),1.86,.09*Math.sin(t*1.57)],.01,0xd8a850,4)}),t=new hs({color:3811864}),n=new W(new gd(.075,14,10),t);n.scale.y=1.6,n.position.set(.36,1.69,0);let r=g2(e,n);return r.userData.lit=e=>t.color.setRGB(.22+e*5,.16+e*3,.09+e*1.1),r}();return t.position.set(e[0],e[1],-.7),n.add(t),t}),r.goal?(this.goal=function(){let e=q(e=>{for(let t of[-1,1])e.box(`redlead`,t*.85,1.3,-.35,.14,2.6,.14,0xffffff);e.box(`redlead`,0,2.62,-.35,1.95,.18,.2,0xffffff),e.box(`paint`,0,2.95,-.35,1.5,.42,.08,2376764),e.box(`paint`,0,2.95,-.3,1.38,.3,.02,0xffd23a),e.tor(`steel`,0,2.48,-.35,.08,.02,0xaaaaaa)}),t=q(e=>{e.lathe(`brass`,0,-.62,0,[[.34,0],[.31,.05],[.22,.2],[.18,.4],[.1,.5],[0,.52]],0xffc85a,26),e.sph(`steel`,0,-.62,0,.08,5592405),e.rope(`cloth`,[[0,-.62,0],[0,-1.2,0]],.02,0xd8c49a),e.sph(`cloth`,0,-1.24,0,.06,0xc83228)});t.position.set(0,2.48,-.35);let n=g2(e,t);return n.userData.bell=t,n}(),this.goal.position.set(r.goal[0],r.goal[1],0),n.add(this.goal)):this.goal=null,this.jt=(r.j||[]).map(e=>{let t=function(){let e=q(e=>{e.box(`steel`,0,1,-.75,.9,1.1,.08,8029322);for(let t of[-.3,0,.3])for(let n of[.65,1,1.35])e.dome(`steel`,t,n,-.7,.07,0x9aa4aa,Y/2,0,0,10)}),t=new W(new _d(.62,.05,10,36),new hs({color:0xffffff}));t.material.color.setRGB(4,1.1,.2),t.position.set(0,1,-.66);let n=g2(e,t);return n.userData.set=(e,n)=>{if(e)t.material.color.setRGB(.5,2.6,1.2),t.scale.setScalar(.92);else{let e=1+Math.sin(n*5)*.07;t.scale.setScalar(e),t.material.color.setRGB(3.6+Math.sin(n*5)*1.2,1,.15)}},n}();return t.position.set(e[0],e[1],0),n.add(t),t}),this.sec=(r.x||[]).map(e=>{let t=C2.secret();return t.position.set(e[0],e[1]+.8,.1),n.add(t),t}),this.pws=(r.p||[]).map(e=>{let t=(C2[e[0]]||C2.hat)();return t.position.set(e[1],e[2]+.75,.1),t.scale.setScalar(1.25),n.add(t),t}),this.fav=null,r.f&&(this.fav=(C2.favour[i]||C2.favour[1])(),this.fav.position.set(r.f[0],r.f[1]+.8,.1),this.fav.scale.setScalar(1.3),n.add(this.fav)),this.folk=[];let f=(e,t,r,i,a,o)=>{let s=new fv(e,{shells:Math.min(8,this.q.shells)});return s.root.position.set(t,r,i),s.root.rotation.y=a,s.clip=o,n.add(s.root),this.folk.push(s),s};if(i4[r.id]&&!t.title&&f(i4[r.id],r.start[0]+2.4,r.start[1],-.9,-.5,`wave`),(r.id===`1-1`||r.id===`2-2`||r.id===`4-1`)&&(this.barn=f(`barnaby`,r.start[0]+6.6,r.start[1],-1,-.4,`talk`)),this.bossM=null,e.boss){let e=r.boss;this.bossM=function(e,t){let n=(t.x0+t.x1)/2,r=t.y,i=t.x1-t.x0,a=new sl,o=[],s=q(e=>{e.cyl(`brass`,0,.08,0,.16,.18,0xd8a850),e.tor(`glow`,0,.24,0,.36,.065,0xff3018,Y/2);for(let t=0;t<4;t++)e.line(`paint`,[0,.24,0],[.34*Math.cos(t*1.57),.24,.34*Math.sin(t*1.57)],.035,0xd02818,6);e.sph(`brass`,0,.27,0,.09,0xffd070)});s.visible=!1,a.add(s);let c=[],l=(e,t,n=0)=>{let r=q(e=>e.cyl(`steel`,0,.5,0,.04,1,6975604,0,0,0,.04,6));a.add(r),c.push({m:r,from:e,i:t,d:n})};if(e===`gobbler`){o.push(q(e=>{e.box(`redlead`,0,0,0,2,1.3,1.6,0xe0b0a0,0,0,0,.1),e.box(`steel`,0,.62,0,2.14,.22,1.74,8028808);for(let t=0;t<5;t++)e.box(`steel`,-.8+t*.4,-.78,.55,.2,.42,.3,0xc8ccd0,.25,0,0,.05);for(let t of[-1,1])y2(e,t*.5,.12,.82,.2,0xffc040);e.rivets(-.85,.85,-.4,.8,.24,.05,0xc0a090),e.rivets(-.85,.85,.42,.8,.24,.05,0xc0a090)}));let e=q(e=>{e.box(`redlead`,0,2.6,-2.6,4.4,3.4,3.2,0xffffff,0,0,0,.08),e.box(`corr`,0,4.45,-2.6,4.8,.2,3.6,0xffffff);for(let t of[-1.2,.2])e.box(`glow`,t,3.1,-.97,.95,.95,.05,0xb07020);e.cyl(`steel`,-1.4,5.8,-3,.35,2.8,5592405,0,0,0,.42),e.cyl(`redlead`,1.2,2.4,-1,.8,2.2,0xd8c0b8,0,0,Y/2,.8,24);for(let t of[-1.8,1.8])for(let n=0;n<3;n++)e.cyl(`steel`,t*.9+(n-1)*.1,.5,-2.6+(n-1)*1.2,.5,.3,6710886,Y/2);e.box(`rubber`,0,.45,-2.6,5,.9,3.6,7829367,0,0,0,.3),e.rivets(-2,2,1.2,-.98,.3,.05,0xc09080),e.rivets(-2,2,4,-.98,.3,.05,0xc09080)});e.position.set(t.x1+.5,r,-.6),a.add(e);let n=[0,1].map(()=>{let e=q(e=>{e.lattice(`redlead`,0,0,1,0,.42,0xffffff)});return a.add(e),e});a.userData.arm={arm:n,base:[t.x1-1.4,r+4.2,-2.4]}}if(e===`thumper`){o.push(q(e=>{e.cyl(`steel`,0,-.6,0,1,.8,6976120,0,0,0,.9,28),e.cyl(`redlead`,0,.2,0,.8,1,0xffffff,0,0,0,.8,28),e.cyl(`steel`,0,.85,0,.95,.3,8028808,0,0,0,.95,28);for(let t of[-1,1])y2(e,t*.34,.25,.76,.17,0xffc040);e.tor(`brass`,0,-.18,0,.92,.05,0xd8a850,Y/2),e.cyl(`chrome`,0,5,0,.3,8,0xc0c8cc)})),a.add(q(e=>{e.ibeam(`redlead`,n,r+8.6,0,i+4,.7,.8,0xffffff);for(let t of[-1,1])e.lattice(`redlead`,n+t*(i/2+1.6),r-1,r+8.6,-.4,.8,0xffffff)}));let e=q(e=>{e.box(`steel`,0,r+8.2,0,2.2,.6,1.5,5923432);for(let t of[-.8,.8])e.cyl(`steel`,t,r+8.6,.55,.28,.2,0xaaaaaa,Y/2)});a.add(e),a.userData.trolley=e}if(e===`twins`){for(let e of[0xffc52e,4894904])o.push(q(t=>{t.box(`paint`,0,.2,0,1.2,1,.8,e,0,0,0,.14),t.cyl(`steel`,0,.45,0,.42,.95,9080980,Y/2,0,0,.42,22),t.tor(`steel`,0,-.6,0,.42,.14,0x9aa0a4,0,0,-1.3,4.7);for(let e of[-1,1])y2(t,e*.26,.08,.42,.13,0xffe080)}));l([n-3,r+13,-.4],0,.4),l([n+3,r+13,-.4],1,.4)}if(e===`organ`){o.push(q(e=>{e.cyl(`redlead`,0,0,0,.7,2.4,0xffffff,0,0,Y/2,.7,28);for(let t of[-1,1])e.sph(`redlead`,t*1.2,0,0,.7,0xffffff,1,22,.4),y2(e,t*.45,.1,.66,.17,0xffc040);for(let t of[-.8,0,.8])e.tor(`brass`,t,0,0,.72,.035,0xd8a850,0,Y/2);e.cyl(`brass`,0,-.2,.7,.16,.05,0xfff0d0,Y/2)})),a.add(q(e=>{let n=i/8;for(let i=0;i<8;i++){let a=t.x0+(i+.5)*n,o=6+Math.abs(i-3.5)*1.1;e.cyl(`brass`,a,r+o/2,-2.2,.42,o,0xd8b060,0,0,0,.42,24),e.tor(`brass`,a,r+o,-2.2,.44,.06,0xf0d080,Y/2),e.box(`brass`,a,r+1.4,-1.78,.4,.16,.06,3811860),e.cyl(`plate`,a,r+.015,0,n*.36,.04,9075312,0,0,0,n*.36,22),e.tor(`brass`,a,r+.03,0,n*.36,.05,0xd8a850,Y/2)}}));let e=i/8;a.userData.vents=Array.from({length:8},(n,i)=>{let o=new W(new fd(e*.33,e*.33,.06,20),new hs({color:1313286}));return o.position.set(t.x0+(i+.5)*e,r+.02,0),a.add(o),o})}return e===`hobnail`&&(o.push(q(e=>{e.sph(`steel`,0,0,0,1.15,4870228,1,34),e.tor(`steel`,0,1.2,0,.2,.07,0x9aa0a4);for(let t=0;t<10;t++)e.dome(`steel`,1.12*Math.cos(t*.628),0,1.12*Math.sin(t*.628),.11,8028292,0,-t*.628,-Y/2,8)})),o.push(q(e=>{e.cyl(`redlead`,0,.55,0,.75,.7,0xffffff,0,0,0,.6,24),y2(e,.3,.55,.66,.2,0xff4020),y2(e,-.3,.55,.66,.2,0xff4020);for(let t=0;t<4;t++)e.push(0,.2,0,0,t*1.57+.78,0),e.box(`steel`,.7,-.05,0,.9,.24,.34,9081496,0,0,-.5,.05),e.box(`steel`,.98,-.6,0,.24,.85,.3,0x9aa2a8,0,0,-.28,.05),e.pop()})),l([n,r+15,-1.4],0,1.2),l([n,r+14,-1.4],1,.9)),o.forEach(e=>a.add(e)),{g:a,parts:o,valve:s,upd(t,n,r){if(t.parts.forEach((r,i)=>{let a=o[i];if(!a)return;a.position.set(r.x,r.y,0);let s=t.flash>0?Math.sin(n*90)*.08:(r.hot,0);a.position.x+=s,a.rotation.z=t.hp<=0?Math.min(.5,t.t*.6)*(i?-1:1):0,e===`hobnail`&&i===0&&(a.rotation.z=r.x*.3)}),s.visible=t.st===`open`,s.position.set(t.wx,t.wy-.06,0),s.rotation.y=n*4,c.forEach(e=>{let n=t.parts[e.i],r=new B(n.x,n.y+e.d,0),i=new B(...e.from);i.x=i.x*.5+n.x*.5;let a=i.clone().sub(r);e.m.position.copy(r),e.m.scale.set(1,a.length(),1),e.m.quaternion.setFromUnitVectors(new B(0,1,0),a.normalize())}),a.userData.trolley&&(a.userData.trolley.position.x=t.parts[0].x),a.userData.arm){let{arm:e,base:n}=a.userData.arm,r=new B(...n),i=new B(t.parts[0].x,t.parts[0].y+.7,-.4),o=r.clone().add(i).multiplyScalar(.5);o.y=Math.max(r.y,i.y)+3.2,o.z=-1.8,[[r,o],[o,i]].forEach(([t,n],r)=>{let i=n.clone().sub(t);e[r].position.copy(t),e[r].scale.set(1,i.length(),1),e[r].quaternion.setFromUnitVectors(new B(0,1,0),i.normalize())})}a.userData.vents&&a.userData.vents.forEach((e,r)=>{let i=t.st===`act`&&t.pat===`chords`&&t.cols>>r&1?t.fire?1.4:.5+.5*Math.sin(n*24):0;e.material.color.setRGB(.08+i*3.4,.04+i*.9,.02+i*.1)})}}}(e.k,e),n.add(this.bossM.g);let t=new b0,i=(e.x0+e.x1)/2+4;for(let n=0;n<9;n++)t.line(`steel`,[i-.8+n*.2,e.y+4.6,-1.7],[i-.8+n*.2,e.y+7,-1.7],.025,0xb0a078,6);t.box(`steel`,i,e.y+4.55,-2.4,1.9,.12,1.6,8028292),t.box(`steel`,i,e.y+7.05,-2.4,1.9,.12,1.6,8028292),t.chain(i,e.y+7.1,e.y+14,-2.4),this.cage=t.bake(),n.add(this.cage),this.mate=f(a4[e.k],i,e.y+4.62,-2.4,0,`wave`),this.mateY=e.y}this.ghost=null,this.dir={x:e.p.x,y:e.p.y},this.snapCam(e),this.freeze=0;for(let e of n.children)e.userData&&(e.userData.own=1);this.r.shadowMap.needsUpdate=!0}setGhost(e){if(this.ghost&&this.scene.remove(this.ghost.p.root),!e){this.ghost=null;return}let t=new fv(`nell`,{shells:0,shadow:!1}),n=new hs({color:9429247,transparent:!0,opacity:.28,depthWrite:!1});t.meshes.forEach(e=>{e.material=n,e.castShadow=!1}),t.root.scale.setScalar(1.04),this.scene.add(t.root),this.ghost={p:t,track:e}}framing(e){let t=e.L,n=this.cam.aspect,r=e.boss,i=this.opt?.dist||(t.chase&&e.chase&&!e.chase.done?16.5:14),a=null,o=null;if(r&&t.boss&&r.st!==`wait`){let e=t.boss;i=Math.max(15,(e.x1-e.x0+1.5)/n/(2*Math.tan(35*n4/360))),a=(e.x0+e.x1)/2,o=e.y+Math.min(4.6,i*.24)}return n<1.5&&!a&&(i*=Math.min(1.5,1.5/n)),{d:i,cx:a,cy:o}}snapCam(e){let t=this.framing(e);this.cx=t.cx??e.p.x+e.p.face*2,this.cy=t.cy??e.p.y+2.2,this.cz=t.d,this.lead=e.p.face*2,this.gy=e.p.y}camera(e,t,n,r){let i=e.p,a=e.L,o=this.framing(e),s=o.cx??t,c=i.g>=0||i.pl>=0||i.lad>=0,l=a.chase&&e.chase&&!e.chase.done?a.chase:null,u=o.cx!==null&&o.cx!==void 0?0:l&&l.ax===`x`?l.dir*3.6:i.lad>=0?0:i.face*2;this.lead=t4(this.lead,u,2.6,r),c?this.gy=t4(this.gy,n,5.5,r):n>this.gy+2.6?this.gy=t4(this.gy,n-2,5,r):n<this.gy&&(this.gy=t4(this.gy,n-(i.vy<-12?2.2:0),i.vy<-12?13:7,r));let d=o.cy??this.gy+2.15+(l&&l.ax===`y`?1.6:0),f=o.cx!==null&&o.cx!==void 0?o.cx*.8+t*.2:s+this.lead,p=Math.tan(35*n4/360)*this.cz*this.cam.aspect;a.w[1]-a.w[0]>p*2-3?f=e4(f,a.w[0]+p-1.5,a.w[1]-p+1.5):o.cx??(f=(a.w[0]+a.w[1])/2*.6+f*.4),this.cx=t4(this.cx,f,7,r),this.cy=t4(this.cy,d,8,r),this.cz=t4(this.cz,o.d,2.2,r),this.shake=Math.max(0,this.shake-r*2.4);let m=this.shake*this.shake*(this.set.shake??1)*.42,h=this.time;this.cam.position.set(this.cx+Math.sin(h*61)*m,this.cy+.9+Math.sin(h*47+1)*m,this.cz),this.cam.lookAt(this.cx+Math.sin(h*61)*m*.6,this.cy+.2,0),this.cam.rotation.z+=Math.sin(h*39)*m*.02}events(e,t,n){let r=this.fx;this.pl;let i=this.look.wet>.6;for(let[n,a,o,s]of t)switch(n){case`jump`:this.nell.bounce(1.16),r.puff(a,o,2,.22,void 0,.5,.18),i&&r.splash(a,o,4);break;case`land`:{let e=Math.min(1,s[0]/20);this.nell.bounce(1-e*.34),r.puff(a,o,2+e*5,.3+e*.22,void 0,.6,.2),i&&r.splash(a,o,5+e*9),e>.8&&(this.shake=Math.max(this.shake,.35));break}case`bounce`:this.nell.bounce(1.3),r.ring(a,o,[1.6,1.4,1.1],14,4);break;case`rivet`:r.ring(a,o,[3,2,.7],8,2.6);break;case`secret`:r.ring(a,o,[.7,1.8,3.4],30,6),r.sparks(a,o,18,5,[.8,2,4]);break;case`favour`:r.ring(a,o,[3.4,1.2,1.8],30,6);break;case`power`:case`life`:r.ring(a,o,[3.4,2.6,.8],26,5);break;case`check`:r.sparks(a+.36,o+1.7,20,4),this.checkAt(s);break;case`joint`:r.sparks(a,o+1,34,8),this.shake=Math.max(this.shake,.3);break;case`allJoints`:this.shake=.6;break;case`foeDown`:r.puff(a,o+.5,9,.8,s[0]===`gull`?[1,1,1]:[.5,.48,.46]),s[0]===`gull`?r.fluff(a,o+.3,12):(r.sparks(a,o+.5,22,7),r.chunks(a,o+.5,9,9071192,.16)),this.stop(.04),this.shake=Math.max(this.shake,.32);break;case`smash`:r.chunks(a,o+.1,7,{brick:0xa85a40,coal:2367775,bolt:0x9aa0a4,bucket:0xb8b8b4,crate:0xb08a60}[s]||0x999999,s===`crate`?.3:.13,4),r.puff(a,o,4,.5),s===`crate`&&(this.shake=Math.max(this.shake,.35));break;case`pop`:r.sparks(a,o,8,4,s===`slop`?[.7,.7,.65]:void 0),s===`slop`&&r.puff(a,o,6,.6,[.8,.78,.72]);break;case`thud`:r.puff(a,o-.4,3,.4);break;case`clank`:r.sparks(a,o,10,5);break;case`hatOff`:this.stop(.1),this.shake=.7,r.sparks(a,o+1.6,20,7,[4,3,.8]),r.fluff(a,o+1,8);break;case`die`:this.stop(.1),this.shake=.8,s!==`fall`&&r.fluff(a,o+.9,26),this.hurtT=1;break;case`respawn`:this.snapCam(e),r.puff(a,o,6,.6,[1,1,1]);break;case`slam`:r.puff(a,o+.1,14,1,void 0,1.6,.5),r.sparks(a,o+.2,18,8),this.shake=Math.max(this.shake,.7);break;case`boom`:r.puff(a,o,18,1.4,[.95,.95,.97],2,.6),r.sparks(a,o,30,10),this.shake=Math.max(this.shake,.6);break;case`bossHit`:this.stop(.1),this.shake=.9,r.sparks(a,o,50,11),r.ring(a,o,[4,1,.4],30,8);break;case`bossDown`:this.stop(.2),this.slow=.9,this.shake=1.1;for(let e=0;e<5;e++)r.puff(a+(e-2)*1.2,o,10,1.6,[.9,.9,.92],2.4,.6);r.sparks(a,o,90,13),r.chunks(a,o,30,9067080,.3,9);break;case`collapse`:r.puff(a,o,8,1.6),r.chunks(a,o-.3,6,9067080,.2,4);break;case`beat`:this.shake=Math.max(this.shake,s?.42:.2);break;case`strike`:t2.value=1,this.shake=.8,r.sparks(a,o+.2,40,10,[2.4,3.2,5]);break;case`dropFall`:r.chunks(a,o,8,9725502,.2,3);break;case`clear`:r.ring(a,o+1.8,[4,3,1],40,7),this.ding=1;break;case`zap`:r.sparks(a,o+.2,8,4,[1.6,2.6,5]);break;case`springHook`:r.sparks(a,o,10,5)}}checkAt(e){let t=this.w.L.c[e],n=this.otis.root;n.visible=!0,n.position.set(t[0]-.55,t[1],-.95),this.otis.play(`wave`,.1),this.otis.bounce(1.25),this.otisT=3}stop(e){this.set.shake!==0&&(this.freeze=Math.max(this.freeze,e))}frame(e,t,n,r){this.time+=n,t0.time.value=this.time;let i=e.t+t/120,a=this.scene,o=e.p,s=e.L,c=this.look,l=this.fx,u=e=>E2(e._x??e.x,e.x,t),d=e=>E2(e._y??e.y,e.y,t),f=u(o),p=d(o);for(let[e,t]of u2)t.value=i*e;this.hurtT=Math.max(0,(this.hurtT||0)-n*2.4);let m=this.nell,h=m.root,g=o.lad>=0;this.pz=t4(this.pz,g?1.36:.12,16,n);let _=(g?n4:o.face>0?n4/2-.22:-n4/2+.22)-this.ry;Math.abs(_)>n4&&(_-=Math.sign(_)*2*n4),this.ry+=_*Math.min(1,n*17),h.position.set(f,p,this.pz),h.rotation.y=this.opt.face??this.ry,m.body.rotation.x=0;let v=Math.abs(o.vx);m.rate=1;let y=`idle`;e.state===`clear`?y=`cheer`:o.dead?(y=`hit`,m.body.rotation.x=-Math.min(1.5,o.dead*5)):g?(y=`climb`,m.rate=o.vy>.1?1.75:o.vy<-.1?-1.9:0):o.g>=0||o.pl>=0?(o.duck?y=`crouch`:v>.6?(y=`run`,m.rate=e4(v/3.4,.7,2.15)):(this.idle=(this.idle||0)+n)>5&&(y=`look`),y!==`idle`&&y!==`look`&&(this.idle=0)):(this.idle=0,y=o.air<.05&&o.vy<=0?m.clip:v>3&&o.vy>-9?`runJump`:`air`),m.play(y,y===`hit`?.05:y===`run`||y===`runJump`?.09:.14),m.look.x=0,m.look.y=g?o.vy<0?-.35:.4:o.vy<-14?-.3:0,m.update(n,{ground:!g&&(o.g>=0||o.pl>=0),shut:o.dead>0}),m.root.visible=!(o.inv>0&&!o.dead&&e.state===`play`&&e.t>1&&Math.floor(this.time*14)%2),this.hatM.visible=!!o.hat,this.para.visible=o.glide>0,o.glide>0&&this.para.position.set(f,p+(o.vy<0&&o.held?3.1:2.7),0),this.hero.position.set(f+.6,p+1.9,2.4),y===`run`&&(this.stepD=(this.stepD||0)+v*n,this.stepD>1.25&&(this.stepD=0,r?.step(e,f,p),c.wet>.6&&l.splash(f,p,3))),g&&Math.abs(o.vy)>.1&&(this.stepD=(this.stepD||0)+Math.abs(o.vy)*n,this.stepD>.62&&(this.stepD=0,r?.rung(f,p))),this.camera(e,f,p,n),this.sky.position.copy(this.cam.position),this.sun.target.position.set(this.cx,this.cy,0),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,42),this.rim.target.position.copy(this.sun.target.position),this.rain&&(this.rain.material.uniforms.w.value=e.wind),e.E.forEach((e,t)=>{let r=this.foes[t];if(!r)return;let a=Math.abs(e.x-this.cx)<26&&Math.abs(e.y-this.cy)<17;if(e.dead){r.g.visible=e.dead<.5,r.g.scale.y=Math.max(.12,1-e.dead*9),r.g.position.y=e.y-e.dead*e.dead*26,r.g.rotation.z+=n*5;return}if(r.g.visible=a,!a)return;r.g.position.set(u(e),d(e),0);let o=e.d>0?-.28:(r.flip,n4+.28);r.r=r.r??o;let s=o-r.r;r.r+=s*Math.min(1,n*12),r.g.rotation.y=r.r;let c=[`spitter`,`slopper`,`plate`,`tamper`,`jackjaw`,`kettle`,`gull`].includes(e.k)&&e.st===1||e.hot===.5;r.upd(e,i,n),c&&Math.random()<n*24&&l.one(e.x,e.y+ce[e.k][1]+.2,.6,0,1.6,0,.16,.3,4,2.4,.4,1,0),r.arc&&e.hot&&Math.random()<n*(e.hot===1?60:16)&&l.sparks(e.x+(Math.random()-.5),e.y+.4+Math.random()*.6,3,5,[1.6,2.8,5])}),e.s.M.forEach((r,i)=>{let a=e.P[i],o=this.mov[i],s=E2(a._x??a.x0,a.x0,t),c=E2(a._y??a.y,a.y,t),l=a.x1-a.x0;if(o.position.set(s+l/2,c,0),o.rotation.z=0,r.k===`hook`&&(o.children[1].rotation.z=a.a,o.children[1].position.y=0,o.children[0].rotation.z=-a.a*.25),r.k===`beat`){let e=+!a.on;o.userData.k=t4(o.userData.k??e,e,16,n),o.position.z=-o.userData.k*3.4,o.visible=o.userData.k<.985,a.warn&&(o.position.x+=Math.sin(this.time*60)*.03)}if(r.k===`drop`){let e=a.u||0;if(o.visible=e<1.3||e===0,e>0&&e<.5)o.position.x+=Math.sin(this.time*75)*.045,o.position.y-=.05;else if(e>=.5){let t=e-.5;o.position.y-=t*t*16,o.rotation.z=t*1.4}}r.k===`loop`&&o.scale.setScalar(a.on?1:.001)});let b=new Set;for(let t of e.H){let e=this.items.get(t.id??=++s4);e||(e=S2(t.it),a.add(e),this.items.set(t.id,e),t.it===`wave`&&this.noAO.push(e)),b.add(t.id),e.position.set(u(t),d(t),0),t.k===`roll`?e.rotation.z-=(t.lad>=0?5:t.d*t.v)/t.r*n:t.k===`fall`?e.rotation.z+=n*3:t.k===`shot`&&(e.rotation.z=Math.atan2(t.vy,t.vx)),t.it===`wave`&&e.userData.t?.(this.time+t.id),t.it===`rivet`&&Math.random()<n*40&&l.one(t.x,t.y,.2,-t.vx*.2,.4,0,.09,.25,3,1.1,.2,1,0)}for(let[e,t]of this.items)b.has(e)||(a.remove(t),this.items.delete(e));let x=null,S=9;(s.h||[]).forEach((t,n)=>{if(t.k!==`roll`&&t.k!==`fall`||t.ya!==void 0&&(o.y<t.ya-2||o.y>t.yb+2)||t.xa!==void 0&&(o.x<t.xa||o.x>t.xb))return;let r=t.T*e.gap-e.sp[n];r<S&&Math.abs(t.x-f)<24&&(S=r,x={x:e[`a`+n]??t.x,y:t.y,tell:r<.75})}),x||={x:f+Math.sin(this.time*.35)*5,y:p+9.5,tell:!1},x.on=!e.boss||e.boss.k!==`hobnail`||e.boss.st===`wait`,x.bx=this.cx+(x.x>this.cx?9.5:-9.5),x.by=this.cy+5.6,this.crane.upd(this.time,n,x),e.boss&&e.boss.st!==`wait`&&e.boss.k!==`hobnail`&&(this.crane.g.position.y+=6),this.hz.forEach(t=>{let r=t.h;if(r.k===`jet`){let e=((i+(r.p||0))%(r.on+r.off)+r.on+r.off)%(r.on+r.off);Math.abs(r.x-this.cx)<18&&Math.abs(r.y-this.cy)<12&&(e<r.on?l.steam(r.x,r.y,r.d[0],r.d[1],r.R,n):e>r.on+r.off-.45&&Math.random()<n*30&&l.puff(r.x,r.y+.1,1,.22,[.9,.92,.95],1.2,.4))}else if(r.k===`wire`){let e=((i+(r.p||0))%(r.on+r.off)+r.on+r.off)%(r.on+r.off),t=e<r.on;Math.random()<n*(t?55:e>r.on+r.off-.45?14:0)&&l.sparks(E2(r.x0,r.x1,Math.random()),r.y+.12,t?4:2,t?4.5:2,[1.5,2.8,5.5])}else if(r.k===`ball`){let e=r.A*Math.sin(2*n4*(i+(r.p||0))/r.T);t.o.position.set(r.x+r.R*Math.sin(e),r.y-r.R*Math.cos(e),0),t.o.rotation.z=e}else if(r.k===`bolt`&&t.gl){let i=e.bolt;if(t.gl.visible=!!i&&i.u>0&&i.x!==void 0&&r.xs.includes(i.x)&&i.y0===r.y0,t.gl.visible){let e=i.u/i.tell;t.gl.position.set(i.x,r.y0,0),t.gl.userData.set(e,this.time),e<1&&Math.random()<n*40&&l.one(i.x+(Math.random()-.5)*1.6,r.y0+.1,.4,0,2+e*3,0,.09,.4,1.4,2.4,4.5,1,0)}}}),t2.value=Math.max(0,t2.value-n*3.2),c.storm&&Math.random()<n*.07&&(t2.value=.8,r?.thunder()),this.hemi.intensity=c.hemi[2]*1.15+t2.value*1.3;let C=c4;for(let t=0;t<e.s.R.length;t++){let[n,r]=e.s.R[t],i=+!e.got[t],a=Math.sin(this.time*2.4+t*.6)*.06;C.makeRotationY(this.time*2.2+t*.5),C.scale(l4.setScalar(i*1.05)),C.setPosition(n,r+.55+a,.1),this.riv.setMatrixAt(t,C)}this.riv.instanceMatrix.needsUpdate=!0;let w=(e,t,n)=>{e.visible=n,n&&(e.rotation.y=this.time*1.5+t,e.position.y+=Math.sin(this.time*2+t)*.1-(e.userData.b||0),e.userData.b=Math.sin(this.time*2+t)*.1)};if(this.sec.forEach((t,r)=>{w(t,r,!e.sec[r]&&!(this.opt.had?.[r]&&0)),t.visible&&Math.random()<n*3&&l.one(t.position.x+(Math.random()-.5)*.6,t.position.y,.3,0,.5,0,.07,.6,.8,2,4,1,0)}),this.pws.forEach((t,n)=>w(t,n,!e.pw[n])),this.fav&&w(this.fav,1,!e.fav),this.cps.forEach((t,n)=>t.userData.lit(n<=e.cp?1+Math.sin(this.time*9+n)*.05:0)),this.jt.forEach((t,n)=>t.userData.set(e.joints[n],this.time)),this.goal&&(this.ding=Math.max(0,(this.ding||0)-n*.45),this.goal.userData.bell.rotation.z=Math.sin(this.time*9)*(.04+this.ding*.6),e.left===0&&(!e.boss||e.boss.hp<=0)&&Math.random()<n*7&&l.one(s.goal[0]+(Math.random()-.5)*1.4,s.goal[1]+Math.random()*2.4,.3,0,.6,0,.09,.7,3,2.2,.7,1,0)),this.stage.pieces.forEach(t=>{let n=e.gone[t.userData.i];if(n>=0){let r=e.t-n;t.visible=r<2,t.position.set(t.userData.ox+Math.sin(r*40)*.05*Math.max(0,1-r),t.userData.oy-r*r*9,-r*.7),t.rotation.z=r*(t.userData.i%2?.35:-.3),t.rotation.x=r*.3}else(t.rotation.z||!t.visible||t.position.z)&&(t.visible=!0,t.position.set(t.userData.ox,t.userData.oy,0),t.rotation.set(0,0,0))}),this.stage.swing.forEach(t=>{let n=t.o.geometry.attributes.position,r=t.o.userData.b,i=.5+Math.abs(e.wind||0)*.4;for(let e=0;e<n.count;e++){let a=r[e*3],o=r[e*3+1],s=t.k===`flag`?(a+1.7)/3.4:(t.h/2-o)/t.h;n.array[e*3+2]=Math.sin(this.time*(t.k===`flag`?6:1.8)+a*1.7+o*.7)*.32*s*i,n.array[e*3+1]=o-(t.k===`flag`?s*.35*(1-Math.min(1,i/2)):0)}n.needsUpdate=!0,t.o.geometry.computeVertexNormals(),t.k===`flag`&&(t.o.scale.x=(e.wind||0)<-.2?-1:1,t.o.position.x=t.x+1.7*t.o.scale.x)}),this.stage.anim.forEach(e=>{if(e.k===`awn`){let t=Math.abs(f-(e.a.x0+e.a.x1)/2)<1.8&&o.vy>15&&Math.abs(p-e.a.y)<1.5;e.v=(e.v||0)+((t?-.35:0)-(e.y||0))*260*n-(e.v||0)*9*n,e.y=(e.y||0)+e.v*n,e.g.scale.y=1+e.y}}),this.bossM){let t=e.boss;if(this.bossM.upd(t,this.time,n),t.st===`act`&&t.pat===`chords`&&t.fire){let e=s.boss,r=(e.x1-e.x0)/8;for(let i=0;i<8;i++)t.cols>>i&1&&l.steam(e.x0+(i+.5)*r,e.y+.1,0,1,4.6,n*1.6)}if(t.hp<=0&&t.t>.8){let e=this.mateY;this.cage.visible=t.t<1.1,this.mate.root.position.y=Math.max(e,this.mate.root.position.y-n*7),this.mate.play(`cheer`),this.mate.root.position.z=t4(this.mate.root.position.z,-.8,2,n)}}for(let e of this.folk)e.update(n);if(this.otis.root.visible&&(this.otisT-=n,this.otisT<0&&this.otis.play(`idle`),this.otis.root.rotation.y=t4(this.otis.root.rotation.y,e4((f-this.otis.root.position.x)*.2,-.9,.9),4,n),this.otis.update(n)),this.ghost){let t=this.ghost.track,r=Math.min(t.length/3-1,e.t*20),i=Math.floor(r),a=r-i,o=Math.min(t.length/3-1,i+1),s=this.ghost.p,c=E2(t[i*3],t[o*3],a),l=E2(t[i*3+1],t[o*3+1],a),u=t[i*3+2];s.root.position.set(c,l,u&4?1.36:0),s.root.rotation.y=u&4?n4:u&1?n4/2:-n4/2,s.play(u&4?`climb`:u&2?`air`:Math.abs(t[o*3]-t[i*3])>.05?`run`:`idle`),s.rate=u&4?1.7:2,s.update(n,{ground:!(u&6)})}let T=this.stage.lamps.map(e=>[Math.hypot(e[0]-this.cx,e[1]-this.cy),e]).sort((e,t)=>e[0]-t[0]);this.pool.forEach((e,t)=>{let r=T[t];if(!r||r[0]>16){e.intensity=t4(e.intensity,0,6,n);return}let[i,a]=r;e.position.set(a[0],a[1],a[2]+.9),e.intensity=(c.sunI<2?34:7)*a[3]*e4((16-i)/5,0,1)*(.96+.04*Math.sin(this.time*13+t*5))}),l.update(n);let E=this.grade.material.uniforms;E.t.value=this.time%10,E.hurt.value=this.hurtT,E.dark.value=t4(E.dark.value,s.dark&&!this.opt.title?.9:0,5,n),l4.set(f,p+.9,0).project(this.cam),E.lp.value.set(l4.x*.5+.5,l4.y*.5+.5),E.asp.value=this.cam.aspect,this.r.info.reset(),this.comp.render(n)}tune(e){if(!this.auto)return;this.avg=(this.avg??16.7)+(e-(this.avg??16.7))*.05;let t=this.scale;this.avg>19?t-=.05:this.avg<17.2&&++this.calm>600&&(t+=.05),t=e4(t,.45,1),Math.abs(t-this.scale)>.01&&this.time-(this.lt||0)>.8&&(this.scale=t,this.calm=0,this.avg=16.7,this.lt=this.time,this.resize(),t<=.6&&!this.low&&(this.low=1,this.q={...this.q,ao:0,msaa:0,shells:7},this.nell?.setShells(7),this.build())),this.calm??=0}},s4=0,c4=new H,l4=new B,u4=null,d4={stepwood:4,stepstone:4,stepsteel:4,cloth:4,landwood:4,landstone:4,landsteel:4,rung:4,ding:4,coin:2,bell:4,spring:4,smash:4,clang:4,hammer:4,slam:4,hiss:4,zap:1,gull:4,wood:4,chain:4,pop:4,squish:4,shot:4,chime:4,glass:4,punch:4,whistle:2,thunder:1,ui:4,uiok:4,uiback:4,rain:3,sea:4,wind:4,paper:4,horn:1,roar:4},f4=e=>[`ground`,`slab`,`stone`,`wall`].includes(e)?`stone`:[`plank`,`deck`,`spar`,`crate`,`hook`,`drop`].includes(e)?`wood`:`steel`,p4=class{constructor(e){this.set=e,this.buf={},this.mus={},this.x=0,this.y=0,this.rec={},this.rot={}}start(){if(this.c){this.c.resume();return}let e=this.c=new AudioContext({latencyHint:`interactive`});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-14,this.master.ratio.value=5,this.master.connect(e.destination),this.bus={};for(let t of[`music`,`sfx`,`voice`,`menu`,`amb`]){let n=e.createGain();n.connect(this.master),this.bus[t]=n}this.vol();for(let[e,t]of Object.entries(d4))for(let n=0;n<t;n++)this.load(`audio/sfx/${e}${n}.mp3`,e+n);[`win`,`sting`,`lose`].forEach(e=>this.load(`audio/music/${e}.ogg`,e)),this.want&&this.music(this.want),this.wantA&&this.ambience(...this.wantA)}async load(e,t){try{this.buf[t]=await this.c.decodeAudioData(await(await fetch(`./`+e)).arrayBuffer())}catch{}}vol(){if(!this.c)return;let e=this.set,t=e.vMaster,n={music:e.vMusic*.5,sfx:e.vSfx,voice:e.vVoice,menu:e.vMenu,amb:e.vAmb*.5};for(let e in n)this.bus[e].gain.setTargetAtTime(n[e]*t,this.c.currentTime,.05)}play(e,{x:t,y:n,v:r=1,r:i=1,bus:a=`sfx`,gap:o=.03}={}){let s=this.c;if(!s)return;let c=s.currentTime;if(c-(this.rec[e]||-1)<o)return;this.rec[e]=c;let l=d4[e]||0;this.rot[e]=((this.rot[e]||0)+1+Math.floor(Math.random()*2))%Math.max(1,l);let u=this.buf[l?e+this.rot[e]:e];if(!u)return;let d=s.createBufferSource(),f=s.createGain(),p=s.createStereoPanner();d.buffer=u,d.playbackRate.value=i*(.94+Math.random()*.12);let m=r;if(t!==void 0){let e=Math.hypot(t-this.x,(n-this.y)*1.2);m*=Math.max(0,1-e/24),p.pan.value=Math.max(-.8,Math.min(.8,(t-this.x)/13))}m<.01||(f.gain.value=m,d.connect(f).connect(p).connect(this.bus[a]),d.start())}async music(e){this.want=e;let t=this.c;if(!t||this.cur?.k===e||(this.mus[e]||(this.mus[e]=await Promise.all([0,1,2].map(async n=>t.decodeAudioData(await(await fetch(`./audio/music/${e}${n}.ogg`)).arrayBuffer())))),this.want!==e||this.cur?.k===e))return;let n=t.currentTime+.06;if(this.cur){let e=this.cur;e.g.forEach(e=>e.gain.setTargetAtTime(0,n,.25)),e.s.forEach(e=>e.stop(n+1.6))}let r=[],i=[];this.mus[e].forEach((e,a)=>{let o=t.createBufferSource(),s=t.createGain();o.buffer=e,o.loop=!0,s.gain.value=+!a,o.connect(s).connect(this.bus.music),o.start(n),r.push(o),i.push(s)}),this.cur={k:e,s:r,g:i,t0:n},this.lvl=-1,this.level(this.tense||0)}level(e){if(this.tense=e,!this.cur||this.lvl===e)return;this.lvl=e;let t=this.c,n=(t.currentTime-this.cur.t0)%2,r=t.currentTime+(2-n);[1,e>=1?.9:.28,e>=2?.95:0].forEach((e,t)=>this.cur.g[t].gain.setTargetAtTime(e,r,.12))}jingle(e){this.duck(e===`win`?5.5:3),this.play(e,{bus:`music`,v:1.5,gap:1})}duck(e){if(!this.cur)return;let t=this.c.currentTime;this.cur.g.forEach(e=>e.gain.setTargetAtTime(0,t,.08)),this.lvl=-1,setTimeout(()=>this.level(this.tense||0),e*1e3)}ambience(e,t=!0){if(this.wantA=[e,t],!this.c||((this.amb||[]).forEach(e=>{e.g.gain.setTargetAtTime(0,this.c.currentTime,.4),e.s.stop(this.c.currentTime+2)}),this.amb=[],!t))return;let n=this.c,r=(e,t,r,i)=>{let a=n.createBuffer(1,n.sampleRate*4,n.sampleRate),o=a.getChannelData(0),s=0;for(let t=0;t<o.length;t++){let n=Math.random()*2-1;s=s*.97+n*.03,o[t]=e>2e3?n*.5:s*3}let c=n.createBufferSource(),l=n.createGain(),u=n.createBiquadFilter();if(c.buffer=a,c.loop=!0,u.type=e>2e3?`highpass`:`bandpass`,u.frequency.value=e,u.Q.value=t,l.gain.value=0,l.gain.setTargetAtTime(r,n.currentTime,.8),i){let e=n.createOscillator(),t=n.createGain();e.frequency.value=i,t.gain.value=r*.5,e.connect(t).connect(l.gain),e.start()}c.connect(u).connect(l).connect(this.bus.amb),c.start(),this.amb.push({s:c,g:l})};r(420,.7,e.cityY<-20?.8:.3,.13),e.rain&&r(3200,.2,.13*e.rain),e.sea&&r(240,.5,.9,.09)}step(e,t,n){let r=e.p,i=f4(r.pl>=0?e.s.M[r.pl]?.k:e.s.G[r.g]?.st);this.play(`step`+i,{x:t,y:n,v:i===`steel`?.13:.4,r:i===`steel`?1.5:1.15}),this.play(`cloth`,{v:.1,r:1.4})}rung(e,t){this.play(`rung`,{x:e,y:t,v:.22,r:1.4})}thunder(){this.play(`thunder`,{v:.8,bus:`amb`})}talk(e){let t=this.c;if(!t)return;let n={nell:330,otis:165,barnaby:120,joss:130,mags:350,ivo:200,bea:440,dov:150,adair:400,lunt:180,rosa:380,davy:460,quill:210}[e]||260;this.cur?.g.forEach(e=>{e.gain.value*=.63}),setTimeout(()=>{this.lvl=-1,this.level(this.tense||0)},1500);let r=t.currentTime+.02;for(let e=0;e<6;e++){let e=t.createOscillator(),i=t.createBiquadFilter(),a=t.createGain(),o=.09+Math.random()*.12;e.type=`sawtooth`;let s=n*2**([0,2,4,7,-3,5][Math.floor(Math.random()*6)]/12);e.frequency.setValueAtTime(s*.9,r),e.frequency.linearRampToValueAtTime(s,r+o*.5),i.type=`bandpass`,i.Q.value=4,i.frequency.setValueAtTime(500,r),i.frequency.linearRampToValueAtTime(1500,r+o*.5),i.frequency.linearRampToValueAtTime(600,r+o),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.5,r+.02),a.gain.linearRampToValueAtTime(0,r+o),e.connect(i).connect(a).connect(this.bus.voice),e.start(r),e.stop(r+o+.02),r+=o+.02}}events(e,t){this.x=e.p.x,this.y=e.p.y;for(let[e,n,r,i]of t){let t={x:n,y:r},a=(e,n=1,r=1)=>this.play(e,{...t,v:n,r});switch(e){case`jump`:a(`cloth`,.5,1.5),a(`spring`,.1,1.6);break;case`land`:{let e=f4(i[1]),t=Math.min(1,i[0]/18);a(`land`+e,.18+t*.4,1.1);break}case`grab`:a(`rung`,.3);break;case`bounce`:a(`spring`,.6);break;case`rivet`:this.play(`ding`,{v:.24,r:1.3+i%10*.05,gap:0});break;case`secret`:a(`chime`,.9),a(`paper`,.8);break;case`favour`:a(`chime`,.9,.8);break;case`power`:a(`uiok`,.8);break;case`life`:a(`bell`,.7,1.4);break;case`check`:a(`bell`,.6);break;case`joint`:a(`hammer`,1),a(`clang`,.5);break;case`allJoints`:a(`bell`,.9);break;case`beatOn`:a(`rung`,.3,.7);break;case`beatOff`:a(`chain`,.25);break;case`dropShake`:a(`wood`,.5);break;case`dropFall`:a(`smash`,.4);break;case`tell`:a(`chain`,.45,1.2);break;case`spawn`:a(`landwood`,.4,.7);break;case`thud`:a(i===`spool`?`landwood`:`landsteel`,.45,.75);break;case`clank`:a(`landsteel`,.4);break;case`smash`:a(i===`crate`?`wood`:`smash`,.4);break;case`pop`:a(i===`slop`?`squish`:`shot`,.4);break;case`hop`:a(`pop`,.4,1.4);break;case`foeDown`:a(i[0]===`gull`?`gull`:`clang`,.55),a(`punch`,.5);break;case`foeHop`:a(`hiss`,.25,1.5);break;case`foeLand`:a(`landsteel`,.35,.8);break;case`gull`:a(`gull`,.5);break;case`tellShot`:a(`hiss`,.3,1.8);break;case`shot`:a(`shot`,.6);break;case`lob`:a(`squish`,.5);break;case`charge`:a(`horn`,.5,.6);break;case`kettle`:a(`whistle`,.4,1.5);break;case`boom`:a(`slam`,.8);break;case`jet`:a(`hiss`,.35);break;case`zap`:a(`zap`,.25);break;case`strike`:a(`thunder`,1,1.3);break;case`gust`:a(`wind`,.6);break;case`hatOff`:a(`landsteel`,.9,1.3),a(`squish`,.6);break;case`die`:a(`squish`,.9),this.jingle(`lose`);break;case`respawn`:a(`pop`,.6);break;case`chase`:a(`roar`,.9,.7);break;case`beat`:a(`hammer`,i?.9:.4,.7);break;case`collapse`:a(`smash`,.6,.7);break;case`bossIn`:this.jingle(`sting`),a(`roar`,.8,.7);break;case`bossHit`:a(`clang`,1),a(`whistle`,.6);break;case`bossDown`:a(`slam`,1),a(`whistle`,.9,.7);break;case`bossOpen`:a(`hiss`,.8,.8);break;case`slam`:a(`slam`,.9);break;case`swipe`:a(`chain`,.9,.7);break;case`chord`:a(`horn`,.6,.5),a(`hiss`,.8);break;case`springHook`:a(`spring`,.7,.8);break;case`hurry`:a(`whistle`,.6);break;case`whistleOut`:a(`whistle`,.9,.8);break;case`clear`:a(`bell`,1),this.jingle(`win`)}}}},m4=e=>document.querySelector(e),h4=m4(`#ui`),g4=m4(`#hud`),_4=m4(`#touch`),v4=window.bridge,y4=[...u],b4=[``,`Street Hoarding`,`Tenth Floor`,`Crane Deck`,`Spire`,`Storm Top`,`After Hours`,`Mods folder`],x4={"1-4":[`Mrs. Adair`,`her lost kettle`],"2-4":[`Mr. Lunt`,`his window squeegee`],"3-2":[`Rosa`,`her fiddle bow`],"4-4":[`Quill`,`his pocket watch`],"5-4":[`Davy`,`his camera`]},S4={vMaster:.8,vMusic:.8,vSfx:.9,vVoice:.8,vMenu:.8,vAmb:.7,quality:`auto`,window:`full`,shake:1,hints:1,sub:1,text:1,ghost:1,rumble:1,cap:0,a_lives:0,a_shield:0,a_air:0,a_clock:0,a_slow:1,a_hat:0,keys:{L:[`ArrowLeft`,`KeyA`],R:[`ArrowRight`,`KeyD`],U:[`ArrowUp`,`KeyW`],D:[`ArrowDown`,`KeyS`],J:[`Space`,`KeyZ`]},pad:{J:0}},Z=structuredClone(S4),C4=0,Q=null,w4=[null,null,null],T4=()=>({v:1,lv:{},diff:`normal`,shift:0,top:0,rivets:0,best:0,seen:{},ghosts:{},t:0}),E4={async get(e){if(v4)return v4.load(e);try{return JSON.parse(localStorage.getItem(`ibr_`+e))}catch{return null}},put(e,t){if(v4)return v4.save(e,t);try{localStorage.setItem(`ibr_`+e,JSON.stringify(t))}catch{}}},e3=()=>{w4[C4]=Q,E4.put(`slot`+C4,Q)},t3=()=>E4.put(`settings`,Z),n3=(e,t=Q.shift)=>Q.lv[e+(t?`@`+t:``)],r3=e=>{let t=u.indexOf(e);return t<0?!0:e.id[0]===`6`?Q.done||i3()>=40:t===0||!!n3(u[t-1].id)||!!n3(e.id)},i3=()=>u.reduce((e,t)=>e+([0,1,2].reduce((e,n)=>{let r=Q.lv[t.id+(n?`@`+n:``)];return r?e.map((e,t)=>e|(r.sec?.[t]||0)):e},[0,0,0])||[0,0,0]).reduce((e,t)=>e+t,0),0),a3=new Set,o3=`keys`,s3=0,c3=null,l3={},u3=e=>({ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,Space:`Space`,Escape:`Esc`})[e]||e.replace(`Key`,``).replace(`Digit`,``);addEventListener(`keydown`,e=>{c3?(e.preventDefault(),e.code!==`Escape`&&(Z.keys[c3]=[e.code,S4.keys[c3].find(t=>t!==e.code)]),c3=null,t3(),r6(`settings`)):([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(e.code)&&e.preventDefault(),d3(`keys`),e.repeat||(a3.add(e.code),ab.start()),m3===`play`?(e.code===`Escape`||e.code===`KeyP`)&&x6():E3({ArrowUp:`u`,ArrowDown:`d`,ArrowLeft:`l`,ArrowRight:`r`,KeyW:`u`,KeyS:`d`,KeyA:`l`,KeyD:`r`,Enter:`ok`,Space:`ok`,Escape:`back`}[e.code],e.repeat))}),addEventListener(`keyup`,e=>a3.delete(e.code)),addEventListener(`blur`,()=>{a3.clear(),s3=0,m3===`play`&&x6()}),addEventListener(`pointerdown`,e=>{ab.start(),e.pointerType===`touch`&&d3(`touch`),(m3===`title`||m3===`scene`)&&E3(`ok`)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`popstate`,()=>{top===window&&(history.pushState(0,``),m3===`play`?x6():E3(`back`))});function d3(e){e!==o3&&(o3=e,document.body.dataset.dev=e,_4.style.display=e===`touch`&&m3===`play`?``:`none`)}var f3=()=>{let e=s3|p3;for(let[t,n]of[[`L`,1],[`R`,2],[`U`,4],[`D`,8],[`J`,16]])Z.keys[t].some(e=>a3.has(e))&&(e|=n);return e},p3=0;_4.innerHTML=`<div id="pad"><i></i></div><div id="jb">Jump</div><div id="pb">II</div>`,_4.style.display=`none`;{let e=m4(`#pad`),t=e.firstChild,n=null,r=n=>{let r=e.getBoundingClientRect(),i=(n.clientX-r.left)/r.width-.5,a=(n.clientY-r.top)/r.height-.5;s3=s3&16|i<-.13|(i>.13?2:0)|(a<-.27?4:0)|(a>.27?8:0),t.style.transform=`translate(${Math.max(-.4,Math.min(.4,i))*r.width}px,${Math.max(-.4,Math.min(.4,a))*r.height}px)`};e.onpointerdown=t=>{n=t.pointerId,e.setPointerCapture(n),r(t)},e.onpointermove=e=>{e.pointerId===n&&r(e)},e.onpointerup=e.onpointercancel=()=>{n=null,s3&=16,t.style.transform=``};let i=m4(`#jb`);i.onpointerdown=e=>{i.setPointerCapture(e.pointerId),s3|=16},i.onpointerup=i.onpointercancel=()=>{s3&=-17},m4(`#pb`).onpointerdown=()=>x6()}var m3=`load`,h3=``,g3=0,_3={},v3=`title`,y3=[],b3=null,x3=(e=`ui`)=>ab.play(e,{bus:`menu`,v:.6});function S3(e,t,n={}){h4.innerHTML=`<div class="scr ${n.c||`dim`}">${e}</div>`,(y3=[...h4.querySelectorAll(`button`)]).forEach((e,t)=>{e.onpointerenter=e=>{e.pointerType!==`touch`&&T3(t)},e.onclick=n=>{n.stopPropagation(),T3(t,1),w3(e)}}),C3=t,b3=n.back,g3=-1;let r=n.focus??_3[h3]??0;T3(Math.min(r,y3.length-1),1)}var C3={},w3=e=>{e&&!e.disabled&&(x3(`uiok`),_3[h3]=g3,C3[e.dataset.a]?.(e.dataset.v,e))},T3=(e,t)=>{e<0||e===g3||(y3[g3]?.classList.remove(`f`),g3=e,y3[e]?.classList.add(`f`),y3[e]?.scrollIntoView({block:`nearest`}),t||x3())};function E3(e,t){if(!e)return;if(m3===`title`){e===`ok`&&!t&&(x3(`uiok`),r6(`slots`));return}if(m3===`scene`){e!==`ok`&&e!==`back`||t||(E6?.(),E6=null);return}if(m3!==`menu`)return;if(e===`back`){t||(x3(`uiback`),b3?.());return}if(e===`ok`){t||w3(y3[g3]);return}let n=y3[g3];if(!n)return;if((e===`l`||e===`r`)&&n.dataset.s){C3[n.dataset.a]?.(e===`r`?`+`:`-`,n);return}let r=n.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=-1,s=1e9;y3.forEach((t,n)=>{if(n===g3)return;let r=t.getBoundingClientRect(),c=r.left+r.width/2-i,l=r.top+r.height/2-a,u=e===`u`?-l:e===`d`?l:e===`l`?-c:c,d=Math.abs(e===`u`||e===`d`?c:l);if(u<6)return;let f=u+d*2.4;f<s&&(s=f,o=n)}),o>=0?T3(o):e===`u`?T3(y3.length-1):e===`d`&&T3(0)}var e6=(e,t,n=``,r=``)=>`<button data-a="${e}" data-v="${n}" ${r}>${t}</button>`,t6=e=>`${Math.floor(e/60)}:${(e%60).toFixed(2).padStart(5,`0`)}`,n6=e=>{let t=``;for(let n=0;n<Math.floor(e/5);n++)t+=`<s>IIII</s> `;return t+`I`.repeat(e%5)||`-`};function r6(e){h3=e,m3=`menu`,g4.style.display=`none`,_4.style.display=`none`;let t=e=>()=>r6(e);if(e===`title`)m3=`title`,h4.innerHTML=`<div class="scr title"><h1>Ironbeam<br><b>Rescue</b></h1><div style="font-size:1.5rem;text-shadow:0 0 .8rem #000">${o3===`touch`?`Tap`:`Press <span class="key">`+(o3===`pad`?`A`:`Space`)+`</span>`} to start</div></div>`,ab.music(`menu`),ab.level(0);else{if(e===`slots`)return S3(`<div class="slab"><h2>Whose shift is it?</h2><div class="col">${w4.map((e,t)=>e6(`go`,`Slot ${t+1}<span class="sm"> &nbsp; ${e?Object.keys(e.lv).length+` levels cleared`:`New game`}</span>`,t)).join(``)}<div class="row">${w4.some(Boolean)?e6(`wipe`,`Erase a slot`):``}${e6(`set`,`Settings`)}${e6(`cr`,`Credits`)}${v4?e6(`quit`,`Quit`):``}</div></div></div>`,{go:e=>{C4=+e,Q=w4[C4]||T4(),!Object.keys(Q.lv).length&&!Q.seen.p1?(e3(),h6(u[0])):r6(`map`)},wipe:()=>r6(`wipe`),set:()=>{v3=`slots`,r6(`settings`)},cr:()=>r6(`credits`),quit:()=>v4.quit()},{back:t(`title`)});if(e===`wipe`)return S3(`<div class="slab"><h2>Erase which slot?</h2><p class="sm">This cannot be undone.</p><br><div class="col">${e6(`no`,`Keep everything`)}${w4.map((e,t)=>e?e6(`y`,`Erase slot ${t+1}`,t):``).join(``)}</div></div>`,{no:t(`slots`),y:e=>{w4[e]=null,E4.put(`slot`+e,null),r6(`slots`)}},{back:t(`slots`),focus:0});if(e===`map`){ab.music(`menu`),ab.level(0);let e=[1,2,3,4,5,6];return y4.length>u.length&&e.push(7),S3(`<div class="slab"><div class="row" style="justify-content:space-between"><h2>Site map</h2><div class="row">${e6(`sh`,m[Q.shift].name,``,Q.done?`data-s=1`:`disabled`)}${e6(`df`,p[Q.diff].name,``,`data-s=1`)}${e6(`col`,`Tally`)}${e6(`set`,`Settings`)}</div></div>${e.map(e=>{let t=e===7?y4.slice(u.length):u.filter(t=>+t.id[0]===e);return`<div class="place"><b>${b4[e]}</b><span class="sm">${e===6&&!r3(t[0])?`Opens after Hobnail falls, or with 40 blueprints`:``}</span></div><div class="map">${t.map(e=>{let t=n3(e.id),n=r3(e);return e6(`lv`,`${n?e.name:`Locked`}<small>${t?t6(t.best)+` &nbsp; `+`◆`.repeat(t.sec.reduce((e,t)=>e+t,0))+`◇`.repeat(3-t.sec.reduce((e,t)=>e+t,0))+(t.nohit?` ★`:``):n?`Not cleared`:``}</small>`,y4.indexOf(e),n?``:`disabled`)}).join(``)}</div>`}).join(``)}</div>`,{lv:e=>h6(y4[e]),df:e=>{let t=Object.keys(p);Q.diff=t[(t.indexOf(Q.diff)+(e===`-`?t.length-1:1))%t.length],e3(),_3.map=g3,r6(`map`)},sh:e=>{Q.shift=(Q.shift+(e===`-`?2:1))%3,e3(),_3.map=g3,r6(`map`)},col:()=>r6(`collection`),set:()=>{v3=`map`,r6(`settings`)}},{back:t(`slots`),focus:_3.map??4+Math.max(0,u.findIndex(e=>r3(e)&&!n3(e.id)))})}if(e===`collection`){let e=Object.values(Q.lv);return S3(`<div class="slab"><h2>The tally</h2><div style="display:grid;grid-template-columns:auto auto auto;gap:.5rem 1.8rem;align-items:baseline">${[[`Levels cleared`,u.filter(e=>Q.lv[e.id]).length,30],[`Blueprints found`,i3(),90],[`No-hit stars`,u.filter(e=>[0,1,2].some(t=>Q.lv[e.id+(t?`@`+t:``)]?.nohit)).length,30],[`Gold times`,u.filter(e=>Q.lv[e.id]&&Q.lv[e.id].best<=d6(e)).length,30],[`Levels with every rivet`,e.filter(e=>e.all).length,90],[`Favours done`,u.filter(e=>Q.lv[e.id]?.fav).length,5],[`Night Shift levels`,u.filter(e=>Q.lv[e.id+`@1`]).length,30],[`Storm Shift levels`,u.filter(e=>Q.lv[e.id+`@2`]).length,30],[`Brutal clears`,e.filter(e=>e.brutal).length,90]].map(([e,t,n])=>`<span>${e}</span><b>${t} / ${n}</b><span class="tally sm">${n6(Math.min(t,30))}</span>`).join(``)}</div><br><h2 style="font-size:1.2rem">Favours</h2>${Object.entries(x4).map(([e,[t,n]])=>`<p class="sm">${Q.lv[e]?.fav?`✓ `+t+` has `+n+` back.`:t+` is looking for `+n+`.`}</p>`).join(``)}<br>${e6(`b`,`Back`)}</div>`,{b:t(`map`)},{back:t(`map`)})}if(e===`credits`)return S3(`<div class="slab" style="max-width:46rem;line-height:1.5"><h2>Credits</h2><p><b>Produced by Jack Orville Rose Jr</b></p><br><p class="sm">Game, levels, plush animals, machines, surfaces and music made for Ironbeam Rescue.<br>Sounds: CC0 packs by Kenney and OpenGameArt authors.<br>Motion: mocap.cs.cmu.edu (NSF EIA-0196217).<br>Instruments: FluidR3 GM by Frank Wen (MIT).<br>Fonts: Bungee and Rubik (SIL OFL). Engine: Three.js (MIT), Electron (MIT).</p><br>${e6(`b`,`Back`)}</div>`,{b:t(`slots`)},{back:t(`slots`)});if(e===`pause`)return S3(`<div class="slab"><h2>Tea break</h2><div class="col">${e6(`go`,`Keep climbing`)}${e6(`re`,`Restart level`)}${e6(`set`,`Settings`)}${e6(`map`,`Site map`)}</div></div>`,{go:S6,re:()=>h6(o6,1),set:()=>{v3=`pause`,r6(`settings`)},map:C6},{back:S6,focus:0});if(e===`settings`){let e=e=>Math.round(Z[e]*10),t=[[`vMaster`,`Master`],[`vMusic`,`Music`],[`vSfx`,`Effects`],[`vVoice`,`Voices`],[`vMenu`,`Menus`],[`vAmb`,`Weather`]],n={quality:[`Picture`,{auto:`Auto`,laptop:`Laptop`,p1080:`1080p`,p1440:`1440p`,p2160:`4K`}],...v4?{window:[`Window`,{full:`Full screen`,border:`Borderless`,win:`Windowed`}]}:{},cap:[`Frame limit`,{0:`Uncapped`,60:`60`,30:`30`}],text:[`Text size`,{1:`Normal`,1.2:`Large`,1.4:`Huge`}],shake:[`Screen shake`,{1:`On`,.4:`Low`,0:`Off`}],hints:[`Hints`,{1:`On`,0:`Off`}],ghost:[`Race your ghost`,{1:`On`,0:`Off`}],rumble:[`Vibration`,{1:`On`,0:`Off`}]},r={a_slow:[`Game speed`,{1:`100%`,.85:`85%`,.7:`70%`}],a_lives:[`Endless lives`,{0:`Off`,1:`On`}],a_hat:[`Start with a hard hat`,{0:`Off`,1:`On`}],a_air:[`Jump again in the air`,{0:`Off`,1:`On`}],a_clock:[`Stop the whistle clock`,{0:`Off`,1:`On`}],a_shield:[`Only falls can hurt`,{0:`Off`,1:`On`}]},i=e=>Object.entries(e).map(([e,[t,n]])=>e6(`o`,`${t}<i>${n[Z[e]]}</i>`,e,`data-s=1 data-k=${e}`)).join(``);return S3(`<div class="slab"><h2>Settings</h2><div class="set"><h3>Sound</h3>${t.map(([t,n])=>e6(`v`,`${n}<i>${`▮`.repeat(e(t))}${`▯`.repeat(10-e(t))}</i>`,t,`data-s=1 data-k=${t}`)).join(``)}<h3>Picture and play</h3>${i(n)}<h3>Assist: use anything you like</h3>${i(r)}<h3>Keys</h3>${[[`L`,`Left`],[`R`,`Right`],[`U`,`Climb`],[`D`,`Duck`],[`J`,`Jump`]].map(([e,t])=>e6(`k`,`${t}<i>${c3===e?`Press a key`:Z.keys[e].filter(Boolean).map(u3).join(` or `)}</i>`,e)).join(``)}${e6(`pad`,`Controller jump<i>${[`A`,`B`,`X`,`Y`][Z.pad.J]}</i>`)}${e6(`b`,`Done`)}</div></div>`,{v:(e,t)=>{let n=t.dataset.k;Z[n]=Math.max(0,Math.min(1,Math.round((Z[n]+(e===`-`?-.1:.1)-(e!==`-`&&e!==`+`&&Z[n]>.99?1.1:0))*10)/10)),ab.vol(),i6()},o:(e,t)=>{let i=t.dataset.k,a=Object.keys((n[i]||r[i])[1]).sort((e,t)=>0),o=a[(a.findIndex(e=>e===String(Z[i]))+(e===`-`?a.length-1:1))%a.length];Z[i]=isNaN(+o)?o:+o,a6(i),i6()},k:e=>{c3=e,i6()},pad:()=>{Z.pad.J=(Z.pad.J+1)%4,i6()},b:()=>r6(v3)},{back:()=>r6(v3)})}}}var i6=()=>{t3(),_3.settings=g3,r6(`settings`)};function a6(e){e===`quality`&&ib.quality(Z.quality),e===`window`&&v4?.window(Z.window),document.documentElement.style.setProperty(`--k`,Z.text)}var o6=null,$=null,s6=0,c6=[],l6=0,u6=[],d6=e=>(e.time||90)*.42,f6=(e=2)=>new Promise(t=>{let n=0,r=()=>++n>e?t():requestAnimationFrame(r);r()}),p6=(e=``)=>{h4.innerHTML=`<div class="scr load"><h2>${e}</h2><div class="tally" style="font-size:2rem"><s>IIII</s></div></div>`},m6=()=>({lives:Z.a_lives,shield:Z.a_shield,airJump:Z.a_air,noClock:Z.a_clock,hat:Z.a_hat});async function h6(e,t){o6=e,m3=`load`,g4.style.display=`none`,p6(e.name),await f6();let n=`p`+e.id[0];!t&&e.id.endsWith(`-1`)&&T6[n]&&!Q.seen[n]&&(Q.seen[n]=1,e3(),await tb(n),p6(e.name),await f6()),$=te(o6,{diff:Q.diff,shift:Q.shift,assist:m6(),rivets:Q.rivets,seed:7}),ib.load($);let r=o6.id+`@`+Q.shift;ib.setGhost(Z.ghost?Q.ghosts[r]:null),u6=[],c6=[],s6=l6=0,ib.frame($,1,.001,ab),await f6(1);let i=o6.place||+o6.id[0];ab.music(o6.boss?`p`+i:`p`+(i>6?6:i)),ab.level(0),ab.ambience(ib.look),m3=`play`,h4.innerHTML=``,g4.style.display=``,g4.innerHTML=`<div class="sc"></div><div class="lv"></div><div class="bn"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="13" cy="13" r="10"/><path d="M13 7v6l4 3"/></svg><span></span></div><div class="nm">${o6.name}</div><div class="hint" style="opacity:0"></div><div class="toast" style="opacity:0"></div>`,setTimeout(()=>{let e=g4.querySelector(`.nm`);e&&(e.style.opacity=0)},1900),rb=performance.now(),_4.style.display=o3===`touch`?``:`none`,x4[o6.id]&&b6(`${x4[o6.id][0]} lost ${x4[o6.id][1]}`,4)}var g6=`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3l6 6h10l6-6 1 14-12 11L3 17z" fill="#dc6826"/><path d="M4 9l6-1h10l6 1v3H4z" fill="#c22a22"/><path d="M8 18l7 9 7-9-7 3z" fill="#fbf1e2"/><circle cx="10.5" cy="16" r="1.9"/><circle cx="19.5" cy="16" r="1.9"/><circle cx="15" cy="21" r="1.6"/></svg>`,_6={run:()=>`${v6(`L`)}${v6(`R`)} to run`,jump:()=>`Hold ${v6(`J`)} to jump higher`,stomp:()=>`Land on top of it`,climb:()=>`${v6(`U`)} to climb`,hop:()=>`Jump the spools. Hobnail drops more.`,awning:()=>`Awnings throw you up`,belt:()=>`Belts carry you. Jump with them to go farther.`,against:()=>`This one runs against you`,joints:()=>`Set every hot rivet, then ring the bell`,bucket:()=>`Ride the buckets`,updown:()=>`One goes down, one goes up`,chase:()=>`The floor falls on the beat. Run!`,chaseUp:()=>`The floor falls on the beat. Climb!`,valve:()=>`Dodge, then jump on the red valve`,pair:()=>`Stand on one, the other rises`,duck:()=>`Hold ${v6(`D`)} to duck the steam`,wind:()=>`Watch the flags. Jump with the wind.`,hook:()=>`Jump as the hook swings away`,trolley:()=>`Bounce on the yellow trolley`,beatg:()=>`These slide in and out on the beat`,bolt:()=>`Leave the blue ring before it strikes`},v6=e=>o3===`touch`?{L:`<span class="key">pad</span>`,R:``,U:`<span class="key">pad up</span>`,D:`<span class="key">pad down</span>`,J:`<span class="key">Jump</span>`}[e]:`<span class="key">${o3===`pad`?{L:`←`,R:`→`,U:`↑`,D:`↓`,J:[`A`,`B`,`X`,`Y`][Z.pad.J]}[e]:u3(Z.keys[e][0])}</span>`,y6=0,b6=(e,t=2)=>{let n=g4.querySelector(`.toast`);n&&(n.innerHTML=e,n.style.opacity=1,y6=t)},x6=()=>{m3===`play`&&(r6(`pause`),ab.play(`ui`,{bus:`menu`}))},S6=()=>{m3=`play`,h4.innerHTML=``,g4.style.display=``,rb=performance.now(),s6=0,_4.style.display=o3===`touch`?``:`none`,a3.clear()},C6=()=>{ab.ambience(null,!1),nb().then(()=>r6(`map`))};function w6(e,t=.5){if(!Z.rumble)return;o3===`touch`&&navigator.vibrate?.(e);let n=[...navigator.getGamepads?.()||[]].find(e=>e?.vibrationActuator);n&&o3===`pad`&&n.vibrationActuator.playEffect(`dual-rumble`,{duration:e,strongMagnitude:t,weakMagnitude:t}).catch(()=>{})}var T6={p1:{lv:`1-1`,cast:[[`nell`,3,`idle`,.5],[`otis`,5,`talk`,-.5]],lines:[[`otis`,`Hobnail broke loose. He has our crew!`],[`nell`,`Then I am going up.`],[`otis`,`I will light the lamps for you.`]]},p2:{lv:`2-2`,cast:[[`nell`,4,`idle`,.6],[`joss`,5.6,`cheer`,-.3],[`barnaby`,7.6,`talk`,-.6]],lines:[[`barnaby`,`I rescued the bear. Write that down.`],[`joss`,`She did it, Mr. Stroud.`],[`nell`,`Four more to find.`]]},p3:{lv:`3-1`,cast:[[`nell`,3,`idle`,.5],[`mags`,4.8,`talk`,-.4]],lines:[[`mags`,`Hobnail is not mean. His brake snapped.`],[`nell`,`So he cannot stop?`],[`mags`,`Somebody has to stop him.`]]},p4:{lv:`4-1`,cast:[[`nell`,3,`sit`,.3],[`ivo`,4.8,`idle`,-.4],[`barnaby`,7,`lean`,-.5]],lines:[[`nell`,`It is so far up, Ivo.`],[`ivo`,`One floor. Then one more.`],[`barnaby`,`I would come, but my hat.`]]},p5:{lv:`5-1`,cast:[[`nell`,3,`idle`,.5],[`bea`,4.7,`talk`,-.4]],lines:[[`bea`,`Dov is up there with him.`],[`nell`,`Jump the ball. Hit the red valve.`],[`bea`,`Bring them both home.`]]},end:{lv:`5-3`,at:[-8,0],walk:1,cast:[[`dov`,0,`walk`],[`bea`,1.4,`walk`],[`ivo`,2.7,`walk`],[`mags`,4,`walk`],[`joss`,5.5,`walk`],[`otis`,7,`walk`],[`nell`,8.6,`walk`]],lines:[[`dov`,`The beam holds.`],[`nell`,`Of course it does. I riveted it.`],[`otis`,`Come on. Tea is getting cold.`]]}},E6=null,eb=null;async function tb(e){let t=T6[e],n=u.find(e=>e.id===t.lv),r=te({...n,e:[],h:[],t:[],f:void 0,chase:void 0,...t.walk?{g:[...n.g,[-30,0,30,0,`beam`,0]]}:{}},{shift:0,empty:!0}),i=t.at||n.start;r.p.x=i[0]+4.6,r.p.y=i[1],ib.load(r,{title:1,crane:e!==`end`,dist:t.walk?11:8.2}),ib.nell.root.traverse(e=>{e.visible=!1});let a=t.cast.map(([e,n,r,a])=>{let o=new fv(e,{shells:12});return o.root.position.set(i[0]+n,i[1],.2),o.root.rotation.y=t.walk?Math.PI/2:a,o.clip=r,ib.scene.add(o.root),o});e===`end`&&(r.p.x=i[0]+6,ab.music(`p5`)),ib.snapCam(r),ib.gy=i[1]-(t.walk?.4:.95),ib.cy=ib.gy+2.15,eb={w:r,act:a,q:t,cy:ib.cy,cx:ib.cx},g4.style.display=`none`,h4.innerHTML=`<div class="scr" style="background:none"><div class="bar" style="top:0"></div><div class="bar" style="bottom:0"></div><div class="cap" style="--sub:${Z.text}"></div></div>`,m3=`scene`,rb=performance.now();let o=!1;await new Promise(e=>{E6=()=>{o=!0,e()},(async()=>{for(let[e,n]of t.lines){if(o)return;let r=h4.querySelector(`.cap`);r&&(r.innerHTML=`<b>${e[0].toUpperCase()+e.slice(1)}</b> &nbsp; ${n}`),ab.talk(e),a[t.cast.findIndex(t=>t[0]===e)]?.bounce(1.18),await new Promise(e=>setTimeout(e,2900))}o||(E6=null,e())})()}),eb=null,m3=`load`}async function nb(){let e=u[0];$=te({...e,e:[],t:[],h:e.h,start:[18.6,0]},{empty:!0}),o6=null,ib.load($,{title:1,dist:7.6,face:.35}),ib.cy=1.4,ib.gy=-.9,ab.ambience(ib.look)}var rb=0,ib,ab,ob=0;function sb(e){for(let t of[e.E,e.H])for(let e of t)e._x=e.x,e._y=e.y;e.p._x=e.p.x,e.p._y=e.p.y;for(let t of e.P)t._x=t.x0,t._y=t.y}function cb(e){if(requestAnimationFrame(cb),Z.cap&&e-ob<1e3/Z.cap-2)return;ob=e;let t=e-rb,n=Math.min(.1,t/1e3);if(rb=e,p3=function(){let e=[...navigator.getGamepads?.()||[]].find(e=>e?.connected);if(!e)return 0;let t=t=>e.buttons[t]?.pressed,n=e.axes[0]||0,r=e.axes[1]||0,i={l:t(14)||n<-.4,r:t(15)||n>.4,u:t(12)||r<-.5,d:t(13)||r>.5,ok:t(Z.pad.J),back:t(1),st:t(9)};for(let e in i)i[e]&&!l3[e]&&(d3(`pad`),ab.start(),m3===`play`?e===`st`&&x6():E3(e===`st`?`ok`:e));return l3=i,+!!i.l|(i.r?2:0)|(i.u?4:0)|(i.d?8:0)|(i.ok?16:0)}(),ib&&(m3!==`load`||$)){if(m3===`play`){let e=n*(Z.a_slow||1);ib.freeze>0&&(ib.freeze-=n,e=0),ib.slow>0&&(ib.slow-=n,e*=.35),s6+=e;let r=f3();for(;s6>=.008333333333333333&&m3===`play`;){if(s6-=d,sb($),fe($,r),$.ev.length&&(u6.push(...$.ev),$.ev.length=0),$.t>=l6){l6+=.05;let e=$.p;c6.length<36e3&&c6.push(Math.round(e.x*100)/100,Math.round(e.y*100)/100,+(e.face>0)|(e.g<0&&e.pl<0?2:0)|(e.lad>=0?4:0))}if($.state!==`play`||ib.freeze>0)break}if(u6.length){ib.events($,u6,ab),ab.events($,u6);for(let e of u6)e[0]===`secret`&&b6(`Blueprint found`),e[0]===`favour`&&b6(`Favour found`),e[0]===`life`&&b6(`Extra life`),e[0]===`allJoints`&&b6(`All set. Ring the bell!`),e[0]===`bossIn`&&ab.music(`boss`),e[0]===`bossDown`&&ab.music(`p`+o6.id[0]),(e[0]===`die`||e[0]===`hatOff`)&&w6(120,.8),e[0]===`land`&&e[3][0]>14&&w6(25,.3);u6=[]}let i=$.boss&&$.boss.st!==`wait`&&$.boss.hp>0;ab.level(i||$.chase&&!$.chase.done||$.bonus<10&&$.bonus>0?2:$.E.some(e=>!e.dead&&Math.hypot(e.x-$.p.x,e.y-$.p.y)<9)||$.H.length?1:0),function(e){let t=g4.children;if(!t.length)return;let n=String($.score).padStart(6,`0`);t[0].textContent!==n&&(t[0].textContent=n);let r=Math.max(0,$.lives);t[1].dataset.n!==String(r)&&(t[1].dataset.n=r,t[1].innerHTML=Z.a_lives?g6+`<b>∞</b>`:r>7?`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M4 3l6 6h10l6-6 1 14-12 11L3 17z" fill="#dc6826"/><path d="M4 9l6-1h10l6 1v3H4z" fill="#c22a22"/><path d="M8 18l7 9 7-9-7 3z" fill="#fbf1e2"/><circle cx="10.5" cy="16" r="1.9"/><circle cx="19.5" cy="16" r="1.9"/><circle cx="15" cy="21" r="1.6"/></svg><b style="font:400 1.4rem Bungee">${r}</b>`:g6.repeat(r));let i=String(Math.ceil($.bonus)*100);if(t[2].lastChild.textContent!==i&&(t[2].lastChild.textContent=i),t[2].classList.toggle(`low`,$.bonus<10&&$.bonus>0),(y6-=e)<0&&(t[5].style.opacity=0),Z.hints&&o6.t){let e=o6.t.find(e=>Math.abs(e[0]-$.p.x)<4.5&&Math.abs(e[1]-$.p.y)<3),n=t[4];if(e&&_6[e[2]]){let t=_6[e[2]]();n.dataset.x!==t&&(n.dataset.x=t,n.innerHTML=t),n.style.opacity=1}else n.style.opacity=0}else t[4].style.opacity=0}(n),ib.tune(t),ib.frame($,Math.min(1,s6/d),n,ab),$.state===`clear`?function(){let e=o6.id+(Q.shift?`@`+Q.shift:``),t=Q.lv[e]||{best:1e9,sec:[0,0,0]},n=$.t,r=!Q.lv[e],i=n<t.best,a=$.got.every(e=>e),o=Z.a_shield||Z.a_air||Z.a_slow<1;Q.lv[e]={best:o&&!r?t.best:Math.min(t.best,n),sec:t.sec.map((e,t)=>e|$.sec[t]),fav:t.fav|$.fav,nohit:t.nohit|+($.hits===0&&!o),all:t.all|+!!a,brutal:t.brutal|+(Q.diff===`brutal`),score:Math.max(t.score||0,$.score)},i&&!o&&(Q.ghosts[o6.id+`@`+Q.shift]=c6),Q.rivets=$.rivets;let s=o6.id===`5-5`;s&&(Q.done=1),e3(),m3=`load`,setTimeout(async()=>{s&&(await tb(`end`),await nb());let t=u.indexOf(o6),a=t>=0&&t<24||t>=25&&t<29?u[t+1]:null;_3.map=void 0,g4.style.display=`none`,m3=`menu`,h3=`clear`;let o=Q.lv[e];S3(`<div class="slab"><h2>${o6.name}: done</h2><div style="display:grid;grid-template-columns:auto auto;gap:.4rem 2rem;font-size:1.2rem"><span>Score</span><b>${$.score}</b><span>Time</span><b>${t6(n)}${i&&!r?` New best`:``}</b><span>Gold time</span><b>${t6(d6(o6))}${n<=d6(o6)?` ✓`:``}</b><span>Blueprints</span><b>${o.sec.reduce((e,t)=>e+t,0)} of 3</b><span>Rivets</span><b>${$.got.reduce((e,t)=>e+t,0)} of ${$.got.length}</b>${$.hits===0?`<span>No-hit star</span><b>★</b>`:``}</div>${$.fav&&x4[o6.id]?`<br><p>${x4[o6.id][0]} hugs you for ${x4[o6.id][1]}.</p>`:``}<br><div class="row">${a?e6(`nx`,`Next level`):``}${e6(`re`,`Go again`)}${e6(`map`,`Site map`)}</div></div>`,{nx:()=>h6(a),re:()=>h6(o6,1),map:C6},{back:C6,focus:0})},s?1800:1700)}():$.state===`over`&&(m3=`menu`,h3=`over`,g4.style.display=`none`,S3(`<div class="slab"><h2>Out of stuffing</h2><p>Sewn up and ready. The level starts over.</p><br><div class="row">${e6(`re`,`Try again`)}${e6(`map`,`Site map`)}</div></div>`,{re:()=>h6(o6,1),map:C6},{back:C6,focus:0}))}else m3===`scene`&&eb?(eb.w.t+=n,eb.act.forEach(e=>{eb.q.walk&&(e.root.position.x+=n*.95),e.update(n)}),ib.frame(eb.w,1,n,null),ib.nell.root.visible=!1):$&&(m3===`title`||m3===`menu`||m3===`load`)&&(h3===`pause`||v3===`pause`&&h3===`settings`?ib.frame($,1,1e-4,null):(o6||($.t+=n,sb($)),ib.frame($,1,n,null)))}}(async()=>{p6(`Ironbeam Rescue`),Z={...S4,...await E4.get(`settings`)||{}},Z.keys={...S4.keys,...Z.keys};for(let e=0;e<3;e++)w4[e]=await E4.get(`slot`+e)||null;if(ab=new p4(Z),v4)for(let e of await v4.mods()||[])e?.id&&e.g&&e.start&&(e.place??=6,e.yr??=[-10,60],e.w??=[-10,60],y4.push(e));if(await Promise.all([o0(`./`),T0(`./`),document.fonts.load(`40px Bungee`),document.fonts.load(`16px Rubik`)]),ib=new o4(m4(`#c`),Z),addEventListener(`resize`,()=>ib.resize()),a6(`text`),await nb(),matchMedia(`(pointer:coarse)`).matches&&d3(`touch`),r6(`title`),top===window&&matchMedia(`(pointer:coarse)`).matches)try{history.pushState(0,``)}catch{}rb=performance.now(),requestAnimationFrame(cb),window.__g={get W(){return $},get mode(){return m3},LEVELS:u,view:ib,errs:[],startLevel:h6,set S(e){Q=e},get S(){return Q}}})().catch(e=>{console.error(e);let t=/webgl/i.test(String(e?.message||e));h4.innerHTML=`<div class="scr load"><h2>${t?`No 3D here`:`Could not load`}</h2><p style="max-width:34rem;text-align:center;line-height:1.5">${t?`This browser cannot draw 3D (WebGL 2). Turn on graphics acceleration in its settings, or try another browser.`:`Some game files did not arrive. Check your connection, then reload the page.`}</p><button class="f" onclick="location.reload()">Try again</button></div>`});