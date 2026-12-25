// Amberdeep. Produced by Jack Orville Rose Jr. A plucked string: noise going round a loop that slowly gets duller.
#include <math.h>
#include <stdlib.h>
void pluck(double f,int n,double bright,double decay,double pos,int sr,unsigned seed,double*out){double per=sr/f;int N=(int)(per-0.5);double fr=per-0.5-N;double*b=calloc(N+2,8);srand(seed);double l=0;for(int i=0;i<N;i++){double w=2.0*rand()/RAND_MAX-1;l+=bright*(w-l);b[i]=l;}int k=(int)(pos*N);if(k>0&&N>0){double*c=malloc(N*8);for(int i=0;i<N;i++)c[i]=b[i]-b[(i+N-k)%N];for(int i=0;i<N;i++)b[i]=c[i];free(c);}double p1=0,ap=0,apx=0,g=pow(0.001,1.0/(f*decay)),C=(1-fr)/(1+fr);int i=0;for(int t=0;t<n;t++){double x=b[i];double y=0.5*(x+p1)*g;p1=x;double z=C*y+apx-C*ap;apx=y;ap=z;b[i]=z;out[t]=x;i=(i+1)%N;}free(b);}
