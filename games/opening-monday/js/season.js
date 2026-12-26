// The calendar, the weather, the bucks who live there, and your record. Produced by Jack Orville Rose Jr
import{PLACES}from'./places.js';import{rackGenes,rackScore}from'./deer.js';import{rng}from'./treegen.js';import{rutPhase}from'./herd.js';
export const DAYS=[[255,'Sat Sep 12','scout'],[262,'Sat Sep 19','scout'],[269,'Sat Sep 26','archery','Archery opens'],[276,'Sat Oct 3','archery'],[283,'Sat Oct 10','archery'],[290,'Sat Oct 17','archery'],[297,'Sat Oct 24','archery'],[304,'Sat Oct 31','archery'],[311,'Sat Nov 7','archery'],[318,'Sat Nov 14','archery'],[324,'Fri Nov 20','archery'],[327,'Mon Nov 23','gun','Opening Monday'],[328,'Tue Nov 24','gun'],[332,'Sat Nov 28','gun'],[339,'Sat Dec 5','gun','Last weekend of buck season'],[346,'Sat Dec 12','archery'],[348,'Mon Dec 14','muzzle','Muzzleloader opens'],[353,'Sat Dec 19','muzzle'],[362,'Mon Dec 28','archery'],[381,'Sat Jan 16','heritage','Heritage season']];
export const KIND={scout:['Scouting','No weapon. Learn the ground, hang cameras.'],archery:['Archery','Bow or crossbow'],gun:['Buck firearms','Any weapon. Wear orange.'],muzzle:['Muzzleloader','Muzzleloader, bow or crossbow'],heritage:['Mountaineer Heritage','Muzzleloader or bow']};
export const legal=(w,k)=>k!=='scout'&&(k==='any'||{bow:1,crossbow:k!=='heritage',muzzle:k!=='archery',rifle:k==='gun'}[w]);
export const SKY={clear:'Clear',partly:'Partly cloudy',overcast:'Overcast',fog:'Morning fog',rain:'Light rain',snow:'Snow'};
const st=(a,b,x)=>Math.max(0,Math.min(1,(x-a)/(b-a)));
export function weather(year,doy,alt=300){const R=rng(year*1000+doy*17+5);for(let i=0;i<3;i++)R();const d=doy,base=64-46*st(262,372,d)+0,cold=(alt-300)*.0064;const front=R()<.38;let hi=base+(R()-.5)*18-(front?9:0)-cold*1.8,lo=hi-15-R()*12;const r=R();let sky=r<.26?'clear':r<.56?'partly':r<.76?'overcast':r<.88?'fog':'rain';if(sky==='rain'&&lo<33)sky='snow';let wind=front?8+R()*9:2+R()*7;if(sky==='fog')wind=1+R()*2;const dir=(front?1.57+1.1*(R()-.3):R()*6.28);// blowing toward
  let sn=0;if(d>318){const q=rng(year*77+Math.floor(d/5))();sn=q<.30+st(320,370,d)*.42+(alt-400)/2400?.35+q*1.6:0;sn=Math.min(1,sn);}if(sky==='snow')sn=Math.max(sn,.62);if(hi>47)sn*=.25;return{sky,hi:Math.round(hi),lo:Math.round(lo),wind:Math.round(wind),dir,front,snow:sn<.12?0:sn};}
export const moves=(w,rut)=>{let s=.5+(w.front?.25:0)-(w.wind>13?.22:0)-(w.hi>66?.2:0)-(w.sky==='rain'?.1:0)+(w.sky==='snow'?.1:0)+rut*.28;return s<.42?'Slow':s<.62?'Fair':s<.82?'Good':'Very good';};
const KEY='opening-monday-1';
const fresh=()=>({v:1,year:2026,day:0,pts:300,own:{bow:1,rifle:1},wpn:'bow',bucks:[],wall:[],cams:[],photos:[],known:{},tags:{b:0,d:0},set:{q:'auto',vol:.8,mus:.5,sens:1,inv:0,help:'normal',units:'us',tips:1,fov:62},stats:{hunts:0,shots:0,down:0,best:0,long:0},done:0,seen:{}});
export class Save{
  constructor(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}this.d=Object.assign(fresh(),d||{});this.d.set=Object.assign(fresh().set,this.d.set||{});this.d.stats=Object.assign(fresh().stats,this.d.stats||{});if(!this.d.bucks.length)this.populate();}
  put(){try{localStorage.setItem(KEY,JSON.stringify(this.d));}catch(e){if(this.d.photos.length>6){this.d.photos.splice(0,this.d.photos.length-6);try{localStorage.setItem(KEY,JSON.stringify(this.d));}catch(f){}}}}
  reset(){const s=this.d.set;this.d=fresh();this.d.set=s;this.populate();this.put();}
  populate(){const R=rng(Date.now()&0xffffff);const n=()=>(R()+R()+R())/3;PLACES.forEach((p,i)=>{const k=5+(R()*2|0);for(let j=0;j<k;j++){const age=j===0?4+(R()*3|0):j===1?3+(R()*2|0):1+(R()*3|0);this.d.bucks.push(this.make(p.id,age,.35+n()*.95,(R()*1e9)|0));}});}
  make(place,age,q,seed){const b={id:'b'+seed.toString(36),place,age,q:Math.round(q*100)/100,seed,seen:0};b.name=this.nick(b);return b;}
  genes(b){return rackGenes(b.seed%1000003,b.age,b.q);}
  nick(b){const g=rackGenes(b.seed%1000003,Math.max(3,b.age),b.q),s=rackScore(g),R=rng(b.seed),P=(a)=>a[R()*a.length|0];const n={6:'Six',7:'Seven',8:'Eight',9:'Nine',10:'Ten',11:'Eleven',12:'Twelve',13:'Thirteen'}[s.points]||'Rack';const br=Math.min(g.side[0].tines[0]||9,g.side[1].tines[0]||9);if(g.extra.some(e=>e[4]))return P(['The Drop Tine','Old Drop','Hook']);if(g.extra.length)return P(['Stickers','Brushpile','Thorn '+n,'Kicker']);if(g.spread>19)return'Wide '+n;if((g.side[0].tines[1]||0)>10.5)return'Tall '+n;if(br<2.6)return P(['No Brows','Slick '+n]);if(g.spread<14)return'Narrow '+n;return P(['Preacher','Boone','Hatfield','Coalbank','Old Gray','Split Ear','Sawbuck','Deacon','Limper','Night Shift','Shotgun House','Tater','Walnut','Ironwood','Gauley','Big Otter '+n,'Creek '+n,'Ridge '+n,'Hollow '+n]);}
  here(id){return this.d.bucks.filter(b=>b.place===id);}
  next(){const d=this.d;d.day++;if(d.day>=DAYS.length){this.winter();return true;}this.put();return false;}
  // winter: the ones you let walk come back a year older
  winter(){const d=this.d,R=Math.random;d.day=0;d.year++;d.tags={b:0,d:0};d.done=0;d.bucks=d.bucks.filter(b=>{b.age++;return!(b.age>8||R()<.05+(b.age>6?.25:0));});PLACES.forEach(p=>{const n=this.here(p.id).length;for(let i=n;i<6;i++)d.bucks.push(this.make(p.id,1,.3+(R()+R())/2*1.0,(R()*1e9)|0));});this.put();}
  day(){return DAYS[Math.min(DAYS.length-1,this.d.day)];}
}
export{rutPhase,rackScore};
