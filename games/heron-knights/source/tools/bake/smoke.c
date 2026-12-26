// Heron Knights. Produced by Jack Orville Rose Jr. Real smoke puffs: a 3D cloud, lit from above, below and the side. R sun from above, G lava from below, B from the left, A thickness.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#define N 192
#define G 4
static float D[N][N][N],T1[N][N][N],T2[N][N][N],T3[N][N][N];
static float h(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;return((n^(n>>16))&0xffffff)/16777215.f;}
static float vn(float x,float y,float z){int i=floorf(x),j=floorf(y),k=floorf(z);float f=x-i,g=y-j,e=z-k;f=f*f*(3-2*f);g=g*g*(3-2*g);e=e*e*(3-2*e);
#define L(a,b,t) ((a)+((b)-(a))*(t))
return L(L(L(h(i,j,k),h(i+1,j,k),f),L(h(i,j+1,k),h(i+1,j+1,k),f),g),L(L(h(i,j,k+1),h(i+1,j,k+1),f),L(h(i,j+1,k+1),h(i+1,j+1,k+1),f),g),e);}
static float fbm(float x,float y,float z){float s=0,a=.5;for(int o=0;o<6;o++){s+=a*fabsf(2*vn(x,y,z)-1);x=x*2.03f+11;y=y*2.03f+5;z=z*2.03f+7;a*=.52f;}return s;}
int main(int c,char**v){static unsigned char O[N*G][N*G][4];for(int p=0;p<G*G;p++){float s=p*17.3f+3;float B[9][4];for(int b=0;b<9;b++){float a=h(p,b,1)*6.283f,r=b?.18f+.26f*h(p,b,2):0;B[b][0]=cosf(a)*r;B[b][1]=sinf(a)*r*.8f;B[b][2]=(h(p,b,3)-.5f)*.4f;B[b][3]=b?.2f+.2f*h(p,b,4):.42f;}
 for(int z=0;z<N;z++)for(int y=0;y<N;y++)for(int x=0;x<N;x++){float X=(x+.5f)/N*2-1,Y=1-(y+.5f)/N*2,Z=(z+.5f)/N*2-1;float r=sqrtf(X*X+Y*Y+Z*Z);if(r>.98f){D[z][y][x]=0;continue;}float d=-1;for(int b=0;b<9;b++){float q=1-sqrtf(powf(X-B[b][0],2)+powf(Y-B[b][1],2)+powf(Z-B[b][2],2))/B[b][3];if(q>d)d=q;}float n=fbm(X*2.2f+s,Y*2.2f+s*.7f,Z*2.2f);float q=d*1.1f+.42f-n*1.15f;q*=fminf(1,(.98f-r)*4);D[z][y][x]=q>0?fminf(1,q*2.6f):0;}
 float st=9.f/N;for(int z=0;z<N;z++)for(int x=0;x<N;x++){float a=0;for(int y=0;y<N;y++){a+=D[z][y][x]*st;T1[z][y][x]=a;}a=0;for(int y=N-1;y>=0;y--){a+=D[z][y][x]*st;T2[z][y][x]=a;}}for(int z=0;z<N;z++)for(int y=0;y<N;y++){float a=0;for(int x=0;x<N;x++){a+=D[z][y][x]*st;T3[z][y][x]=a;}}
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){float t=1,r=0,g=0,b=0;for(int z=N-1;z>=0;z--){float d=D[z][y][x];if(d<=0)continue;float k=1-expf(-d*13.f/N*1.5f);
#define LT(q) (.72f*expf(-(q)*1.5f)+.28f*expf(-(q)*.28f))
r+=t*k*LT(T1[z][y][x]);g+=t*k*LT(T2[z][y][x]);b+=t*k*LT(T3[z][y][x]);t*=1-k;}float a=1-t;unsigned char*o=O[(p/G)*N+y][(p%G)*N+x];float i=a>1e-3f?1/a:0;o[0]=fminf(255,r*i*255);o[1]=fminf(255,g*i*255);o[2]=fminf(255,b*i*255);o[3]=a*255;}}
 fwrite(O,1,sizeof O,stdout);return 0;}
