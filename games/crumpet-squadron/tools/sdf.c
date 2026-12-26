// Heron Knights. Produced by Jack Orville Rose Jr. Soft-toy sculpting: blended shapes become one stitched skin with bones, colours and shade.
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef struct { float type, op, k, bone, col, bias, a[3], b[3], r[3], m[9]; } Prim; // 24 floats
#define MINF(a,b) ((a)<(b)?(a):(b))
#define MAXF(a,b) ((a)>(b)?(a):(b))
static inline float len3(float x,float y,float z){return sqrtf(x*x+y*y+z*z);}
static float pd(const Prim*p,const float*q){
  int t=(int)p->type;
  if(t==1){ // round cone a..b, r0 r1
    float ba[3]={p->b[0]-p->a[0],p->b[1]-p->a[1],p->b[2]-p->a[2]},pa[3]={q[0]-p->a[0],q[1]-p->a[1],q[2]-p->a[2]};float r1=p->r[0],r2=p->r[1];
    float l2=ba[0]*ba[0]+ba[1]*ba[1]+ba[2]*ba[2]+1e-9f,rr=r1-r2,a2=l2-rr*rr,il2=1.f/l2;if(a2<1e-6f){float h=MAXF(0,MINF(1,(pa[0]*ba[0]+pa[1]*ba[1]+pa[2]*ba[2])*il2));return len3(pa[0]-ba[0]*h,pa[1]-ba[1]*h,pa[2]-ba[2]*h)-(r1+(r2-r1)*h);}
    float y=pa[0]*ba[0]+pa[1]*ba[1]+pa[2]*ba[2],z=y-l2;float c[3]={pa[0]*l2-ba[0]*y,pa[1]*l2-ba[1]*y,pa[2]*l2-ba[2]*y};float x2=c[0]*c[0]+c[1]*c[1]+c[2]*c[2],y2=y*y*l2,z2=z*z*l2;float k=(rr<0?-1.f:rr>0?1.f:0.f)*rr*rr*x2;
    if((z<0?-1.f:1.f)*a2*z2>k)return sqrtf(x2+z2)*il2-r2;if((y<0?-1.f:1.f)*a2*y2<k)return sqrtf(x2+y2)*il2-r1;return (sqrtf(x2*a2*il2)+y*rr)*il2-r1;}
  float d[3]={q[0]-p->a[0],q[1]-p->a[1],q[2]-p->a[2]},l[3];for(int i=0;i<3;i++)l[i]=p->m[i*3]*d[0]+p->m[i*3+1]*d[1]+p->m[i*3+2]*d[2];
  if(t==0){float k0=len3(l[0]/p->r[0],l[1]/p->r[1],l[2]/p->r[2]),k1=len3(l[0]/(p->r[0]*p->r[0]),l[1]/(p->r[1]*p->r[1]),l[2]/(p->r[2]*p->r[2]));return k1<1e-6f?-MINF(p->r[0],MINF(p->r[1],p->r[2])):k0*(k0-1.f)/k1;}
  if(t==2){float rd=p->b[0];float x=fabsf(l[0])-p->r[0]+rd,y=fabsf(l[1])-p->r[1]+rd,z=fabsf(l[2])-p->r[2]+rd;return len3(MAXF(x,0),MAXF(y,0),MAXF(z,0))+MINF(MAXF(x,MAXF(y,z)),0)-rd;}
  float x=sqrtf(l[0]*l[0]+l[2]*l[2])-p->r[0];return sqrtf(x*x+l[1]*l[1])-p->r[1]; // torus round local y
}
static float field(const Prim*P,int n,const float*q){float d=1e9f;for(int i=0;i<n;i++){int op=(int)P[i].op;if(op>=2)continue;float e=pd(&P[i],q),k=P[i].k;if(op==0){float h=MAXF(k-fabsf(d-e),0)/(k+1e-9f);d=MINF(d,e)-h*h*k*.25f;}else{e=-e;float h=MAXF(k-fabsf(d-e),0)/(k+1e-9f);d=MAXF(d,e)+h*h*k*.25f;}}return d;}
static void grad(const Prim*P,int n,const float*q,float*g,float e){for(int i=0;i<3;i++){float a[3]={q[0],q[1],q[2]},b[3]={q[0],q[1],q[2]};a[i]+=e;b[i]-=e;g[i]=(field(P,n,a)-field(P,n,b))/(2*e);}float l=len3(g[0],g[1],g[2])+1e-9f;g[0]/=l;g[1]/=l;g[2]/=l;}
// attributes at a point on the skin: colour index, 4 bones and weights, shade
void attrs(const Prim*P,int n,const float*q,const float*nr,float wk,int*col,int*bi,float*bw,float*ao){
  float dmin=1e9f;int c=0;for(int i=0;i<n;i++)if((int)P[i].op==0){float d=pd(&P[i],q)-P[i].bias;if(d<dmin){dmin=d;c=(int)P[i].col;}}for(int i=0;i<n;i++)if((int)P[i].op==2&&pd(&P[i],q)<0)c=(int)P[i].col;*col=c;
  float W[64]={0},dm=1e9f;for(int i=0;i<n;i++)if((int)P[i].op==0){float d=pd(&P[i],q);if(d<dm)dm=d;}for(int i=0;i<n;i++)if((int)P[i].op==0){float d=pd(&P[i],q)-P[i].bias-dm;W[(int)P[i].bone]+=expf(-MAXF(d,-.4f)/wk);}
  float s=0;for(int k=0;k<4;k++){int b=0;float m=-1;for(int j=0;j<64;j++)if(W[j]>m){m=W[j];b=j;}bi[k]=b;bw[k]=m<1e-3f?0:m;s+=bw[k];W[b]=-2;}for(int k=0;k<4;k++)bw[k]/=s;
  float o=0,sc=1;for(int k=1;k<=5;k++){float h=.03f*k*k*.6f;float r[3]={q[0]+nr[0]*h,q[1]+nr[1]*h,q[2]+nr[2]*h};o+=(h-field(P,n,r))*sc;sc*=.72f;}*ao=MAXF(0,MINF(1,1-2.1f*o));
}
int snap(const Prim*P,int n,float*q,float*nr){for(int k=0;k<12;k++){float d=field(P,n,q);grad(P,n,q,nr,.004f);for(int i=0;i<3;i++)q[i]-=nr[i]*d;if(fabsf(d)<1e-4f)break;}grad(P,n,q,nr,.01f);return 0;}
int mesh(const Prim*P,int n,const float*lo,const int*N,float h,float wk,float*vo,float*no,int*co,int*bi,float*bw,float*ao,int maxv,int*ix,int maxi,int*nix){
  int nx=N[0],ny=N[1],nz=N[2];float*F=malloc(sizeof(float)*nx*ny*nz);int*id=malloc(sizeof(int)*nx*ny*nz);
  #define I(x,y,z) ((z)*ny*nx+(y)*nx+(x))
  for(int z=0;z<nz;z++)for(int y=0;y<ny;y++)for(int x=0;x<nx;x++){float q[3]={lo[0]+x*h,lo[1]+y*h,lo[2]+z*h};F[I(x,y,z)]=field(P,n,q);id[I(x,y,z)]=-1;}
  int nv=0,ni=0;for(int z=0;z<nz-1;z++)for(int y=0;y<ny-1;y++)for(int x=0;x<nx-1;x++){float c[8];int m=0;for(int k=0;k<8;k++){c[k]=F[I(x+(k&1),y+((k>>1)&1),z+(k>>2))];if(c[k]<0)m|=1<<k;}if(m==0||m==255)continue;
    float s[3]={0,0,0};int e=0;for(int a=0;a<8;a++)for(int b=0;b<3;b++){int t=a|(1<<b);if(t==a)continue;if((c[a]<0)==(c[t]<0))continue;float u=c[a]/(c[a]-c[t]);for(int j=0;j<3;j++)s[j]+=((a>>j)&1)+(j==b?u:0);e++;}
    if(nv>=maxv){free(F);free(id);return -1;}float q[3]={lo[0]+(x+s[0]/e)*h,lo[1]+(y+s[1]/e)*h,lo[2]+(z+s[2]/e)*h},g[3];float q0[3]={q[0],q[1],q[2]};snap(P,n,q,g);if(len3(q[0]-q0[0],q[1]-q0[1],q[2]-q0[2])>h){memcpy(q,q0,12);grad(P,n,q,g,.01f);}
    memcpy(vo+nv*3,q,12);memcpy(no+nv*3,g,12);attrs(P,n,q,g,wk,co+nv,bi+nv*4,bw+nv*4,ao+nv);id[I(x,y,z)]=nv++;}
  for(int z=1;z<nz-1;z++)for(int y=1;y<ny-1;y++)for(int x=1;x<nx-1;x++){float a=F[I(x,y,z)];for(int ax=0;ax<3;ax++){float b=F[I(x+(ax==0),y+(ax==1),z+(ax==2))];if((a<0)==(b<0))continue;int v[4];int u=(ax+1)%3,w=(ax+2)%3;int d[3];int ok=1;for(int k=0;k<4;k++){d[0]=d[1]=d[2]=0;int ku=(k==1||k==2),kw=(k>=2);d[u]=-ku;d[w]=-kw;v[k]=id[I(x+d[0],y+d[1],z+d[2])];if(v[k]<0)ok=0;}if(!ok||ni+6>maxi)continue;if(a<0){int o[6]={v[0],v[2],v[1],v[0],v[3],v[2]};memcpy(ix+ni,o,24);}else{int o[6]={v[0],v[1],v[2],v[0],v[2],v[3]};memcpy(ix+ni,o,24);}ni+=6;}}
  free(F);free(id);*nix=ni;return nv;}
