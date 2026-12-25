// Turns one line of wave data into timed spawns. Coordinates: x -1..1 across the sky.
export function expand(group, rnd, sim){
  const [t0,form,type,n0,o={}]=group, out=[]; const n=Math.max(1,Math.round(n0*(n0>2?sim.countMul:1))), gap=o.gap??.3, from=o.from??(rnd()<.5?-1:1);
  const add=(t,x,o2={})=>out.push({t:t0+t,type,x:Math.max(-.97,Math.min(.97,x)),...o2});
  const J=()=>rnd.range(-.05,.05), side=rnd()<.5?0:3;
  switch(form){
    case 'rain':  for(let i=0;i<n;i++) add(i*gap,rnd.range(-.85,.85)); break;
    case 'stair': for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5; add(i*gap,from*(-.9+1.8*u)+J(),{town:Math.round((from>0?u:1-u)*5),bend:-from*18});} break;
    case 'column':{const x=rnd.range(-.7,.7),tw=rnd.int(0,5);for(let i=0;i<n;i++) add(i*.28,x,{town:tw,bend:14*from});break;}
    case 'arc':   for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5; add(Math.abs(u-.5)*1.1+i*(o.gap??0),-.9+1.8*u,{town:i%6,bend:(u-.5)*-70});} break;
    case 'split': for(let i=0;i<n;i++){const s=i%2?1:-1; add((i>>1)*gap,s*rnd.range(.5,.95),{town:s<0?rnd.int(0,1):rnd.int(4,5),bend:s*20});} break;
    case 'slant': for(let i=0;i<n;i++) add(i*gap,from*rnd.range(.72,.97),{bend:from*-10,town:from<0?rnd.int(2,5):rnd.int(0,3)}); break;
    case 'braid': for(let i=0;i<n;i++){const s=i%2?1:-1,u=i/n; add(i*gap,s*(.75-u*.5),{town:s>0?rnd.int(0,2):rnd.int(3,5),bend:s*36});} break;
    case 'focus': {const tw=sim.liveTown(rnd);for(let i=0;i<n;i++) add(i*gap,(tw-2.5)/3+(i-(n-1)/2)*.22,{town:tw});break;}
    case 'pair':  for(let i=0;i<n;i+=2){const x=rnd.range(.25,.8),id=sim.nextLink();for(const s of[-1,1]) add((i/2)*gap*1.4,s*x,{link:id,town:s<0?rnd.int(0,2):rnd.int(3,5),bend:s*22});} break;
    case 'side':  for(let i=0;i<n;i++){const s=(i%2?1:-1)*from; add(i*gap,s*.96,{town:s<0?rnd.int(1,4):rnd.int(1,4),low:true});} break;
    case 'ferry': for(let i=0;i<n;i++) add(i*gap,rnd.range(-.8,.8),{ferry:true}); break;
    case 'kite':  for(let i=0;i<n;i++) add(i*gap,(i%2?1:-1)*from*1.0,{}); break;
    case 'escort':{const x=(o.x??0)/160; out.push({t:t0,type:o.lead,x,bend:0,town:Math.round((x+1)*2.5)});
      for(let i=0;i<n;i++) add(.5+i*.22,x+(i-(n-1)/2)*.075,{town:Math.max(0,Math.min(5,Math.round((x+1)*2.5)+(i%3)-1)),bend:(i%2?6:-6),pace:o.lead==='warden'?.72:.8}); break;}
  }
  return out;
}
const TEACH=['cinder','burr','skipper','slip','shard','kite','warden','snuffer','lodestone','brood','anvil'];
const FORMS=['rain','stair','arc','split','slant','braid','focus','pair','side'];
// Endless: each block of five waves introduces a pair of enemies, repeats them with a twist, then mixes.
export function endlessWave(n, rnd){
  const pool=TEACH.slice(0,Math.min(TEACH.length,2+Math.floor(n/2))), budget=7+n*.9, groups=[]; let t=0,spent=0;
  const focus=pool[(n*7+rnd.int(0,1))%pool.length];
  while(spent<budget&&t<14){
    const type=rnd()<.45?focus:rnd.pick(pool), heavy={warden:3,lodestone:3,brood:3.5,anvil:3,kite:2.2,snuffer:1.6,shard:1.5,burr:1.8}[type]||1;
    let form=rnd.pick(FORMS), c=Math.max(1,Math.round(Math.min(9,(3+n*.12))/heavy));
    if(type==='kite')form='kite'; if(type==='skipper')form='side'; if(type==='brood')c=Math.min(c,2);
    if(type==='warden'||type==='lodestone'){groups.push([t,'escort',rnd.pick(['cinder','slip','burr']),3+Math.min(3,n/12|0),{lead:type,x:rnd.range(-90,90)}]);spent+=6;}
    else {groups.push([t,form,type,c,{gap:Math.max(.16,.7-n*.012)}]);spent+=c*heavy;}
    t+=rnd.range(1.6,3.4)*Math.max(.55,1-n*.01);
  }
  return {name:'Wave '+n,job:'endless',groups,ferry:n%5===3?1:0};
}
