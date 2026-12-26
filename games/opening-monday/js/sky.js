// Air, sun and clouds. Produced by Jack Orville Rose Jr
import * as T from '../vendor/three.js';import{U,COMMON,FOG,mat}from'./glsl.js';
const R0=6371e3,RA=6431e3,BR=[5.8e-6,13.5e-6,33.1e-6],OZ=[.65e-6,1.88e-6,.085e-6];
export function sunPos(lat,lon,doy,hour){const g=2*Math.PI/365*(doy-1+(hour-12)/24),dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
  const dst=doy>=67&&doy<305?1:0,tst=hour*60+eq+4*lon+60*(5-dst),ha=(tst/4-180)*Math.PI/180,la=lat*Math.PI/180,sy=Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha),e=Math.asin(sy);
  const x=-Math.cos(dec)*Math.sin(ha),n=Math.cos(la)*Math.sin(dec)-Math.sin(la)*Math.cos(dec)*Math.cos(ha);return{dir:new T.Vector3(x,sy,-n).normalize(),el:e*180/Math.PI};}
export function sunTimes(lat,lon,doy){let r=0,s=0,p=-9;for(let h=4;h<21;h+=1/60){const e=sunPos(lat,lon,doy,h).el;if(p<-.83&&e>=-.83)r=h;if(p>=-.83&&e<-.83)s=h;p=e;}return{rise:r,set:s};}
function hit(oy,dy,r){const b=oy*dy,c=oy*oy-r*r,d=b*b-c;return d<0?-1:-b+Math.sqrt(d);}
function od(y,dy,mie){const L=hit(R0+y,dy,RA),n=20;let r=0,m=0,o=0;for(let i=0;i<n;i++){const t=(i+.5)/n;const tt=t*t*L,ds=2*t*L/n,h=Math.sqrt((R0+y)**2+tt*tt+2*(R0+y)*tt*dy)-R0;if(h<0){return[1e9,1e9,1e9];}r+=Math.exp(-h/8000)*ds;m+=Math.exp(-h/1200)*ds;o+=Math.max(0,1-Math.abs(h-25000)/15000)*ds;}return[r,m,o];}
export function trans(dy,mie){const o=od(300,Math.max(dy,-.075),mie);return BR.map((b,i)=>Math.exp(-(b*o[0]+mie*1.1*o[1]+OZ[i]*o[2])));}
function skyJS(d,s,mie,I=20){const L=hit(R0+300,Math.max(d[1],.0),RA),n=18;let a=[0,0,0],cr=0,cm=0;const mu=d[0]*s[0]+d[1]*s[1]+d[2]*s[2],pr=.0597*(1+mu*mu),g=.76,pm=.1194*((1-g*g)*(1+mu*mu))/((2+g*g)*Math.pow(1+g*g-2*g*mu,1.5));
  for(let i=0;i<n;i++){const t=(i+.5)/n,tt=t*t*L,ds=2*t*L/n,h=Math.sqrt((R0+300)**2+tt*tt+2*(R0+300)*tt*Math.max(d[1],0))-R0,r=Math.exp(-h/8000)*ds,m=Math.exp(-h/1200)*ds;cr+=r;cm+=m;const o=od(h,s[1],mie);for(let k=0;k<3;k++){const at=Math.exp(-(BR[k]*(o[0]+cr)+mie*1.1*(o[1]+cm)+OZ[k]*o[2]));a[k]+=at*(BR[k]*pr*r+mie*pm*m)+BR[k]*r*.028*Math.exp(-(BR[k]*(o[0]*.35+cr*.5)));}}
  return a.map(v=>v*I);}
const FSV=`out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`;
const ATM=/*glsl*/`
const float R0=6371e3,RA=6431e3;const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6),OZ=vec3(.65e-6,1.88e-6,.085e-6);uniform float uMie;
float hitS(float oy,float dy,float r){float b=oy*dy,c=oy*oy-r*r,d=b*b-c;return d<0.?-1.:-b+sqrt(d);}
vec3 odp(float y,float dy){float L=hitS(R0+y,dy,RA);vec3 a=vec3(0);for(int i=0;i<8;i++){float t=(float(i)+.5)/8.;float tt=t*t*L,ds=2.*t*L/8.;float h=sqrt((R0+y)*(R0+y)+tt*tt+2.*(R0+y)*tt*dy)-R0;if(h<0.)return vec3(1e9);a+=vec3(exp(-h/8000.),exp(-h/1200.),max(0.,1.-abs(h-25000.)/15000.))*ds;}return a;}
vec3 atmos(vec3 d,vec3 s){d.y=max(d.y,0.);float L=hitS(R0+300.,d.y,RA);vec3 a=vec3(0);float cr=0.,cm=0.,mu=dot(d,s),pr=.0597*(1.+mu*mu),g=.76,pm=.1194*((1.-g*g)*(1.+mu*mu))/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5));
 for(int i=0;i<20;i++){float t=(float(i)+.5)/20.,tt=t*t*L,ds=2.*t*L/20.,h=sqrt((R0+300.)*(R0+300.)+tt*tt+2.*(R0+300.)*tt*d.y)-R0,r=exp(-h/8000.)*ds,m=exp(-h/1200.)*ds;cr+=r;cm+=m;vec3 o=odp(h,s.y);vec3 at=exp(-(BR*(o.x+cr)+uMie*1.1*(o.y+cm)+OZ*o.z));a+=at*(BR*pr*r+uMie*pm*m)+BR*r*.028*exp(-(BR*(o.x*.35+cr*.5)));}
 return a*20.;}
`;
export class Sky{
  constructor(gfx){this.g=gfx;const rt=(w,h)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:false,wrapS:T.RepeatWrapping,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});
    this.cw=gfx.q.sky;this.ch=this.cw/2;this.a=rt(this.cw,this.ch);this.b=rt(this.cw,this.ch);this.atm=rt(256,128);this.step=0;this.blend=1;
    this.u={uMie:{value:12e-6},uCov:{value:.4},uCType:{value:.5},uSeed:{value:0},uCH:{value:0},uOver:{value:0},uAtm:{value:this.atm.texture}};
    this.mAtm=mat({uniforms:this.u,vs:FSV,fs:ATM+`in vec2 vUv;out vec4 o;void main(){float el=vUv.y*vUv.y*1.5708,az=vUv.x*6.28318;vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));o=vec4(atmos(d,uSunDir),1.);}`});
    this.mCloud=mat({uniforms:this.u,vs:FSV,fs:ATM+/*glsl*/`in vec2 vUv;out vec4 o;uniform float uCov,uCType,uSeed,uOver;uniform sampler2D uAtm;
     float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 u=(i.xy+vec2(37.,17.)*i.z)+f.xy;vec2 r=textureLod(uNoise,(u+.5)/256.,0.).ba;return mix(r.x,r.y,f.z);}
     float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}
     float den(vec3 p,bool hi){float hh=(p.y-1500.)/1500.;if(hh<0.||hh>1.)return 0.;vec3 q=p*.00042;q.xz+=uSeed;float base=fb(q*vec3(1.,1.3,1.));float cov=textureLod(uNoise,p.xz*.0000135+uSeed*.03,0.).r;float prof=smoothstep(0.,.12,hh)*smoothstep(1.,mix(.35,.75,uCType),hh);
      float d=base*1.15-(1.-uCov*(.72+.75*cov));d=max(d,0.)*prof;if(hi)d-=(1.-d)*.16*fb(q*7.+uTime*.004)*step(.001,d);return sat(d*4.2);}
     void main(){float el=(vUv.y)*1.5708,az=vUv.x*6.28318;vec3 rd=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));vec2 au=vec2(vUv.x,sqrt(vUv.y));vec3 sky=textureLod(uAtm,au,0.).rgb;vec3 col=vec3(0);float T_=1.;
      if(rd.y>.015&&uCov>.02){float t0=1500./rd.y,t1=3000./rd.y;float n=28.;float dt=(t1-t0)/n;float t=t0+dt*h12(gl_FragCoord.xy+uSeed);float mu=dot(rd,uSunDir);float ph=mix(.11,.9,pow(sat(mu*.5+.5),7.))+1.3*pow(sat(mu),40.);
       vec3 sun=uSunCol*1.0;vec3 amT=uAmbU*1.05,amB=mix(uAmbG,uAmbA,.75);float fade=smoothstep(.015,.12,rd.y);
       for(int i=0;i<28;i++){if(T_<.02)break;vec3 p=rd*t;float d=den(p,true);if(d>.003){float s=0.;vec3 l=uSunDir;l.y=max(l.y,.12);l=normalize(l);float ls=110.;for(int k=1;k<=5;k++){s+=den(p+l*ls*float(k)*(.6+.35*float(k)),false)*float(k);}float be=exp(-s*.62)*.75+exp(-s*.16)*.25;float pw=1.-exp(-d*6.);float hh=(p.y-1500.)/1500.;vec3 L_=sun*be*ph*2.4*mix(.6,1.,pw)+mix(amB,amT,hh)*.95;float a=1.-exp(-d*dt*.0065);col+=T_*a*L_;T_*=1.-a;}t+=dt;}
       float hz=1.-fade;col=mix(col,sky*(1.-T_),hz*.85);}
      // high thin cirrus
      if(rd.y>.02){vec2 p=rd.xz/rd.y;float c=texture(uNoise,p*vec2(.021,.055)+uSeed*.2).r*.6+texture(uNoise,p*vec2(.07,.19)+uSeed*.4).g*.4;float a=smoothstep(.52,.95,c)*.38*smoothstep(.02,.2,rd.y)*(1.-uOver);float mu=max(dot(rd,uSunDir),0.);col+=T_*a*(uSunCol*(.24+.7*pow(mu,10.))+uAmbU*.5);T_*=1.-a*.7;}
      if(uOver>0.){float n=fb(vec3(rd.xz/(rd.y+.14)*2.2+uSeed,1.7));vec3 g=mix(uAmbA,uAmbU,.5)*mix(.86,1.16,n)*(1.+.5*pow(max(dot(rd,uSunDir),0.),4.));col=mix(col+T_*sky,g,uOver);T_=0.;}
      o=vec4(col+sky*T_,T_);}`});
    this.dome=new T.Mesh(new T.PlaneGeometry(2,2),mat({uniforms:{uA:{value:null},uB:{value:null},uMix:{value:0},uInv:{value:new T.Matrix4()},uDisc:{value:1}},depthWrite:false,vs:`uniform mat4 uInv;out vec3 vD;void main(){vec4 p=uInv*vec4(position.xy,1.,1.);vD=p.xyz/p.w-uCam;gl_Position=vec4(position.xy,.99999,1.);}`,
     fs:FOG+`in vec3 vD;out vec4 o;uniform sampler2D uA,uB;uniform float uMix,uDisc;void main(){vec3 d=normalize(vD);float e=asin(clamp(d.y,-1.,1.));vec2 u=vec2(atan(d.z,d.x)/6.28318,max(e,.004)/1.5708);u.x=fract(u.x);vec4 a=textureLod(uA,u,0.),b=textureLod(uB,u,0.);vec4 c=mix(a,b,uMix);float m=dot(d,uSunDir);c.rgb+=uSunCol*c.a*c.a*uDisc*(smoothstep(.999975,.99999,m)*90.+pow(max(m,0.),900.)*1.6+pow(max(m,0.),90.)*.10);
      float hz=exp(-max(d.y,0.)*mix(26.,7.,sat(uFogV.x*200.)));float k=sat(uFogP.x*2600.*hz*.35+sat(uFogV.x*120.)*hz*.95);c.rgb=mix(c.rgb,fogInscat(d),k);o=vec4(max(c.rgb,0.),1.);}`}));this.dome.frustumCulled=false;this.dome.renderOrder=1000;}
  // time and weather go in, light comes out
  set(st){const s=st.dir,el=Math.asin(s.y)*180/Math.PI,mie=st.haze*1e-6,tr=trans(s.y,mie),over=st.over,cov=st.cover,D=Math.min(1,Math.max(0,(el+7)/6));this.u.uMie.value=mie;this.u.uCov.value=cov;this.u.uCType.value=st.ctype;this.u.uSeed.value=st.seed;this.u.uOver.value=over;U.uSunDir.value.copy(s);
    const I=20*.95,up=Math.max(0,Math.min(1,(el+1.2)/2.4)),k=(1-over)**2*up;U.uSunCol.value.set(tr[0]*I*k/Math.PI*1.0,tr[1]*I*k/Math.PI,tr[2]*I*k/Math.PI).multiplyScalar(.52);
    const sd=[s.x,s.y,s.z],hz=Math.hypot(s.x,s.z)||1,A=skyJS([0,1,0],sd,mie),q=.17,c=Math.cos(q),S=skyJS([s.x/hz*c,Math.sin(q),s.z/hz*c],sd,mie),W=skyJS([-s.x/hz*c,Math.sin(q),-s.z/hz*c],sd,mie),M=skyJS([s.x/hz*.7,.714,s.z/hz*.7],sd,mie);
    // cloud light mixes toward grey white
    const lum=v=>v[0]*.3+v[1]*.59+v[2]*.11,ill=lum(tr)*Math.max(.02,s.y)*3.0+lum(A)*1.4,cg=.55*ill,mixc=(v,f)=>v.map((x,i)=>x*(1-f)+cg*[.97,1,1.05][i]*f),f=Math.min(1,over+cov*.28);
    const a=mixc(A.map((v,i)=>v*.8+M[i]*.35),f),b=mixc(S.map(v=>Math.min(v,3)*.72),f),w=mixc(W.map(v=>v*.85),f);const gr=st.ground,snow=st.snow;
    const tw=1-Math.max(0,Math.min(1,(el+1)/7));for(const q of[a,b,w]){q[0]*=1-.24*tw;q[1]*=1-.05*tw;q[2]*=1+.30*tw;}for(const q of[a,b,w]){const l=.25*q[0]+.65*q[1]+.10*q[2],k=.58;for(let i=0;i<3;i++)q[i]+=(l-q[i])*k;}const am=1.12;U.uAmbU.value.set(...a).multiplyScalar(am);U.uAmbS.value.set(...b).multiplyScalar(am);U.uAmbA.value.set(...w).multiplyScalar(am);const gi=lum(tr)*Math.max(0,s.y)*I/Math.PI*.55*(1-over*.8)+lum(a)*.8;U.uAmbG.value.set(gr[0],gr[1],gr[2]).multiplyScalar(gi*.75);
    const fa=w.map((v,i)=>v*.62+a[i]*.38),fs=b.map((v,i)=>v*.75+tr[i]*I/Math.PI*.20*(1-over)*up);U.uFogA.value.set(...fa);U.uFogS.value.set(...fs);
    const e=lum(tr)*Math.max(0,s.y)*I/Math.PI*.52*(1-over)**2*.9+lum(a)*1.05+.004;this.exposure=.86/Math.pow(e,.80);this.el=el;this.key=ill;}
  bake(all){const g=this.g,r=g.r;if(this.step===0||all){this.mAtm.uniforms.uMie.value=this.u.uMie.value;g.pass(this.mAtm,this.atm);}
    const N=all?1:g.q.skySteps,tgt=this.b;const h=this.ch/N;for(let i=0;i<(all?1:1);i++){tgt.scissorTest=!all;tgt.scissor.set(0,Math.floor(this.step*h),this.cw,Math.ceil(h));g.pass(this.mCloud,tgt);tgt.scissorTest=false;this.step++;}
    if(all){this.step=0;[this.a,this.b]=[this.b,this.a];g.pass(this.mCloud,this.b);this.mixv=0;return;}
    if(this.step>=N){this.step=0;this.ready=true;}}
  // two finished domes crossfade while a third is drawn would need more memory: swap softly instead
  update(cam,dt){const u=this.dome.material.uniforms;u.uInv.value.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse);u.uA.value=this.a.texture;u.uB.value=this.b.texture;
    if(this.ready){this.mixv=Math.min(1,(this.mixv||0)+dt*.25);if(this.mixv>=1){[this.a,this.b]=[this.b,this.a];this.mixv=0;this.ready=false;}}else if(!this.hold)this.bake(false);u.uMix.value=this.ready?this.mixv:0;}
}
