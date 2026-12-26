#include <stdlib.h>
#include <math.h>
// rain on a height map: each drop runs downhill, cutting and leaving silt
static unsigned S=1; static float rnd(){S=S*1664525u+1013904223u;return (S>>8)/16777216.f;}
void erode(float*h,const float*hard,int n,long drops,float cap,float ero,float dep){
 for(long d=0;d<drops;d++){float x=rnd()*(n-3)+1,y=rnd()*(n-3)+1,vx=0,vy=0,sp=1,w=1,s=0;
  for(int k=0;k<72;k++){int i=(int)x,j=(int)y;if(i<1||j<1||i>=n-2||j>=n-2)break;float u=x-i,v=y-j;int o=j*n+i;float a=h[o],b=h[o+1],c=h[o+n],e=h[o+n+1];float gx=(b-a)*(1-v)+(e-c)*v,gy=(c-a)*(1-u)+(e-b)*u;float H=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+e*u*v;
   vx=vx*.06f-gx*.94f;vy=vy*.06f-gy*.94f;float l=sqrtf(vx*vx+vy*vy);if(l<1e-6f)break;vx/=l;vy/=l;float X=x+vx,Y=y+vy;int I=(int)X,J=(int)Y;if(I<1||J<1||I>=n-2||J>=n-2)break;float U=X-I,V=Y-J;int O=J*n+I;float H2=h[O]*(1-U)*(1-V)+h[O+1]*U*(1-V)+h[O+n]*(1-U)*V+h[O+n+1]*U*V;float dh=H2-H;float C=fmaxf(-dh,.012f)*sp*w*cap;
   if(s>C||dh>0){float q=dh>0?fminf(dh,s):(s-C)*dep;s-=q;h[o]+=q*(1-u)*(1-v);h[o+1]+=q*u*(1-v);h[o+n]+=q*(1-u)*v;h[o+n+1]+=q*u*v;}
   else{float q=fminf((C-s)*ero,-dh);for(int jj=-2;jj<=2;jj++)for(int ii=-2;ii<=2;ii++){int p=o+jj*n+ii;if(i+ii<0||j+jj<0||i+ii>=n||j+jj>=n)continue;float r=1-sqrtf(ii*ii+jj*jj)/3.f;if(r<0)r=0;float m=q*r/8.38f*(1.f-hard[p]);h[p]-=m;s+=m;}}
   sp=sqrtf(fmaxf(sp*sp-dh*3.f,0.01f));if(sp>6)sp=6;w*=.985f;x=X;y=Y;}}}
