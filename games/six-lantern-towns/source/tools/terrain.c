// Bakes one fjord heightmap with droplet erosion, ambient occlusion and sun shadow. usage: terrain zone out.raw
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 1024
static float h[N][N],hard[N][N],flow[N][N],ice[N][N]; static unsigned S=1;
static float rf(){S^=S<<13;S^=S>>17;S^=S<<5;return (S&0xffffff)/16777216.f;}
static float hsh(int x,int y,int s){unsigned n=x*374761393u+y*668265263u+s*2147483647u*3u+s*144665u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777216.f;}
static float vn(float x,float y,int s){int xi=floorf(x),yi=floorf(y);float u=x-xi,v=y-yi;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);
 float a=hsh(xi,yi,s),b=hsh(xi+1,yi,s),c=hsh(xi,yi+1,s),d=hsh(xi+1,yi+1,s);return (a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v)*2-1;}
static float fbm(float x,float y,int o,int s){float a=.5,r=0;for(int i=0;i<o;i++){r+=a*vn(x,y,s+i);float t=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f;x=t;a*=.5;}return r;}
static float ridge(float x,float y,int o,int s){float a=.5,r=0,p=1;for(int i=0;i<o;i++){float n=1-fabsf(vn(x,y,s+i));n*=n;r+=a*n*p;p=n;float t=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f;x=t;a*=.5;}return r;}
static float ss(float a,float b,float x){x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);}
static float mn(float a,float b){return a<b?a:b;} static float mx(float a,float b){return a>b?a:b;}
// world: x -1800..1800, z 0..-3600
int main(int c,char**v){int Z=atoi(v[1]);S=1234+Z*77;
 for(int j=0;j<N;j++)for(int i=0;i<N;i++){ float x=(i/(N-1.f)-.5f)*3600, z=-j/(N-1.f)*3600; float wx=x+fbm(x/420,z/420,4,11+Z)*170, wz=z+fbm(x/420+9,z/420,4,31+Z)*170;
  float R=ridge(wx/900,wz/900,7,5+Z*20),F=fbm(x/160,z/160,6,77+Z),H=0,d;
  if(Z==0){ float cx=130*sinf(z/620.f+.4)+(z*-.05f), w=300-190*ss(-150,-1500,z)+260*ss(-2300,-3500,z); d=fabsf(wx*.35f+x*.65f-cx)-w; float side=x<cx?1:.86; H=ss(0,620,d)*(140+R*760)*side+ss(0,60,d)*26+F*46*ss(0,200,d); if(d<0)H=-30*ss(0,60,-d); }
  if(Z==1){ float d1=fabsf(wx*.3f+x*.7f+390+z*.10f)-(215-60*ss(-300,-1900,z)),d2=fabsf(wx*.3f+x*.7f-390-z*.10f)-(215-60*ss(-300,-1900,z)); d=mn(d1,d2); float head=ss(-230,-700,z); float mid=ss(430,150,fabsf(x)); if(mid>0&&z>-230)d=mn(d,-20-(230+z)*.0f); H=ss(0,480,d)*(70+R*520)*(1-.45f*mid)+ss(0,40,d)*14+F*30*ss(0,150,d); H*=1-.0f*head; if(d<0)H=-30*ss(0,60,-d); }
  if(Z==2){ float cx=60*sinf(z/500.f), w=330-60*ss(-100,-500,z)-130*ss(-700,-2200,z); d=fabsf(wx*.3f+x*.7f-cx)-w; H=ss(-40,560,d)*(230+R*980)+F*50*ss(0,200,d); if(d<0&&H<1)H=-30*ss(0,60,-d);
    float front=-560+40*fbm(x/90,3,3,8)+30*sinf(x/130); if(z<front){ float g=62+(front-z)*.17f+18*fbm(x/140,z/220,4,55); float cre=ridge(x/46+fbm(x/200,z/200,3,3)*2,z/20,3,91); g-=cre*22*ss(2600,0,-z+0)*1.0f; g*=ss(front,front-14,z); if(g>H){H=g;ice[j][i]=1;} } }
  if(Z==3){ d=-400; H=-30; static float I[22][4]; static int in=0; if(!in){in=1;for(int k=0;k<22;k++){float a=k/22.f*6.283f+rf()*.25f,rr=1+rf()*.25f;I[k][0]=cosf(a)*1150*rr+(rf()-.5f)*160;I[k][1]=-1500+sinf(a)*1050*rr;I[k][2]=120+rf()*170;I[k][3]=90+rf()*230;}I[0][3]=300;}
    for(int k=0;k<22;k++){float dx=wx-I[k][0],dz=wz-I[k][1],q=1-sqrtf(dx*dx+dz*dz)/I[k][2];if(I[k][1]>-420&&fabsf(I[k][0])<420)continue;if(q>-.3f){float hh=ss(-.05f,1,q)*I[k][3]*(.5f+1.1f*R)+F*26*ss(0,.4f,q)-(q<0?-q*90:0);H=mx(H,hh);}}
    float far=ss(-3000,-3500,z)*(60+R*300)*ss(260,900,fabsf(x));H=mx(H,far-6); }
  if(Z==4){ float w=310+80*ss(-600,-2000,z); d=fabsf(wx*.45f+x*.55f-90*sinf(z/800))-w; float P=ridge(wx/520,wz/520,7,203); H=-60+ss(-60,500,d)*(P*P*980+60)+P*90*ss(-300,100,d)+F*40; }
  if(j<26)H=mn(H,(Z==4)?-40:H); // keep the play line open
  if(fabsf(x)<330&&z>-140)H=mn(H,-25); h[j][i]=H; hard[j][i]=.35f+.65f*fbm(x/70+H/38,z/300,3,400); }
 // droplet erosion
 int drops=Z==3?250000:900000; for(int n=0;n<drops;n++){ float px=rf()*(N-3)+1,py=rf()*(N-3)+1,dx=0,dy=0,vel=1,wat=1,sed=0; if(ice[(int)py][(int)px])continue; if(h[(int)py][(int)px]<2)continue;
  for(int k=0;k<70;k++){int x=px,y=py;float u=px-x,w=py-y;float a=h[y][x],b=h[y][x+1],e=h[y+1][x],f=h[y+1][x+1];float gx=(b-a)*(1-w)+(f-e)*w,gy=(e-a)*(1-u)+(f-b)*u,h0=a*(1-u)*(1-w)+b*u*(1-w)+e*(1-u)*w+f*u*w;
   dx=dx*.08f-gx*.92f;dy=dy*.08f-gy*.92f;float l=sqrtf(dx*dx+dy*dy);if(l<1e-4)break;dx/=l;dy/=l;px+=dx;py+=dy;if(px<1||py<1||px>N-3||py>N-3)break;
   int X=px,Y=py;float U=px-X,W=py-Y;float h1=h[Y][X]*(1-U)*(1-W)+h[Y][X+1]*U*(1-W)+h[Y+1][X]*(1-U)*W+h[Y+1][X+1]*U*W,dh=h1-h0; flow[y][x]+=wat; if(h1<0)break;
   float cap=mx(-dh/3.5f,.012f)*vel*wat*5.f; float amt; if(sed>cap||dh>0){amt=dh>0?mn(dh,sed):(sed-cap)*.3f;sed-=amt;}else{amt=-mn((cap-sed)*.32f,-dh)*mx(.15f,1-hard[y][x]*.75f);sed-=amt;}
   h[y][x]+=amt*(1-u)*(1-w);h[y][x+1]+=amt*u*(1-w);h[y+1][x]+=amt*(1-u)*w;h[y+1][x+1]+=amt*u*w; vel=sqrtf(mx(0,vel*vel-dh*1.1f));vel=mn(vel,7);wat*=.985f; } }
 // thermal relax
 for(int it=0;it<6;it++)for(int y=1;y<N-1;y++)for(int x=1;x<N-1;x++){if(ice[y][x])continue;float m=(h[y][x-1]+h[y][x+1]+h[y-1][x]+h[y+1][x])*.25f,D=h[y][x]-m;if(fabsf(D)>4.5f)h[y][x]-=(D-(D>0?4.5f:-4.5f))*.5f;}
 // sun direction toward the light, per zone (x right, y up, z toward the camera)
 float L[5][3]={{-.62,.50,.42},{.55,.52,-.30},{.86,.30,.22},{-.42,.12,-.80},{.66,.20,-.50}}; float *q=L[Z],l=sqrtf(q[0]*q[0]+q[1]*q[1]+q[2]*q[2]);float lx=q[0]/l,ly=q[1]/l,lz=q[2]/l,cs=3600.f/(N-1);
 FILE*f=fopen(v[2],"wb");float mxh=0; for(int y=0;y<N;y++)for(int x=0;x<N;x++){ float H=mx(h[y][x],Z==4?-60:0);mxh=mx(mxh,H);
  float occ=0;for(int a=0;a<12;a++){float ax=cosf(a*.5236f),ay=sinf(a*.5236f),m=0;for(int s=1;s<34;s+=1+s/5){int X=x+ax*s,Y=y+ay*s;if(X<0||Y<0||X>=N||Y>=N)break;float t=(mx(h[Y][X],0)-H)/(s*cs);if(t>m)m=t;}occ+=m/sqrtf(1+m*m);}occ=1-occ/12; occ=occ*occ;
  float hl=sqrtf(lx*lx+lz*lz),sh=1;{float sx=lx/hl,sy=-lz/hl,t=ly/hl;for(float s=1.5f;s<420;s+=1+s*.02f){int X=x+sx*s,Y=y+sy*s;if(X<0||Y<0||X>=N||Y>=N)break;float cl=H+4+s*cs*t-h[Y][X];sh=mn(sh,ss(-1.5f,1.5f,cl/(4+s*.22f)));if(sh<=0)break;}}
  unsigned short e=(unsigned short)((H+100)*40);unsigned char o[6]={e>>8,e&255,occ*255,sh*255,(unsigned char)(mn(1,logf(1+flow[y][x])/5.5f)*255),(unsigned char)(ice[y][x]*255)};fwrite(o,1,6,f);}
 fclose(f);printf("zone %d max %.0f\n",Z,mxh);return 0;}
