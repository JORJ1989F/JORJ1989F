import {run} from './bot.mjs'; const N=+process.argv[2]||4;
for(const [k,d] of [['beginner','easy'],['beginner','normal'],['regular','normal'],['expert','normal'],['regular','hard'],['expert','hard'],['expert','brutal']]){ for(let i=0;i<N;i++){const r=run(k,{diff:d,seed:i*77+5});console.log(d.padEnd(6),k.padEnd(8),r.state,r.time+'s','score',r.score,'cont',r.cont,JSON.stringify(r.zt),r.log.join(' '),'ch',r.chain,'m',r.multi,'f',r.ferries,'p',r.pairs);} }
for(const k of ['beginner','regular','expert']){const r=run(k,{mode:'endless',noCont:true});console.log('endless',k,'wave',r.wave,r.time,r.score);}
for(const k of ['beginner','regular','expert']){const r=run(k,{mode:'attack',noCont:true});console.log('attack',k,'wave',r.wave,r.time,r.score,r.state);}
{const r=run('expert',{mode:'rush'});console.log('rush',r);}
