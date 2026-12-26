// A sea of cloud, marched step by step. Produced by Jack Orville Rose Jr
// clouds W H in.f32 (r,g,b,z) out.f32 (r,g,b)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <pthread.h>
#define N 128
static float vol[N*N*N], hi[N*N*N]; static int W,H; static float *in,*out;
static unsigned rs=7; static float rnd(void){ rs=rs*1664525u+1013904223u; return (rs>>8)/16777216.f; }
static void worley(float*v,int c,float g){ int n=c*c*c; float*p=malloc(n*12); for(int i=0;i<n*3;i++)p[i]=rnd(); float s=(float)c/N; for(int z=0;z<N;z++)for(int y=0;y<N;y++)for(int x=0;x<N;x++){ float X=x*s,Y=y*s,Z=z*s; int a=X,b=Y,d=Z; float m=9; for(int k=-1;k<2;k++)for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){ int q=((d+k+c)%c*c+(b+j+c)%c)*c+(a+i+c)%c; float dx=a+i+p[q*3]-X,dy=b+j+p[q*3+1]-Y,dz=d+k+p[q*3+2]-Z,e=dx*dx+dy*dy+dz*dz; if(e<m)m=e; } v[(z*N+y)*N+x]+=g*(1-fminf(1,sqrtf(m))); } free(p); }
static inline float smp(const float*v,float x,float y,float z){ x-=floorf(x);y-=floorf(y);z-=floorf(z);x*=N;y*=N;z*=N; int a=x,b=y,c=z; float u=x-a,w=y-b,t=z-c; a&=N-1;b&=N-1;c&=N-1; int A=(a+1)&(N-1),B=(b+1)&(N-1),C=(c+1)&(N-1);
#define G(i,j,k) v[((k)*N+(j))*N+(i)]
 float p=(G(a,b,c)*(1-u)+G(A,b,c)*u)*(1-w)+(G(a,B,c)*(1-u)+G(A,B,c)*u)*w,q=(G(a,b,C)*(1-u)+G(A,b,C)*u)*(1-w)+(G(a,B,C)*(1-u)+G(A,B,C)*u)*w; return p*(1-t)+q*t; }
static const float SX=.10f,SY=.97f,SZ=.17f;
static inline float dens(float x,float y,float z,int fine){ // z up; cloud between -14 and about 4.5
  if(z>7.5f) return 0; float b=smp(vol,x*.0115f+.1f,y*.0115f,z*.013f+.2f); float big=smp(vol,x*.0031f+.4f,y*.0031f+.7f,.5f); float top=-3.4f+13.5f*(big*.55f+b*.62f-.30f)+fminf(4.f,y*.012f); float d=(top-z)*.42f; if(d<=-.35f) return 0; d=fminf(d,1.4f); d-=.9f*(1-smp(vol,x*.045f,y*.045f,z*.055f))-.38f; if(fine) d-=.42f*(1-smp(hi,x*.17f,y*.17f,z*.19f))-.15f; return d>0?fminf(d*1.6f,1.f):0; }
static void*run(void*a){ int id=(int)(long)a; for(int j=id;j<H;j+=2)for(int i=0;i<W;i++){ float px=((i+.5f)/W-.5f)*36,pz=(1-(j+.5f)/H)*14.4f-.47f*14.4f; float L=sqrtf(px*px+400+pz*pz),dx=px/L,dy=20/L,dz=pz/L; float*s=in+(j*W+i)*4; float zmax=s[3]*L/20; if(zmax>900)zmax=900; float t=8+((i*7919+j*104729+(i^j)*31)%97)/97.f*1.2f,T=1,R=0,Gg=0,B=0; float mu=(dx*SX+dy*SY+dz*SZ); float ph=.55f+1.9f*powf(fmaxf(0,mu),18)+.7f*powf(fmaxf(0,mu),4);
   while(t<zmax&&T>.01f){ float x=dx*t,y=-20+dy*t,z=8+dz*t; float st=.28f+t*.010f; if(z>8&&dz>0)break; float d=dens(x,y,z,1); if(d>0){ float od=0,q=.5f; for(int k=0;k<6;k++){ float w=q; od+=dens(x+SX*w,y+SY*w,z+SZ*w+.02f*w,k<2)*q*.8f; q*=1.75f; } float up=0; for(int k=1;k<4;k++)up+=dens(x,y,z+k*1.1f,0)*1.1f; float sun=.72f*expf(-od*.62f)+.28f*expf(-od*.13f); float pw=1-expf(-d*3.2f)*.55f; float am=.35f+.65f*expf(-up*.55f); float a2=1-expf(-d*st*1.9f); float r=2.6f*sun*ph*pw*1.f+.30f*am,g=1.62f*sun*ph*pw+.31f*am,b=1.06f*sun*ph*pw+.44f*am; float f=1-expf(-t*.0042f); r=r*(1-f)+1.45f*f; g=g*(1-f)+.88f*f; b=b*(1-f)+.62f*f; R+=T*a2*r; Gg+=T*a2*g; B+=T*a2*b; T*=1-a2; } else if(z>4)st*=1.8f; t+=st; }
   float*o=out+(j*W+i)*3; o[0]=R+T*s[0]; o[1]=Gg+T*s[1]; o[2]=B+T*s[2]; } return 0; }
int main(int c,char**v){ W=atoi(v[1]);H=atoi(v[2]); in=malloc(16l*W*H);out=malloc(12l*W*H); FILE*f=fopen(v[3],"rb"); if(!fread(in,16,(long)W*H,f))return 1; fclose(f); worley(vol,4,.55f);worley(vol,8,.28f);worley(vol,16,.17f); worley(hi,8,.6f);worley(hi,16,.3f);worley(hi,32,.1f); pthread_t p[2]; for(long i=0;i<2;i++)pthread_create(p+i,0,run,(void*)i); for(int i=0;i<2;i++)pthread_join(p[i],0); f=fopen(v[4],"wb"); fwrite(out,12,(long)W*H,f); fclose(f); return 0; }
