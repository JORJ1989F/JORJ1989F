// Sunless Atlas. Produced by Jack Orville Rose Jr.
// Carves each chart as real 3D rock (a distance field turned into a surface), then traces the light: lamps, sunbeams, shadow, and light bounced off the stone.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define COLS 128
#define ROWS 540
#define H 0.2f
#define MARG 9
#define ZB -13.0f
#define ZF 1.8f
typedef struct{float x,y,z;} V;
static unsigned char solid[COLS*ROWS]; typedef struct{int kind,chart;V p;V c;float rad;V d;float cone;} Light; typedef struct{int t;float x,y0,z,y1,r,k;} Prim; typedef struct{int chart,mode;V p;} Prop; typedef struct{int id,place,ox,or,w,h,dark;} Chart;
static Light *L; static Prim *P; static Prop *Q; static Chart C[64]; static int nL,nP,nQ,nC;
static float *D; static int NX,NY,NZ; static float X0,Y0;
static inline float cl(float v,float a,float b){return v<a?a:v>b?b:v;} static inline float mixf(float a,float b,float t){return a+(b-a)*t;} static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);} static inline float smin(float a,float b,float k){float h=cl(.5f+.5f*(b-a)/k,0,1);return mixf(b,a,h)-k*h*(1-h);} static inline float smax(float a,float b,float k){return -smin(-a,-b,k);}
static inline unsigned hsh(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return h^(h>>16);}
static inline float hn(int x,int y,int z){return (hsh(x,y,z)&0xffff)/32767.5f-1;}
static float noise(float x,float y,float z){int i=floorf(x),j=floorf(y),k=floorf(z);float f=x-i,g=y-j,h=z-k;f=f*f*f*(f*(f*6-15)+10);g=g*g*g*(g*(g*6-15)+10);h=h*h*h*(h*(h*6-15)+10);
  #define C8(a,b,c) hn(i+a,j+b,k+c)
  return mixf(mixf(mixf(C8(0,0,0),C8(1,0,0),f),mixf(C8(0,1,0),C8(1,1,0),f),g),mixf(mixf(C8(0,0,1),C8(1,0,1),f),mixf(C8(0,1,1),C8(1,1,1),f),g),h);}
static float fbm(float x,float y,float z,int o){float a=.55f,s=0;for(int i=0;i<o;i++){s+=a*noise(x,y,z);x=x*2.03f+7.1f;y=y*2.03f-3.7f;z=z*2.03f+1.9f;a*=.5f;}return s;}
static int S(int c,int r){if(r<0)return !(c>=3&&c<=12);if(c<0||c>=COLS||r>=ROWS)return 1;return solid[r*COLS+c];}
static float d2(float x,float y){ // exact signed distance to the drawn rock, open is plus
  int c=floorf(x),r=floorf(-y);int in=S(c,r);float best=49;for(int j=-7;j<=7;j++)for(int i=-7;i<=7;i++){if(S(c+i,r+j)==in)continue;float bx=c+i,by=-(r+j+1);float dx=x<bx?bx-x:x>bx+1?x-bx-1:0,dy=y<by?by-y:y>by+1?y-by-1:0;float q=dx*dx+dy*dy;if(q<best)best=q;}float d=sqrtf(best);return in?-d:d;}
#define I(i,j,k) (((size_t)(k)*NY+(j))*NX+(i))
static float samp(V p){float x=(p.x-X0)/H,y=(p.y-Y0)/H,z=(p.z-ZB)/H;if(z>NZ-1.01f)return 2;if(z<0)return -1;x=cl(x,0,NX-1.01f);y=cl(y,0,NY-1.01f);int i=x,j=y,k=z;float f=x-i,g=y-j,h=z-k;float*d=D+I(i,j,k);size_t a=NX,b=(size_t)NX*NY;
  float p0=mixf(mixf(d[0],d[1],f),mixf(d[a],d[a+1],f),g),p1=mixf(mixf(d[b],d[b+1],f),mixf(d[b+a],d[b+a+1],f),g);return mixf(p0,p1,h);}
static V grad(V p){float e=.16f;V n={samp((V){p.x+e,p.y,p.z})-samp((V){p.x-e,p.y,p.z}),samp((V){p.x,p.y+e,p.z})-samp((V){p.x,p.y-e,p.z}),samp((V){p.x,p.y,p.z+e})-samp((V){p.x,p.y,p.z-e})};float l=sqrtf(n.x*n.x+n.y*n.y+n.z*n.z)+1e-9f;n.x/=l;n.y/=l;n.z/=l;return n;}
static float vis(V p,V d,float dist){float t=.18f,s=1;for(int i=0;i<90&&t<dist;i++){V q={p.x+d.x*t,p.y+d.y*t,p.z+d.z*t};float v=samp(q);if(v<.0f)return 0;s=fminf(s,7*v/t+.12f);t+=cl(v*.62f,.1f,.9f);}return cl(s,0,1);}
static const float AMB[6][3]={{.17,.20,.20},{.30,.255,.205},{.055,.125,.155},{.150,.118,.262},{.24,.20,.165},{.24,.285,.37}},ALB[6][3]={{.42,.40,.34},{.66,.60,.52},{.30,.38,.40},{.32,.28,.38},{.60,.42,.27},{.72,.75,.80}};
#define GX 100
static V *G0; static int gx,gy,gz;
static V direct(V p,V n,Chart*c,V*dir,int floorOnly){V o={0,0,0};for(int i=0;i<nL;i++){Light*l=L+i;V d;float a,dist;float dx=l->p.x-p.x,dy=l->p.y-p.y,dz=l->p.z-p.z;if(fabsf(dx)>l->rad||fabsf(dy)>l->rad+4)continue;dist=sqrtf(dx*dx+dy*dy+dz*dz)+1e-5f;if(dist>l->rad)continue;d=(V){dx/dist,dy/dist,dz/dist};float w=1-dist/l->rad;w*=w;
    if(l->kind==0)a=w/(1+dist*dist*.28f)*1.25f;else{float cs=-(d.x*l->d.x+d.y*l->d.y+d.z*l->d.z);float ca=cosf(l->cone);a=ss(ca-.10f,ca+(1-ca)*.55f,cs)*sqrtf(w)*.2f;}
    float nl=n.x*d.x+n.y*d.y+n.z*d.z;nl=(nl+.12f)/1.12f;if(nl<=0||a<.002f)continue;float v=vis((V){p.x+n.x*.09f,p.y+n.y*.09f,p.z+n.z*.09f},d,dist-.35f);if(v<=0)continue;float k=a*nl*v;o.x+=l->c.x*k;o.y+=l->c.y*k;o.z+=l->c.z*k;float q=k*(l->c.x*.3f+l->c.y*.5f+l->c.z*.2f);dir->x+=d.x*q;dir->y+=d.y*q;dir->z+=d.z*q;}return o;}
static V Hs[32];
static V gather(V p,V n,Chart*c,float*ao,int nr){V s={0,0,0};float a=0;const float*am=AMB[c->place];float dk=c->dark?.42f:1;for(int i=0;i<nr;i++){V d=Hs[i];float dn=d.x*n.x+d.y*n.y+d.z*n.z;d.x+=n.x*1.02f;d.y+=n.y*1.02f;d.z+=n.z*1.02f;float l=sqrtf(d.x*d.x+d.y*d.y+d.z*d.z)+1e-6f;d.x/=l;d.y/=l;d.z/=l;float t=.22f;int hit=0;V q=p;for(int k=0;k<26&&t<11;k++){q=(V){p.x+n.x*.08f+d.x*t,p.y+n.y*.08f+d.y*t,p.z+n.z*.08f+d.z*t};if(q.z>ZF-.3f){hit=2;break;}float v=samp(q);if(v<0){hit=1;break;}t+=cl(v*.8f,.16f,1.6f);}
    a+=hit==1?ss(0,3.2f,t):1;if(hit==1&&G0){int x=(q.x-X0),y=(q.y-Y0),z=(q.z-ZB);if(x>=0&&y>=0&&z>=0&&x<gx&&y<gy&&z<gz){V g=G0[(z*gy+y)*gx+x];s.x+=g.x;s.y+=g.y;s.z+=g.z;}}else{s.x+=am[0]*dk;s.y+=am[1]*dk;s.z+=am[2]*dk;}(void)dn;}
  *ao=a/nr;s.x/=nr;s.y/=nr;s.z/=nr;return s;}
static void run(Chart*c){
  int pl=c->place;float wx=c->w+2*MARG,wy=c->h+2*MARG;X0=c->ox-MARG;Y0=-(c->or+c->h)-MARG;NX=wx/H+1.5f;NY=wy/H+1.5f;NZ=(ZF-ZB)/H+1.5f;D=malloc(sizeof(float)*NX*(size_t)NY*NZ);float*s2=malloc(4*NX*NY),*rm=malloc(4*NX*NY),*tm=malloc(4*NX*NY);
  for(int j=0;j<NY;j++)for(int i=0;i<NX;i++)s2[j*NX+i]=d2(X0+i*H+1e-4f,Y0+j*H+1e-4f);
  int B=9;for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){float a=0;int n=0;for(int k=-B;k<=B;k+=3){int x=i+k;if(x<0||x>=NX)continue;a+=cl(s2[j*NX+x],-1,6);n++;}tm[j*NX+i]=a/n;}
  for(int j=0;j<NY;j++)for(int i=0;i<NX;i++){float a=0;int n=0;for(int k=-B;k<=B;k+=3){int y=j+k;if(y<0||y>=NY)continue;a+=tm[y*NX+i];n++;}rm[j*NX+i]=a/n;}
  for(int k=0;k<NZ;k++){float z=ZB+k*H,t=fmaxf(0,-z-.95f),tf=fmaxf(0,z-.95f),wm=ss(0,2.2f,t);for(int j=0;j<NY;j++){float y=Y0+j*H;for(int i=0;i<NX;i++){float x=X0+i*H,s=s2[j*NX+i];int ju=j<NY-1?j+1:j,jd=j?j-1:j;float fl=(s2[ju*NX+i]-s2[jd*NX+i])/(H*(ju-jd));float r=rm[j*NX+i];
    float far=s>4.8f&&t<1.2f; if(far){D[I(i,j,k)]=3;continue;} if(s<-4.6f&&z<.2f){D[I(i,j,k)]=-3;continue;}
    float n1=fbm(x*.19f+pl*31,y*.19f,z*.21f,3),n2=fbm(x*.62f,y*.62f+pl*17,z*.62f,3),n3=noise(x*2.1f,y*2.1f,z*2.1f);float fp=cl(fl,0,1),cp=cl(-fl,0,1);
    float mid=(.24f*n2+.07f*n3)*(1-fp);float cr=1-fabsf(noise(x*.55f+3,y*.55f,z*.55f))*2,cr2=1-fabsf(noise(x*1.25f,y*1.25f+5,z*1.25f))*2;float crag=cr*cr*.75f+cr2*cr2*.34f;if(pl==5)crag=0;if(pl==1)crag*=.5f;mid-=crag*.10f*(1-fp);float bk=n1*2.3f+n2*.62f+n3*.16f-crag*(1-.75f*fp);
    if(pl==4){float q=y*1.25f+n1*2.2f;q=fabsf(q-floorf(q)-.5f)*2;float st=(q-.5f)*.46f;bk+=st*(1-.6f*fp);mid+=st*.30f*(1-fp)*(1-cp);} if(pl==3){float q=1-fabsf(noise(x*.75f+n1,y*.07f,z*.75f))*2;bk-=.75f*q*q*(1-fp);mid-=.12f*q*(1-fp)*(1-cp);} if(pl==2){float q=sinf(x*3.1f+n1*7+z*1.3f)*.5f+.5f;bk-=.30f*q*(1-fp);mid-=.07f*q*(1-fp)*(1-cp);} if(pl==1){float q=fabsf(noise(x*.45f+y*.2f,y*.45f-x*.2f,z*.45f));bk=n1*2.4f+(q-.3f)*1.5f;mid=(q-.3f)*.34f*(1-fp);} if(pl==5){float q=fabsf(noise(x*.9f,y*.9f,z*.9f));bk=n1*2.0f+(.35f-q)*-1.1f;mid=(q-.35f)*.5f*(1-fp);}
    float up=fp*(.10f+.16f*t-.0f);float sb=s+(bk*(1-fp*.62f))*1.0f-fp*wm*.0f-up;float v=s+mixf(mid,0,wm)+wm*(sb-s)+tf*.12f;
    float zf=1.22f+.42f*n1+.16f*n2+.05f*n3; if(fl>.5f)zf=fmaxf(zf,1.0f); v=smax(v,z-zf,.22f);
    float bd=2.7f+1.42f*cl(r,0,6)+2.4f*n1+.5f*n2;if(bd>11.2f)bd=11.2f+(bd-11.2f)*.15f;v=smin(v,(bd-t)*.8f,.9f);
    if(z<ZB+.5f)v=fminf(v,-.3f);D[I(i,j,k)]=v;}}}
  for(int q=0;q<nP;q++){Prim*p=P+q;float R=p->r*2.4f+.8f,ya=fminf(p->y0,p->y1)-.6f,yb=fmaxf(p->y0,p->y1)+.6f;if(p->x+R<X0||p->x-R>X0+wx||yb<Y0||ya>Y0+wy)continue;int i0=fmaxf(0,(p->x-R-X0)/H),i1=fminf(NX-1,(p->x+R-X0)/H),j0=fmaxf(0,(ya-Y0)/H),j1=fminf(NY-1,(yb-Y0)/H),k0=fmaxf(0,(p->z-R-ZB)/H),k1=fminf(NZ-1,(p->z+R-ZB)/H);
    for(int k=k0;k<=k1;k++)for(int j=j0;j<=j1;j++)for(int i=i0;i<=i1;i++){float x=X0+i*H,y=Y0+j*H,z=ZB+k*H;if(p->t<2&&p->z>-2.f&&z<p->z-R)continue;float dx=x-p->x+.10f*noise(y*1.1f,p->x*3,1),dz=z-p->z+.10f*noise(y*1.1f,p->x*3,9),a=atan2f(dz,dx),rr=sqrtf(dx*dx+dz*dz),u,rad,d;
      if(p->t==2){u=(y-p->y0)/(p->y1-p->y0);float e=fabsf(u*2-1);rad=p->r*(1+1.3f*powf(e,5));}else{u=cl((y-p->y1)/(p->y0-p->y1),0,1);rad=p->r*powf(u,p->t?.62f:.8f)+p->k*.6f;}
      rad*=1+.09f*sinf(a*5+y*.6f)+.07f*sinf(y*6.5f+a);d=(rr-rad)*.82f;if(p->t==0&&y<p->y1)d=fmaxf(d,p->y1-y);if(p->t==1&&y>p->y1)d=fmaxf(d,y-p->y1);size_t q2=I(i,j,k);if(d<1.2f)D[q2]=smin(D[q2],d,.2f);}}
  // surface nets
  int*id=malloc(4*(size_t)NX*NY*NZ);memset(id,-1,4*(size_t)NX*NY*NZ);int cap=1<<20,nv=0;V*vp=malloc(sizeof(V)*cap);int m=MARG/H;int ia=m-1,ib=m+c->w/H+1,ja=m-1,jb=m+c->h/H+1;
  for(int k=0;k<NZ-1;k++)for(int j=ja;j<jb;j++)for(int i=ia;i<ib;i++){float v[8];int msk=0;for(int q=0;q<8;q++){v[q]=D[I(i+(q&1),j+(q>>1&1),k+(q>>2&1))];if(v[q]<0)msk|=1<<q;}if(msk==0||msk==255)continue;V s={0,0,0};int n=0;static const int E[12][2]={{0,1},{2,3},{4,5},{6,7},{0,2},{1,3},{4,6},{5,7},{0,4},{1,5},{2,6},{3,7}};for(int e=0;e<12;e++){int a=E[e][0],b=E[e][1];if((v[a]<0)==(v[b]<0))continue;float t=v[a]/(v[a]-v[b]);s.x+=(a&1)+((b&1)-(a&1))*t;s.y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;s.z+=(a>>2&1)+((b>>2&1)-(a>>2&1))*t;n++;}
    if(nv==cap){cap*=2;vp=realloc(vp,sizeof(V)*cap);}vp[nv]=(V){X0+(i+s.x/n)*H,Y0+(j+s.y/n)*H,ZB+(k+s.z/n)*H};id[I(i,j,k)]=nv++;}
  int ct=1<<21,nt=0;int*tr=malloc(12*ct);
  #define QUAD(a,b,c1,d,f) {if(a>=0&&b>=0&&c1>=0&&d>=0){if(nt+2>=ct){ct*=2;tr=realloc(tr,12*ct);}int*o=tr+nt*3;if(f){o[0]=a;o[1]=b;o[2]=c1;o[3]=a;o[4]=c1;o[5]=d;}else{o[0]=a;o[1]=c1;o[2]=b;o[3]=a;o[4]=d;o[5]=c1;}nt+=2;}}
  for(int k=1;k<NZ-1;k++)for(int j=m;j<m+c->h/H;j++)for(int i=m;i<m+c->w/H;i++){int a=D[I(i,j,k)]<0;if(a!=(D[I(i+1,j,k)]<0))QUAD(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],a);if(a!=(D[I(i,j+1,k)]<0))QUAD(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],a);if(a!=(D[I(i,j,k+1)]<0))QUAD(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],a);}
  free(id);
  // light
  float*o=malloc(sizeof(float)*16*nv);gx=wx+1;gy=wy+1;gz=ZF-ZB+1;G0=NULL;V*g1=calloc(gx*gy*gz,sizeof(V));int*gc=calloc(gx*gy*gz,4);V*dl=malloc(sizeof(V)*nv);
  for(int i=0;i<nv;i++){V p=vp[i],n=grad(p),dr={0,0,0};float si=s2[(int)cl((p.y-Y0)/H,0,NY-1)*NX+(int)cl((p.x-X0)/H,0,NX-1)];V d=si<-3.5f&&p.z>.6f?(V){0,0,0}:direct(p,n,c,&dr,0);dl[i]=d;float*q=o+i*16;q[0]=p.x;q[1]=p.y;q[2]=p.z;q[3]=n.x;q[4]=n.y;q[5]=n.z;q[9]=dr.x;q[10]=dr.y;q[11]=dr.z;q[13]=si;int x=p.x-X0,y=p.y-Y0,z=p.z-ZB,gg=(z*gy+y)*gx+x;g1[gg].x+=d.x*ALB[pl][0];g1[gg].y+=d.y*ALB[pl][1];g1[gg].z+=d.z*ALB[pl][2];gc[gg]++;}
  for(int i=0;i<gx*gy*gz;i++)if(gc[i]){g1[i].x/=gc[i];g1[i].y/=gc[i];g1[i].z/=gc[i];}G0=g1;
  // light outside the chart's own rock: neighbours still bounce, so fill the empty squares around with the ambient
  for(int pass=0;pass<2;pass++){V*g2=calloc(gx*gy*gz,sizeof(V));for(int i=0;i<nv;i++){V p=vp[i],n={o[i*16+3],o[i*16+4],o[i*16+5]};float ao;V s=(o[i*16+13]<-3.5f&&p.z>.6f)?(ao=.5f,(V){0,0,0}):gather(p,n,c,&ao,pass?24:10);float*q=o+i*16;q[6]=dl[i].x+s.x*1.25f;q[7]=dl[i].y+s.y*1.25f;q[8]=dl[i].z+s.z*1.25f;q[12]=ao;if(!pass){int x=p.x-X0,y=p.y-Y0,z=p.z-ZB,gg=(z*gy+y)*gx+x;float k=1.f/gc[gg];g2[gg].x+=q[6]*ALB[pl][0]*k;g2[gg].y+=q[7]*ALB[pl][1]*k;g2[gg].z+=q[8]*ALB[pl][2]*k;}}if(!pass){free(g1);G0=g1=g2;}else free(g2);}
  char fn[64];sprintf(fn,"bake/out/%02d.raw",c->id);FILE*f=fopen(fn,"wb");int hd[2]={nv,nt};fwrite(hd,4,2,f);fwrite(o,64,nv,f);fwrite(tr,12,nt,f);fclose(f);
  // light in the air, for people and props: two sheets, at the play line and 3 m behind it
  int lw=c->w*2,lh=c->h*2;float*lv=malloc(4*8*lw*lh*2);for(int s=0;s<2;s++)for(int j=0;j<lh;j++)for(int i=0;i<lw;i++){V p={c->ox+i*.5f+.25f,-(c->or+j*.5f+.25f),s?-3.2f:0.f},sum={0,0,0},dr={0,0,0};static const V N[6]={{0,1,0},{0,0,1},{1,0,0},{-1,0,0},{0,-1,0},{0,0,-1}};static const float Wt[6]={.3f,.3f,.13f,.13f,.07f,.07f};float a=samp(p);float ao=1,av=0;if(a>.02f)for(int q=0;q<6;q++){V d=direct(p,N[q],c,&dr,0),g=gather(p,N[q],c,&ao,12);av+=ao/6;sum.x+=(d.x+g.x)*Wt[q];sum.y+=(d.y+g.y)*Wt[q];sum.z+=(d.z+g.z)*Wt[q];}float*q=lv+((s*lh+j)*lw+i)*8;q[0]=sum.x;q[1]=sum.y;q[2]=sum.z;q[3]=dr.x;q[4]=dr.y;q[5]=dr.z;q[6]=a;q[7]=av;}
  sprintf(fn,"bake/out/%02d.air",c->id);f=fopen(fn,"wb");fwrite(lv,32,(size_t)lw*lh*2,f);fclose(f);free(lv);
  // put props on the real floor
  sprintf(fn,"bake/out/%02d.prop",c->id);f=fopen(fn,"wb");for(int i=0;i<nQ;i++)if(Q[i].chart==c->id){V p=Q[i].p;float r[10]={0};int ok=1;if(Q[i].mode==0){p.y+=1.3f;while(samp(p)<.02f&&p.y<Q[i].p.y+3)p.y+=.1f;int g=0;while(samp(p)>0&&g++<200)p.y-=.03f;ok=fabsf(p.y-Q[i].p.y)<2.2f;}else if(Q[i].mode==3){p.z=-.6f;int g=0;while(samp(p)>0&&g++<420)p.z-=.03f;ok=p.z<-1.5f&&p.z>-11.5f;}else if(Q[i].mode==4){p.z=2.6f;int g=0;while(samp(p)>0&&g++<160)p.z-=.02f;ok=p.z>.3f&&p.z<2.5f;}else if(Q[i].mode==5){p.y+=.5f;int g=0;while(samp(p)>0&&g++<60)p.y-=.02f;ok=fabsf(p.y-Q[i].p.y)<.6f;}else if(Q[i].mode==1){p.y-=.9f;while(samp(p)<.02f&&p.y>Q[i].p.y-3)p.y-=.1f;int g=0;while(samp(p)>0&&g++<120)p.y+=.03f;ok=fabsf(p.y-Q[i].p.y)<2.4f;}else ok=1;V n=grad(p);V u={p.x+n.x*.3f,p.y+n.y*.3f,p.z+n.z*.3f},dr={0,0,0};float fk=1;if(Q[i].mode==2){n=(V){0,0,1};u=p;}if(Q[i].mode==4){V s={p.x,p.y,0},g=grad(s);float l=sqrtf(g.x*g.x+g.y*g.y)+1e-4f;int q=0;while(samp(s)<.35f&&q++<60){s.x+=g.x/l*.08f;s.y+=g.y/l*.08f;}u=s;n=(V){0,0,1};fk=(q>=60?.0f:1.05f)*expf(-q*.08f*.62f);}if(Q[i].mode==5){n=(V){0,1,0};u=(V){p.x,p.y+.35f,p.z-.2f};}float ao;V d=direct(u,(V){0,1,0},c,&dr,0),e=direct(u,(V){0,.3f,.95f},c,&dr,0),g=gather(u,(V){0,.7f,.7f},c,&ao,16);r[0]=ok;r[1]=p.x;r[2]=p.y;r[3]=p.z;r[4]=n.x;r[5]=n.y;r[6]=n.z;r[7]=(d.x+e.x)*.5f+g.x*1.25f;r[8]=(d.y+e.y)*.5f+g.y*1.25f;r[9]=(d.z+e.z)*.5f+g.z*1.25f;for(int q=7;q<10;q++)r[q]*=fk;fwrite(r,4,10,f);}fclose(f);
  printf("%d: %d corners, %d triangles\n",c->id,nv,nt);fflush(stdout);free(D);free(s2);free(rm);free(tm);free(vp);free(tr);free(o);free(G0);free(gc);free(dl);
}
int main(int ac,char**av){FILE*f=fopen("bake/in/solid.bin","rb");if(fread(solid,1,sizeof solid,f)!=sizeof solid)return 1;fclose(f);
  f=fopen("bake/in/lights.txt","r");if(!fscanf(f,"%d",&nL))return 1;L=calloc(nL,sizeof(Light));for(int i=0;i<nL;i++){Light*l=L+i;if(fscanf(f,"%d %d %f %f %f %f %f %f %f %f %f %f %f",&l->kind,&l->chart,&l->p.x,&l->p.y,&l->p.z,&l->c.x,&l->c.y,&l->c.z,&l->rad,&l->d.x,&l->d.y,&l->d.z,&l->cone)!=13)return 2;float q=sqrtf(l->d.x*l->d.x+l->d.y*l->d.y+l->d.z*l->d.z);l->d.x/=q;l->d.y/=q;l->d.z/=q;}fclose(f);
  f=fopen("bake/in/prims.txt","r");if(!fscanf(f,"%d",&nP))return 1;P=calloc(nP,sizeof(Prim));for(int i=0;i<nP;i++){Prim*p=P+i;if(fscanf(f,"%d %f %f %f %f %f %f",&p->t,&p->x,&p->y0,&p->z,&p->y1,&p->r,&p->k)!=7)return 3;}fclose(f);
  f=fopen("bake/in/props.txt","r");if(!fscanf(f,"%d",&nQ))return 1;Q=calloc(nQ,sizeof(Prop));for(int i=0;i<nQ;i++)if(fscanf(f,"%d %f %f %f %d",&Q[i].chart,&Q[i].p.x,&Q[i].p.y,&Q[i].p.z,&Q[i].mode)!=5)return 4;fclose(f);
  f=fopen("bake/in/charts.txt","r");while(fscanf(f,"%d %d %d %d %d %d %d",&C[nC].id,&C[nC].place,&C[nC].ox,&C[nC].or,&C[nC].w,&C[nC].h,&C[nC].dark)==7)nC++;fclose(f);
  for(int i=0;i<32;i++){float z=1-2*(i+.5f)/32,a=i*2.39996f,r=sqrtf(1-z*z);Hs[(i*13)%32]=(V){r*cosf(a),r*sinf(a),z};}
  for(int i=0;i<nC;i++){int go=ac<2;for(int k=1;k<ac;k++)if(atoi(av[k])==C[i].id)go=1;if(go)run(C+i);}return 0;}
