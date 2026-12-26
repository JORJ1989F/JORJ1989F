// Lightning Rod skies: real cloud volumes marched on the CPU. Produced by Jack Orville Rose Jr
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 128
typedef struct{float x,y,z;}V; static float PE[N][N][N],WO[N][N][N];
static inline V v(float a,float b,float c){V r={a,b,c};return r;} static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V norm(V a){return mul(a,1/sqrtf(dot(a,a)));} static inline V mv(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);} static inline V mix(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;} static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static unsigned hs(unsigned x){x^=x>>16;x*=0x7feb352d;x^=x>>15;x*=0x846ca68b;return x^x>>16;} static float h3(int x,int y,int z,int s){return (hs(x*73856093u^y*19349663u^z*83492791u^s*2654435761u)&0xffffff)/16777216.f;}
static float worley(float x,float y,float z,int P,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);float m=9;for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int a=X+i,b=Y+j,c=Z+k,A=((a%P)+P)%P,B=((b%P)+P)%P,C=((c%P)+P)%P;float dx=a+h3(A,B,C,s)-x,dy=b+h3(A,B,C,s+1)-y,dz=c+h3(A,B,C,s+2)-z,d=dx*dx+dy*dy+dz*dz;if(d<m)m=d;}return 1-fminf(1,sqrtf(m));}
static float vn(float x,float y,float z,int P,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);float f=x-X,g=y-Y,h=z-Z;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);float r=0;for(int k=0;k<2;k++)for(int j=0;j<2;j++)for(int i=0;i<2;i++)r+=h3((X+i)%P,(Y+j)%P,(Z+k)%P,s)*(i?f:1-f)*(j?g:1-g)*(k?h:1-h);return r;}
static inline float S(float (*T)[N][N],float x,float y,float z){x*=N;y*=N;z*=N;float fx=floorf(x),fy=floorf(y),fz=floorf(z);int X=(int)fx&127,Y=(int)fy&127,Z=(int)fz&127,X1=(X+1)&127,Y1=(Y+1)&127,Z1=(Z+1)&127;x-=fx;y-=fy;z-=fz;float a=T[Z][Y][X]*(1-x)+T[Z][Y][X1]*x,b=T[Z][Y1][X]*(1-x)+T[Z][Y1][X1]*x,c=T[Z1][Y][X]*(1-x)+T[Z1][Y][X1]*x,d=T[Z1][Y1][X]*(1-x)+T[Z1][Y1][X1]*x;a=a*(1-y)+b*y;c=c*(1-y)+d*y;return a*(1-z)+c*z;}
typedef struct{const char*n;V sun,sc,at,ab,zen,hor,alb;float cov,y0,y1,ext,haze,stars;int kind;V mt;float glow;}Z;
Z ZS[]={
{"lake",{.55,.62,.75},{6.2,5.8,5.2},{.40,.60,.95},{.44,.48,.55},{.07,.20,.62},{.75,.95,1.15},{1,1,1},.47,1.5,4.6,7.,.030,0,0,{.26,.34,.48},0},
{"rows",{-.80,.20,.75},{11.,5.4,1.9},{.30,.36,.62},{.50,.28,.20},{.10,.20,.48},{1.45,.86,.46},{1,.97,.94},.50,1.6,3.8,7.,.040,0,0,{.40,.27,.26},.6},
{"dust",{-.62,.42,-.40},{8.5,6.0,3.6},{.42,.36,.30},{.30,.19,.11},{.20,.30,.46},{1.10,.86,.58},{.86,.55,.30},.62,0,4.2,6.,.040,0,1,{.50,.34,.20},0},
{"night",{-.42,.42,.80},{1.35,1.65,2.3},{.050,.075,.15},{.035,.045,.085},{.010,.020,.058},{.055,.085,.16},{1,1,1},.52,1.4,4.8,8.,.026,1,0,{.014,.021,.042},0},
{"heart",{.16,.055,1.0},{1.9,.80,.30},{.10,.20,.23},{.034,.066,.078},{.03,.07,.10},{.52,.27,.13},{.86,.95,.95},.53,1.25,5.6,8.,.012,0,2,{.055,.065,.075},.8},
{"calm",{.62,.17,.85},{7.0,4.0,2.5},{.62,.62,.95},{.75,.55,.52},{.13,.24,.55},{1.35,.90,.72},{1,.98,.97},.36,2.4,3.5,4.,.030,.15,0,{.38,.34,.46},.5}};
static Z*z; static V sun;
static float dens(V p,int hi){
  if(z->kind==1){ // a wall of dust standing on the salt
    float w=S(WO,p.x*.10,p.y*.12+.2,p.z*.10),q=S(PE,p.x*.05+.3,.4,p.z*.05); float w3=S(WO,p.x*.055+.7,p.y*.07,p.z*.055); float top=1.2+2.4*q+1.5*w3+.7*w-.028*fabsf(p.x-3)*fabsf(p.x-3)*.35; float fr=p.z-(8.0+3.*sinf(p.x*.22)*.5-2.6*w-4.2*w3-p.y*.35+3.2*q); float d=ss(-.2,.9,fr)*ss(.15,-.5,p.y-top); if(hi&&d>0){float e=S(WO,p.x*.42,p.y*.42,p.z*.42);float e2=S(WO,p.x*1.3,p.y*1.3,p.z*1.3);d-=(1-e)*.75*(1-d*.75)+(1-e2)*.34*(1-d*.6);} return cl(d,0,1)*.9; }
  float h=(p.y-z->y0)/(z->y1-z->y0); if(h<=0||h>=1) return 0; float cov=z->cov;
  if(z->kind==2){ float dx=p.x-.6,dz=p.z-11,r=sqrtf(dx*dx+dz*dz),a=5.5/(r*.42+1.0)+p.y*.10; float c=cosf(a),s=sinf(a); float qx=dx*c-dz*s,qz=dx*s+dz*c; p.x=qx*(.75+.05*r);p.z=qz*(.75+.05*r); cov+= .24*ss(9,2.5,r)-.30*ss(2.2,.7,r)-.16*ss(11,17,r); h=cl(h+.20*ss(8,2,r),0.01,.99); }
  float b=S(PE,p.x*.052,p.y*.052,p.z*.052)*.62+S(WO,p.x*.085+.3,p.y*.085,p.z*.085)*.50; float prof=ss(0,.12,h)*ss(1,.30+.5*S(PE,p.x*.03,.7,p.z*.03),h); float d=(b*.92-(1-cov))*2.6*prof; if(d<=0) return 0;
  if(hi){ float e=S(WO,p.x*.36,p.y*.36,p.z*.36),e2=S(WO,p.x*1.15,p.y*1.15,p.z*1.15); d-=((1-e)*.42+(1-e2)*.22)*(1-cl(d,0,1)*.75); } return cl(d,0,1); }
static float hg(float c,float g){return (1-g*g)/powf(1+g*g-2*g*c,1.5f)*.0796f;}
static V sky(V d){float t=powf(cl(1-d.y,0,1),z->kind==2?5.f:4.2f);V c=mix(z->zen,z->hor,cl(t,0,1));float m=cl(dot(d,sun),-1,1);c=add(c,mul(z->sc,.020f*powf(cl(m,0,1),6)+.10f*powf(cl(m,0,1),60)*(1+z->glow)));if(z->stars<.5||1)c=add(c,mul(z->sc,(m>.99955f?18.f:0)+1.2f*powf(cl(m,0,1),1800)));return c;}
static float ridge(float x,int o,float f){float r=0,a=.5;for(int i=0;i<6;i++){r+=a*(1-fabsf(2*S(PE,x*f+o*.31f,.13f*o,.5f+.1f*i)-1));f*=2.1f;a*=.48f;}return r;}
static V shade(V d,unsigned sd,int hi){
  V bg=sky(d); if(z->stars>0&&d.y>0){float u=atan2f(d.x,d.z)*230,w=asinf(d.y)*230;int X=floorf(u),Y=floorf(w);float h=h3(X,Y,1,9);if(h>.982){float a=u-X-.5f-.3f*(h3(X,Y,2,9)-.5f),b=w-Y-.5f-.3f*(h3(X,Y,3,9)-.5f);float s=expf(-(a*a+b*b)*26)*powf(h3(X,Y,4,9),5)*2.4f*z->stars*ss(.03,.2,d.y);bg=add(bg,v(s*.9f,s,s*1.15f));}}
  float an=atan2f(d.x,d.z),el=d.y/sqrtf(d.x*d.x+d.z*d.z); V hz=add(z->hor,mul(z->sc,.05f*powf(cl(dot(d,sun),0,1),6)));
  for(int L=0;L<3;L++){float r=(.014f+.045f*powf(ridge(an+L*3.1f,L+1,.22f+.13f*L),1.7f))*(1.25f-.36f*L);if(el<r&&el>-.02f){float e=.0012f,sl=(ridge(an+L*3.1f+e,L+1,.22f+.13f*L)-ridge(an+L*3.1f-e,L+1,.22f+.13f*L));float lit=cl(.55f+sl*6*(sun.x>0?-1:1),.25f,1.2f)*(.75f+.5f*S(PE,an*9,el*30,.2f*L));V m=mul(z->mt,lit*(1.0f-.15f*L));bg=mix(m,hz,cl(.62f-.20f*L+.25f*(1-el/r),0,1));}}
  if(d.y<=.004f&&z->kind!=1) return bg; float y0=z->y0,y1=z->y1; float t0=z->kind==1?4.5f:y0/fmaxf(d.y,.004f),t1=z->kind==1?18.f:y1/fmaxf(d.y,.004f); if(t0>70) return bg; if(t1>90)t1=90; int n=hi?104:40; float dt=(t1-t0)/n,t=t0+dt*((hs(sd)&1023)/1024.f),T=1; V C=v(0,0,0); float m=dot(d,sun),ph=.62f*hg(m,.62f)+.38f*hg(m,-.20f)+.035f;
  for(int i=0;i<n&&T>.012f;i++,t+=dt){V p=mul(d,t);p.z+=0;float q=dens(p,hi);if(q<=.002f)continue;float ls=0,st=.12f;V l=p;for(int k=0;k<5;k++){l=add(l,mul(sun,st));ls+=dens(l,k<2&&hi)*st;st*=1.75f;}float e=z->ext;float bt=expf(-ls*e*.62f)+.30f*expf(-ls*e*.14f)+.10f*expf(-ls*e*.035f);float pw=1-expf(-q*e*.9f)*.55f;V L1=mul(z->sc,bt*ph*pw*4.4f);float h=cl((p.y-y0)/(y1-y0),0,1);V am=mix(z->ab,z->at,h);if(z->kind==2){float r=hypotf(p.x-.6f,p.z-11);am=add(am,mul(v(.7f,1.1f,1.0f),.35f*expf(-r*r*.10f)));am=add(am,mul(z->hor,.35f*(1-h)*ss(3,12,p.z)));}am=mul(am,z->kind==2?1.15f-.85f*q:z->kind==1?1.1f-.75f*q:1.05f-.45f*q);V Li=mv(add(L1,mul(am,.80f+.35f*h)),z->alb);float a=expf(-q*e*dt*.55f);float fg=1-expf(-t*z->haze);V o=mix(Li,hz,cl(fg,0,1)*.95f);C=add(C,mul(o,T*(1-a)));T*=a;}
  return add(C,mul(bg,T));}
int main(int c,char**a){int id=atoi(a[1]),W=atoi(a[2]),H=atoi(a[3]),eq=atoi(a[4]);z=&ZS[id];sun=norm(z->sun);
#pragma omp parallel for
  for(int k=0;k<N;k++)for(int j=0;j<N;j++)for(int i=0;i<N;i++){float x=i/(float)N,y=j/(float)N,w=k/(float)N;WO[k][j][i]=cl(.62f*worley(x*5,y*5,w*5,5,3)+.27f*worley(x*10,y*10,w*10,10,7)+.13f*worley(x*20,y*20,w*20,20,11),0,1)*1.35f;float r=0,am=.5f;int P=4;for(int o=0;o<5;o++){r+=am*vn(x*P,y*P,w*P,P,20+o);P*=2;am*=.5f;}PE[k][j][i]=cl((r-.22f)*1.75f,0,1);}
  float*B=malloc(W*H*12);
#pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){V d;if(eq){float u=(x+.5f)/W*6.28318f-3.14159f,w=(.5f-(y+.5f)/H)*3.14159f;if(w<0)w=-w;d=v(sinf(u)*cosf(w),sinf(w),cosf(u)*cosf(w));}else{float u=((x+.5f)/W*2-1)*1.10f,w=(1-(y+.5f)/H)*(2.20f*H/W)-.012f;d=norm(v(u,w,1));}V q=shade(d,y*W+x,!eq);B[(y*W+x)*3]=q.x;B[(y*W+x)*3+1]=q.y;B[(y*W+x)*3+2]=q.z;}
  FILE*f=fopen(a[5],"wb");fwrite(B,12,W*H,f);fclose(f);}
