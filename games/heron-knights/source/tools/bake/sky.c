// Heron Knights. Produced by Jack Orville Rose Jr. Skies you could fly into: marched 3D clouds, lit by a sun or moon above and by lava below. 120 degrees wide, from -3 to 33 degrees up.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <pthread.h>
#define W 5120
#define H 1536
#define B 128
#define Q 64
typedef struct{float x,y,z;}v3; static v3 V(float x,float y,float z){v3 r={x,y,z};return r;} static v3 add(v3 a,v3 b){return V(a.x+b.x,a.y+b.y,a.z+b.z);} static v3 mul(v3 a,float k){return V(a.x*k,a.y*k,a.z*k);} static v3 mm(v3 a,v3 b){return V(a.x*b.x,a.y*b.y,a.z*b.z);} static float dot(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;} static v3 nrm(v3 a){return mul(a,1/sqrtf(dot(a,a)));} static v3 mix3(v3 a,v3 b,float t){return add(mul(a,1-t),mul(b,t));}
static float cl(float x,float a,float b){return x<a?a:x>b?b:x;} static float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static float base[B][B][B],det[Q][Q][Q],cov[512][512];
static unsigned hs(int x,int y,int z,int s){unsigned n=x*374761393u+y*668265263u+z*1440662683u+s*1274126177u;n=(n^(n>>13))*1274126177u;return n^(n>>16);} static float hf(int x,int y,int z,int s){return (hs(x,y,z,s)&0xffffff)/16777215.f;}
static int md(int a,int m){a%=m;return a<0?a+m:a;}
static float wor(float x,float y,float z,int p,int s){int i=floorf(x),j=floorf(y),k=floorf(z);float d=9;for(int c=-1;c<=1;c++)for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){int I=md(i+a,p),J=md(j+b,p),K=md(k+c,p);float dx=i+a+hf(I,J,K,s)-x,dy=j+b+hf(I,J,K,s+1)-y,dz=k+c+hf(I,J,K,s+2)-z;float q=dx*dx+dy*dy+dz*dz;if(q<d)d=q;}return 1-cl(sqrtf(d),0,1);}
static float val(float x,float y,float z,int p,int s){int i=floorf(x),j=floorf(y),k=floorf(z);float f=x-i,g=y-j,e=z-k;f=f*f*(3-2*f);g=g*g*(3-2*g);e=e*e*(3-2*e);float r=0;for(int c=0;c<8;c++){int a=c&1,b=(c>>1)&1,d=c>>2;r+=hf(md(i+a,p),md(j+b,p),md(k+d,p),s)*(a?f:1-f)*(b?g:1-g)*(d?e:1-e);}return r;}
static float tri(const float*t,int n,float x,float y,float z){x-=floorf(x);y-=floorf(y);z-=floorf(z);x*=n;y*=n;z*=n;int i=x,j=y,k=z;float f=x-i,g=y-j,e=z-k;int m=n-1;i&=m;j&=m;k&=m;int i1=(i+1)&m,j1=(j+1)&m,k1=(k+1)&m;
#define T(a,b,c) t[((c)*n+(b))*n+(a)]
 float a=T(i,j,k)+(T(i1,j,k)-T(i,j,k))*f,b=T(i,j1,k)+(T(i1,j1,k)-T(i,j1,k))*f,c=T(i,j,k1)+(T(i1,j,k1)-T(i,j,k1))*f,d=T(i,j1,k1)+(T(i1,j1,k1)-T(i,j1,k1))*f;a+=(b-a)*g;c+=(d-c)*g;return a+(c-a)*e;}
static struct{float az,el;v3 sunc,zen,hor,glow,amb,under;float cover,lo,hi,dens,hz,seed,scale,moon,towers,cirrus;}S; static v3 sun; static float *out;
static float dens(v3 p,int fine){float h=(p.y-S.lo)/(S.hi-S.lo);if(h<0||h>1)return 0;float u=p.x/52000+S.seed*.37f,v=p.z/52000+S.seed*.71f;u-=floorf(u);v-=floorf(v);float c=cov[(int)(v*511)][(int)(u*511)];float tw=cl(c*1.9f-.55f,0,1)*S.towers;float top=.30f+.70f*cl(tw+S.cover*.25f,0,1);float prof=ss(0,.05f,h)*(1-ss(top*.55f,top,h));float k=cl(c*.75f+S.cover-.42f,0,1);if(prof*k<=.01f)return 0;
 float s=S.scale;float b=tri(&base[0][0][0],B,p.x/(9000*s)+S.seed,p.y/(9000*s)*1.15f,p.z/(9000*s));float d=b-(1-k*prof);if(d<=0)return 0;d/=(k*prof+1e-3f);if(fine){float q=tri(&det[0][0][0],Q,p.x/(1500*s),p.y/(1500*s),p.z/(1500*s)+S.seed),q2=tri(&det[0][0][0],Q,p.x/(420*s)+.3f,p.y/(420*s),p.z/(420*s));float q3=tri(&det[0][0][0],Q,p.x/(150*s),p.y/(150*s)+.6f,p.z/(150*s));float e=q*.56f+q2*.28f+q3*.16f;e=h<.18f?1-e+(e*2-1)*(h*5.5f):e;e=cl((e-.18f)*1.5f,0,1);d-=(1-d*.75f)*(1-e)*.78f;}return d>0?ss(0,.30f,d)*S.dens*(.6f+h*1.2f):0;}
static float hg(float c,float g){return (1-g*g)/(12.566f*powf(1+g*g-2*g*c,1.5f));}
static v3 skyc(v3 d){float y=cl(d.y,0,1);v3 c=mix3(S.hor,S.zen,powf(cl(y*1.75f,0,1),.52f));float s=cl(dot(d,sun),0,1);c=add(c,mul(S.glow,powf(s,5)*.30f+powf(s,40)*.75f+powf(s,420)*1.9f));if(S.cirrus>0&&d.y>.02f){float t=9000/d.y;float x=d.x*t,z=d.z*t;float n=0,a=.5f;float u=x/26000,v=z/9000+x/60000;for(int o=0;o<5;o++){n+=a*fabsf(2*val(u+S.seed*9,v,o*3.1f,1<<20,7)-1);u=u*2.1f+3;v=v*2.02f+1.3f;a*=.5f;}float w=cl(1-n*2.2f,0,1);w*=w*S.cirrus*ss(.03f,.14f,d.y);c=add(c,mul(add(mul(S.sunc,.05f+.10f*powf(s,3)),mul(S.hor,.35f)),w));}return c;}
static void*work(void*arg){int id=(long)arg;for(int y=id;y<H;y+=2)for(int x=0;x<W;x++){float az=((x+.5f)/W-.5f)*120*M_PI/180,el=(33-(y+.5f)/H*36)*M_PI/180;v3 d=V(sinf(az)*cosf(el),sinf(el),-cosf(az)*cosf(el));v3 bg=skyc(d);v3 acc=V(0,0,0);float T=1;if(d.y>.0008f){float t0=(S.lo-30)/d.y,t1=(S.hi-30)/d.y;if(t0<170000){if(t1>190000)t1=190000;float mu=dot(d,sun);float ph=.72f*hg(mu,.62f)+.28f*hg(mu,-.22f);float n=84;float st=(t1-t0)/n;st=st<60?60:st;float t=t0+st*hf(x,y,3,9);float ad=0,aw=0;int miss=0;
  while(t<t1&&T>.012f){v3 p=add(V(0,30,0),mul(d,t));float q=dens(p,0);if(q<=0){t+=st;continue;}float fs=st*.42f;q=dens(p,1);if(q>0){float L=0,ls=90*S.scale+40;v3 lp=p;for(int i=0;i<6;i++){lp=add(lp,mul(sun,ls));L+=dens(lp,i<2)*ls;ls*=1.6f;}float h=cl((p.y-S.lo)/(S.hi-S.lo),0,1);float e=0;float a=1,b=1,c=1;for(int o=0;o<3;o++){e+=b*expf(-L*a)*(.45f*c/12.566f*4+ph*(o==0?1:.4f));a*=.38f;b*=.55f;c*=1.6f;}e*=1-.55f*expf(-q*fs*2.2f)*(1-cl(mu,0,1)*.7f);v3 li=add(mul(S.sunc,e*1.25f),add(mul(S.amb,.35f+.75f*h),mul(S.under,expf(-h*6.f)*(.45f+.9f*hf((int)(p.x/7000),(int)(p.z/7000),1,5)))));float tr=expf(-q*fs);acc=add(acc,mul(li,T*(1-tr)));ad+=t*T*(1-tr);aw+=T*(1-tr);T*=tr;t+=fs;}else t+=st*.6f;}
  if(aw>0){float D=ad/aw;float f=1-expf(-D*S.hz);v3 hz=mix3(bg,S.hor,.35f);acc=add(mul(acc,1-f),mul(hz,f*(1-T)));}}}
  v3 c=add(acc,mul(bg,T));float m=dot(d,sun);if(S.moon<=0){float disc=ss(.99988f,.99997f,m);c=add(c,mul(S.sunc,disc*T*3));}
  float*o=out+(y*W+x)*3;o[0]=c.x;o[1]=c.y;o[2]=c.z;}return 0;}
int main(int n,char**a){for(int z=0;z<B;z++)for(int y=0;y<B;y++)for(int x=0;x<B;x++){float u=x/(float)B,v=y/(float)B,w=z/(float)B;float p=0,k=.55f;int f=4;for(int o=0;o<4;o++){p+=k*val(u*f,v*f,w*f,f,11+o);f*=2;k*=.5f;}float wo=.6f*wor(u*4,v*4,w*4,4,21)+.27f*wor(u*8,v*8,w*8,8,31)+.13f*wor(u*16,v*16,w*16,16,41);float r=(p-(1-wo)*.55f)/(1-(1-wo)*.55f)*1.12f;base[z][y][x]=cl(r*.55f+wo*.62f,0,1);}
 for(int z=0;z<Q;z++)for(int y=0;y<Q;y++)for(int x=0;x<Q;x++){float u=x/(float)Q,v=y/(float)Q,w=z/(float)Q;det[z][y][x]=.58f*wor(u*4,v*4,w*4,4,51)+.28f*wor(u*8,v*8,w*8,8,61)+.14f*wor(u*16,v*16,w*16,16,71);}
 for(int y=0;y<512;y++)for(int x=0;x<512;x++){float u=x/512.f,v=y/512.f,s=0,k=.55f;int f=6;for(int o=0;o<4;o++){s+=k*val(u*f,v*f,.5f,f,81+o);f*=2;k*=.5f;}cov[y][x]=cl((s-.28f)*2.0f,0,1);}
 float*f=(float*)&S;for(int i=0;i<(int)(sizeof(S)/4);i++)f[i]=atof(a[i+1]);float az=S.az*M_PI/180,el=S.el*M_PI/180;sun=nrm(V(sinf(az)*cosf(el),sinf(el),-cosf(az)*cosf(el)));out=malloc(sizeof(float)*W*H*3);pthread_t t[2];for(long i=0;i<2;i++)pthread_create(t+i,0,work,(void*)i);for(int i=0;i<2;i++)pthread_join(t[i],0);
 unsigned char*O=malloc(W*H*3);for(int i=0;i<W*H*3;i++){float c=powf(cl(out[i]/6,0,1),1/2.2f)*255+hf(i,1,1,3)-.5f;O[i]=cl(c,0,255);}fwrite(O,1,W*H*3,stdout);return 0;}
