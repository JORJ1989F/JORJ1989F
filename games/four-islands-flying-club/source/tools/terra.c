// Four Islands Flying Club. Produced by Jack Orville Rose Jr. Shapes and weathers the land.
#include <math.h>
#include <stdlib.h>
#include <string.h>
#define N 2048
static float h1(int x,int y,int s){unsigned n=x*374761393u+y*668265263u+s*2147483647u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777215.0f*2-1;}
static float vn(float x,float y,int s){int i=floorf(x),j=floorf(y);float f=x-i,g=y-j;f=f*f*f*(f*(f*6-15)+10);g=g*g*g*(g*(g*6-15)+10);float a=h1(i,j,s),b=h1(i+1,j,s),c=h1(i,j+1,s),d=h1(i+1,j+1,s);return a+(b-a)*f+(c-a)*g+(a-b-c+d)*f*g;}
static float fbm(float x,float y,int o,int s){float a=.5,r=0;for(int i=0;i<o;i++){r+=a*vn(x,y,s+i);float t=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f+3.1f;x=t+1.7f;a*=.5f;}return r;}
static float ridge(float x,float y,int o,int s){float a=.5,r=0,w=1;for(int i=0;i<o;i++){float n=1-fabsf(vn(x,y,s+i));n*=n;r+=a*n*w;w=n*1.6f;if(w>1)w=1;float t=x*1.62f-y*1.18f;y=x*1.18f+y*1.62f+3.1f;x=t+1.7f;a*=.5f;}return r;}
static float ss(float a,float b,float x){float t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
static float seg(float x,float y,float ax,float ay,float bx,float by,float*tt){float dx=bx-ax,dy=by-ay,t=((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy);t=t<0?0:t>1?1:t;*tt=t;return hypotf(x-ax-dx*t,y-ay-dy*t);}
// everything in km in, metres out
static float land(int id,float X,float Y){
  float wx=fbm(X*.16f,Y*.16f,4,900+id),wy=fbm(X*.16f+9,Y*.16f,4,950+id),x=X+wx*1.8f,y=Y+wy*1.8f,r=hypotf(x,y),t; float d,h;
  float n=fbm(X*.33f,Y*.33f,6,100+id),rg=ridge(X*.21f+wx*.4f,Y*.21f+wy*.4f,7,200+id);
  if(id==0){ float a=atan2f(y,x); float gap=ss(1.05f,.45f,fabsf(a-.80f)); d=3.9f-fabsf(r-9.2f)*(r>9.2f?1.25f:1.0f)-gap*6; float isl=.62f-hypotf(X-2.6f,Y-1.6f); 
    float up=ss(0,2.6f,d); h=d*26+up*(120+210*n+260*ss(4.5f,0,hypotf(X+8.3f,Y+5.9f))+90*ss(5,0,hypotf(X-6,Y+7)));
    float cliff=ss(-5.5f,-9.f,Y)*ss(-.12f,.10f,d); if(d>-.12f) h=h*(1-cliff)+cliff*(h*.55f+104+16*n); if(h<0)h=fminf(h,d*26);
    if(isl>-.5f){float q=isl*46;if(q>h)h=q;} return h; }
  if(id==1){ float ex=x/13.2f,ey=(y+.3f)/6.3f; d=(1-sqrtf(ex*ex+ey*ey))*6; float lag=2.5f-hypotf((X-2.2f+wx)*.85f,Y+.1f+wy*.8f); h=ss(0,.9f,d)*(5+6*fabsf(n))+d*3; if(d<0)h=d*22; h+=ss(.1f,.6f,d)*ss(1.6f,.4f,d)*ss(-1,-4,Y)*(9+16*fabsf(fbm(X*2,Y*2,4,77))); h+=165*ss(2.6f,0,hypotf(X+9.6f,Y+4.0f))*ss(0,.8f,d); if(lag>-.35f){float q=-lag*9;if(q<h)h=h+(q-h)*ss(-.35f,.1f,lag);} 
    float in=1.0f-hypotf(X-3.9f,Y-2.3f);(void)in; return h; }
  if(id==2){ d=seg(x,y,-20,-8,20,10,&t); float w=8.6f+2.2f*sinf(t*9)+1.2f*n; float e=w-d; float px=(x+20)*.912f+(y+8)*.410f,pn=-(x+20)*.410f+(y+8)*.912f; (void)px; h=e*34; float inl=ss(0,2.2f,e); float mt=ss(5.0f,.4f,d)*ss(0,.10f,t)*ss(1,.9f,t); float pass=ss(2.6f,.5f,hypotf((X-.4f)*1.0f,(Y-.5f)*.35f)); float peak=(700+2150*rg)*mt*(1-.62f*pass); h=e<0?e*42:inl*(46+70*fmaxf(0,n))+peak+e*4; 
    if(pn<-1.0f){ float ms=ss(.02f,.09f,fbm(X*.42f+4,Y*.42f,3,333))*ss(1.5f,3.f,e)*ss(-1.5f,-3.2f,pn); h+=ms*(210+40*n)*(1-mt); }
    // the canyon
    float q,dc=1e9; float cx[5]={1.6f,3.6f,5.6f,7.4f,8.9f},cy[5]={3.0f,4.6f,6.6f,8.6f,11.2f}; float lev=0; for(int i=0;i<4;i++){float dd=seg(X+wx*.35f,Y+wy*.35f,cx[i],cy[i],cx[i+1],cy[i+1],&q);if(dd<dc){dc=dd;lev=(i+q)/4;}} float fl=260*(1-lev)*(1-lev)+34; float plate=ss(3.4f,.5f,dc)*(330*(1-lev)+150); h=fmaxf(h,plate*inl); float cut=ss(.52f,.20f,dc); if(h>fl) h=h+(fl-h)*cut; 
    float lk=ss(1.9f,.9f,hypotf((X+2.9f)*.9f,(Y-4.6f)*1.1f)); if(lk>0&&h>150) h=h+(150-h)*lk; return h; }
  if(id==3){ float a=atan2f(y,x); d=12.4f+1.9f*sinf(a*3+1)+2.4f*n*1.4f-r; float f1=seg(X+wx*.5f,Y+wy*.5f,-15,3.2f,-5.8f,.6f,&t),t2,f2=seg(X+wx*.5f,Y+wy*.5f,16,-3.2f,8.6f,-3.4f,&t2); h=d<0?d*46:d*16+ss(0,3.8f,d)*(120+1180*rg*ss(1.0f,6.f,d)+260*n); float vo=hypotf(X-3.0f,Y-1.0f); h+=ss(5.2f,0,vo)*820*ss(0,2,d); h-=ss(.85f,.15f,vo)*430; float fj=ss(1.15f+.5f*(1-t),.35f,f1),fk=ss(1.2f,.4f,f2); fj*=ss(1,.8f,t);fk*=ss(1,.8f,t2); if(h>-60){h=h+(-60-h)*fj;h=h+(-60-h)*fk;} return h; }
  { float a=atan2f(y,x); float R=7.1f+.5f*sinf(a*4+.5f),w=2.6f; float dr=fabsf(r-R)/w; float rim=ss(1.35f,.12f,dr); float gap=ss(.42f,.14f,fabsf(a-2.45f)); float ter=floorf(rim*7+n*.6f)/7+ss(0,1,fmodf(rim*7+n*.6f+7,1))/7; h=-70+rim*(980+430*rg+120*n)*(.72f+.28f*(ter/(rim+.05f)))*(1-.93f*gap); float out=ss(13,8.5f,r); if(r>R) h=fmaxf(h,-70+out*240*(.7f+n)); float sp=hypotf(X,Y); h=fmaxf(h,-60+940*powf(ss(1.15f,.0f,sp),1.35f)*(.86f+.2f*rg)+60*ss(2.2f,.6f,sp)); float bar=seg(X,Y,1.4f,2.9f,3.8f,4.4f,&t);h=fmaxf(h,-45+52*ss(1.0f,.35f,bar)); float il=hypotf(X-11.5f,Y-9.0f);h=fmaxf(h,-60+90*ss(1.3f,.1f,il)); return h; }
}
void make(int id,float*H,int drops,float str){
  float s=61.44f/N; for(int j=0;j<N;j++)for(int i=0;i<N;i++)H[j*N+i]=land(id,(i+.5f)*s-30.72f,(j+.5f)*s-30.72f);
  // rain: water runs downhill, carries soil, drops it where it slows
  unsigned sd=id*7919+1; 
  #define RND ((sd=sd*1664525u+1013904223u),(sd>>8)/16777216.0f)
  for(int k=0;k<drops;k++){ float x=RND*(N-3)+1,y=RND*(N-3)+1,dx=0,dy=0,v=1,w=1,c=0; if(H[(int)y*N+(int)x]<=1)continue;
    for(int q=0;q<70;q++){ int i=x,j=y;float u=x-i,z=y-j;float*p=H+j*N+i;float a=p[0],b=p[1],e=p[N],f=p[N+1];float gx=(b-a)*(1-z)+(f-e)*z,gy=(e-a)*(1-u)+(f-b)*u,h0=a*(1-u)*(1-z)+b*u*(1-z)+e*(1-u)*z+f*u*z; dx=dx*.08f-gx*.92f;dy=dy*.08f-gy*.92f;float l=hypotf(dx,dy);if(l<1e-4f)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<1||y<1||x>=N-2||y>=N-2)break;int i2=x,j2=y;float u2=x-i2,z2=y-j2;float*r=H+j2*N+i2;float h2=r[0]*(1-u2)*(1-z2)+r[1]*u2*(1-z2)+r[N]*(1-u2)*z2+r[N+1]*u2*z2,dh=h2-h0; if(h2<-2)break;
      float cap=fmaxf(-dh/30.f,.012f)*v*w*7*str; if(c>cap||dh>0){float dep=dh>0?fminf(dh,c):(c-cap)*.3f;c-=dep;p[0]+=dep*(1-u)*(1-z);p[1]+=dep*u*(1-z);p[N]+=dep*(1-u)*z;p[N+1]+=dep*u*z;} else{float er=fminf((cap-c)*.32f,-dh);c+=er;for(int b1=-1;b1<=2;b1++)for(int a1=-1;a1<=2;a1++){int ii=i+a1,jj=j+b1;if(ii<0||jj<0||ii>=N||jj>=N)continue;float d=2.2f-hypotf(a1-u,b1-z);if(d>0)H[jj*N+ii]-=er*d*.075f;}}
      v=sqrtf(fmaxf(.05f,v*v-dh*.09f));if(v>4)v=4;w*=.985f; } }
}
void talus(float*H,int it,float mx){ for(int k=0;k<it;k++)for(int j=1;j<N-1;j++)for(int i=1;i<N-1;i++){float*p=H+j*N+i;if(*p<2)continue;int o[4]={1,-1,N,-N};for(int q=0;q<4;q++){float d=p[0]-p[o[q]];if(d>mx){float m=(d-mx)*.22f;p[0]-=m;p[o[q]]+=m;}}} }
