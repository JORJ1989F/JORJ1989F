// Real places, from OpenStreetMap shapes. Produced by Jack Orville Rose Jr
import * as T from '../vendor/three.js';
export const N=1025,CELL=2.5,HALF=1280,FN=513,FC=20,FH=5120;
const pred=(b,o,n)=>{const m=n*n,r=new Uint16Array(m);for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i++){let p=0;if(x&&y)p=r[i-1]+r[i-n]-r[i-n-1];else if(x)p=r[i-1];else if(y)p=r[i-n];r[i]=(p+(b[o+i]|b[o+m+i]<<8))&65535;}return r;};
export async function loadMap(id,base='maps/'){const res=await fetch(base+id+'.bin');if(!res.ok)throw new Error('map '+res.status);const buf=new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());const dv=new DataView(buf.buffer),jl=dv.getUint32(0,true),m=JSON.parse(new TextDecoder().decode(buf.subarray(4,4+jl)));let o=4+jl;const h16=pred(buf,o,N);o+=2*N*N;m.lc=buf.slice(o,o+1024*1024);o+=1024*1024;const f16=pred(buf,o,FN);o+=2*FN*FN;m.fl=buf.slice(o,o+512*512);o+=512*512;const w=pred(buf,o,256);o+=2*65536;const fw=pred(buf,o,512);
  m.H=new Float32Array(N*N);for(let i=0;i<m.H.length;i++)m.H[i]=h16[i]/m.hs;m.F=new Float32Array(FN*FN);for(let i=0;i<m.F.length;i++)m.F[i]=f16[i]/m.fs;m.base=m.hmin;m.WL=new Float32Array(65536);for(let i=0;i<65536;i++)m.WL[i]=w[i]?(w[i]-1)/50:-999;m.FW=new Float32Array(262144);for(let i=0;i<262144;i++)m.FW[i]=fw[i]?(fw[i]-1)/20:-999;
  const bil=(A,n,u,v)=>{u=Math.max(0,Math.min(n-1.0001,u));v=Math.max(0,Math.min(n-1.0001,v));const i=u|0,j=v|0,a=u-i,b=v-j,k=j*n+i;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+n]*(1-a)+A[k+n+1]*a)*b;};
  m.h=(x,z)=>Math.abs(x)<HALF&&Math.abs(z)<HALF?bil(m.H,N,(x+HALF)/CELL,(z+HALF)/CELL):bil(m.F,FN,(x+FH)/FC,(z+FH)/FC);
  m.cover=(x,z)=>{if(Math.abs(x)<HALF&&Math.abs(z)<HALF)return m.lc[((z+HALF)/CELL|0)*1024+((x+HALF)/CELL|0)];const i=(x+FH)/FC|0,j=(z+FH)/FC|0;return i<0||j<0||i>511||j>511?0:m.fl[j*512+i];};
  m.nrm=(x,z,e=1.5,o=new T.Vector3())=>{const a=m.h(x-e,z)-m.h(x+e,z),b=m.h(x,z-e)-m.h(x,z+e);return o.set(a,2*e,b).normalize();};
  m.water=(x,z)=>{if(Math.abs(x)>=HALF||Math.abs(z)>=HALF){const i=(x+FH)/FC|0,j=(z+FH)/FC|0;return i<0||j<0||i>511||j>511?-999:m.FW[j*512+i];}return m.WL[((z+HALF)/10|0)*256+((x+HALF)/10|0)];};
  m.slope=(x,z)=>{const n=m.nrm(x,z,3);return Math.sqrt(1-n.y*n.y)/n.y;};
  // topographic position: above or below the ground around it, for bedding ridges and creek hollows
  m.tpi=(x,z,r=90)=>{let s=0;for(let k=0;k<8;k++)s+=m.h(x+Math.cos(k*.785)*r,z+Math.sin(k*.785)*r);return m.h(x,z)-s/8;};
  return m;}
