// Crumpet Squadron. Produced by Jack Orville Rose Jr. Marches light through real volumes of vapour and stores how each puff is lit.
// gcc -O3 -ffast-math -march=native -fopenmp -o /tmp/puffs puffs.c -lm && /tmp/puffs clouds|smoke out.rgba
// red: light from above, green: light from the right, blue: soft light all round, alpha: cover
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
static unsigned H(int x,int y,int z,int s){unsigned h=x*374761393u+y*668265263u+z*2147483647u+s*1274126177u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static float R(int x,int y,int z,int s){return (H(x,y,z,s)&0xffffff)/16777215.f;}
static float vn(float x,float y,float z,int s){int i=floorf(x),j=floorf(y),k=floorf(z);float a=x-i,b=y-j,c=z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);float v=0;for(int q=0;q<8;q++){int u=q&1,w=(q>>1)&1,t=q>>2;v+=(u?a:1-a)*(w?b:1-b)*(t?c:1-c)*R(i+u,j+w,k+t,s);}return v;}
static float wor(float x,float y,float z,int s){int i=floorf(x),j=floorf(y),k=floorf(z);float m=9;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){float p=i+a+R(i+a,j+b,k+c,s)-x,q=j+b+R(i+a,j+b,k+c,s+7)-y,r=k+c+R(i+a,j+b,k+c,s+13)-z;float d=p*p+q*q+r*r;if(d<m)m=d;}return 1-sqrtf(m);}
static float fbm(float x,float y,float z,int s,int o){float v=0,a=.5;for(int i=0;i<o;i++){v+=a*vn(x,y,z,s+i);x=x*2.03f+1.7f;y=y*2.03f+3.1f;z=z*2.03f+.7f;a*=.5f;}return v;}
static float wfb(float x,float y,float z,int s,int o){float v=0,a=.6;for(int i=0;i<o;i++){v+=a*wor(x,y,z,s+i);x*=2.1f;y*=2.1f;z*=2.1f;a*=.45f;}return v;}
typedef struct{float x,y,z,r;}Ball;
#define G 192
static float *D;static int NX,NY,NZ;
static float smp(float x,float y,float z){ // -1..1 box
  float a=(x*.5f+.5f)*NX-.5f,b=(y*.5f+.5f)*NY-.5f,c=(z*.5f+.5f)*NZ-.5f;int i=floorf(a),j=floorf(b),k=floorf(c);if(i<0||j<0||k<0||i>=NX-1||j>=NY-1||k>=NZ-1)return 0;a-=i;b-=j;c-=k;
  #define V(q,w,e) D[((k+e)*NY+(j+w))*NX+(i+q)]
  float p=V(0,0,0)*(1-a)+V(1,0,0)*a,q=V(0,1,0)*(1-a)+V(1,1,0)*a,r=V(0,0,1)*(1-a)+V(1,0,1)*a,s=V(0,1,1)*(1-a)+V(1,1,1)*a;return (p*(1-b)+q*b)*(1-c)+(r*(1-b)+s*b)*c;}
static void render(unsigned char*out,int W,int HH,int ox,int oy,int stride,float dens,float ax){ // ax: half width in box units per half height
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<HH;y++)for(int x=0;x<W;x++){float u=((x+.5f)/W*2-1),v=1-(y+.5f)/HH*2;float T=1,L[3]={0,0,0};float dz=2.f/110;float jit=R(x,y,1,3);
    for(float z=1-dz*jit;z>-1;z-=dz){float d=smp(u,v,z);if(d<.004f)continue;float st=d*dens*dz;float a=1-expf(-st);float t1=0,t2=0;for(int i=1;i<=14;i++){float s=i*i*.0042f+.006f;float ds=.0084f*i;t1+=smp(u+s*.12f/ax,v+s,z+s*.35f)*ds;t2+=smp(u+s/ax*.95f,v+s*.18f,z+s*.35f)*ds;}
      float p=1-expf(-st*6);float l1=expf(-t1*dens*.55f)*.72f+expf(-t1*dens*.13f)*.28f,l2=expf(-t2*dens*.55f)*.72f+expf(-t2*dens*.13f)*.28f;float am=.35f+.65f*expf(-d*1.5f)*(.55f+.45f*v);(void)p;L[0]+=T*a*l1;L[1]+=T*a*l2;L[2]+=T*a*am;T*=1-a;if(T<.004f)break;}
    float A=1-T;unsigned char*o=out+((oy+y)*stride+ox+x)*4;for(int c=0;c<3;c++){float q=A>1e-3f?L[c]/A:0;o[c]=(unsigned char)(fminf(1,fmaxf(0,q))*255+.5f);}o[3]=(unsigned char)(A*255+.5f);}
}
int main(int n,char**a){int smoke=!strcmp(a[1],"smoke");int S=smoke?2048:4096,TS=smoke?2048:2048;unsigned char*o=calloc(S*TS,4);
  if(!smoke){NX=320;NY=160;NZ=160;D=malloc(4*NX*NY*NZ);for(int c=0;c<8;c++){srand(100+c*7);Ball b[70];int nb=0;int kind=c;float flat=-.62f;
      #define r01 (rand()/(float)RAND_MAX)
      int towers=kind<3?5:kind<6?4:8;float wide=kind<3?.7f:kind<6?.6f:.8f;
      for(int t=0;t<towers;t++){float tx=(t-(towers-1)*.5f)/towers*2*wide+(r01-.5f)*.12f;float hgt=(kind<6?(.35f+.85f*r01*(1-fabsf(tx)*.8f)):.12f);int m=kind<6?11:9;for(int i=0;i<m&&nb<70;i++){float f=i/(float)(m-1);b[nb++]=(Ball){tx+(r01-.5f)*.34f*(1.2f-f),flat+.1f+f*hgt,(r01-.5f)*.6f*(1.1f-f*.6f),(.26f+.1f*r01)*(1.05f-f*.45f)*(kind<6?1:.72f*(1.15f-tx*tx*.6f))};}}
      #pragma omp parallel for
      for(int k=0;k<NZ;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){float x=(i+.5f)/NX*2-1,y=(j+.5f)/NY*2-1,z=(k+.5f)/NZ*2-1;float X=x*2;float m=-9;for(int q=0;q<nb;q++){float dx=(x-b[q].x)*1.9f,dy=y-b[q].y,dz=z-b[q].z;float d=1-sqrtf(dx*dx+dy*dy+dz*dz)/b[q].r;if(d>m)m=d;}
        float w=wfb(X*2.6f+c*9,y*2.6f,z*2.6f,31+c,4)-.55f,f=fbm(X*7,y*7,z*7,77+c,3)-.45f;float d=m+w*.95f+f*.35f;d-=fmaxf(0,(flat-y)*5.5f);d*=1-powf(fabsf(x),10);float e=fminf(1,fminf((1-fabsf(y))*8,(1-fabsf(z))*8));D[(k*NY+j)*NX+i]=fmaxf(0,fminf(1,d*3.2f))*e*(kind<6?1:.5f);}
      render(o,1024,1024/1,(c%4)*1024,(c/4)*1024,S,kind<6?26:13,2);fprintf(stderr,"cloud %d\n",c);}}
  else{NX=NY=NZ=128;D=malloc(4*NX*NY*NZ);for(int c=0;c<16;c++){float age=(c%8)/7.f;int s=c<8?1:2;
      #pragma omp parallel for
      for(int k=0;k<NZ;k++)for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){float x=(i+.5f)/NX*2-1,y=(j+.5f)/NY*2-1,z=(k+.5f)/NZ*2-1;float r=sqrtf(x*x+y*y+z*z);float sc=3.2f-age*.6f;float q=wfb(x*sc+s*5,y*sc-age*1.1f,z*sc,11*s,4)-.55f,f=fbm(x*7,y*7-age*2,z*7,5*s,4)-.46f;float R0=.70f+.16f*age;float d=(R0-r)*2.1f+q*(.9f+age*.5f)+f*(.3f+age*.9f)-age*.12f;D[(k*NY+j)*NX+i]=fmaxf(0,fminf(1,d*(3-age*1.6f)))*fmaxf(0,fminf(1,(1-r)*6))*(1-age*.62f);}
      render(o,512,512,(c%4)*512,(c/4)*512,S,18,1);}}
  FILE*f=fopen(a[2],"wb");fwrite(o,4,(size_t)S*TS,f);fclose(f);return 0;}
