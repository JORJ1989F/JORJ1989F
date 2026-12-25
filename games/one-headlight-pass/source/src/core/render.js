// The night picture: fog you can see light in, a wet road that mirrors, bloom, motion blur, film finish.
// Produced by Jack Orville Rose Jr
import * as T from 'three';
import {clamp} from './util.js';
const VS=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const quad=new T.PlaneGeometry(2,2);const cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
function pass(fs,uniforms,defines={}){const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms,defines,depthTest:false,depthWrite:false,toneMapped:false,blending:T.NoBlending});const s=new T.Scene();const q=new T.Mesh(quad,m);q.frustumCulled=false;s.add(q);return{s,m,u:uniforms}}
export const QUALITY={
 low:{name:'Laptop',samples:0,march:0,ssr:0,blur:0,shadow:1024,moon:0,scale:.8,trees:.5,fur:5,bloom:4},
 medium:{name:'Medium',samples:2,march:8,ssr:8,blur:6,shadow:1024,moon:0,scale:1,trees:.8,fur:8,bloom:5},
 high:{name:'High',samples:4,march:12,ssr:14,blur:8,shadow:2048,moon:1024,scale:1,trees:1,fur:10,bloom:5},
 ultra:{name:'Ultra 4K',samples:4,march:20,ssr:22,blur:12,shadow:2048,moon:2048,scale:1,trees:1.25,fur:14,bloom:6}};
const HALOS=8;
class View{constructor(){this.w=0;this.h=0;this.prev=new T.Matrix4();this.has=false}
  size(w,h,q){if(this.w===w&&this.h===h&&this.s===q.samples)return;this.dispose();this.w=w;this.h=h;this.s=q.samples;const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true};
    const d=new T.DepthTexture(w,h,T.UnsignedIntType);this.scene=new T.WebGLRenderTarget(w,h,{...o,samples:q.samples,depthTexture:d});this.fog=[0,1].map(()=>new T.WebGLRenderTarget(w,h,{...o,depthBuffer:false}));this.i=0;this.has=false;
    this.b=[];let a=w,c=h;for(let i=0;i<q.bloom;i++){a=Math.max(2,a>>1);c=Math.max(2,c>>1);this.b.push([new T.WebGLRenderTarget(a,c,{...o,depthBuffer:false}),new T.WebGLRenderTarget(a,c,{...o,depthBuffer:false})])}}
  dispose(){if(!this.scene)return;this.scene.depthTexture.dispose();this.scene.dispose();this.fog.forEach(t=>t.dispose());this.b.flat().forEach(t=>t.dispose())}}
export class Renderer{
  constructor(canvas){this.gl=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,preserveDrawingBuffer:false});this.gl.shadowMap.enabled=true;this.gl.shadowMap.type=T.PCFSoftShadowMap;this.gl.toneMapping=T.NoToneMapping;this.gl.info.autoReset=false;
    this.gl.outputColorSpace=T.LinearSRGBColorSpace;this.views=[new View(),new View()];this.q=QUALITY.high;this.scale=1;this.auto=true;this.avg=16.7;this.calm=0;this.blurOn=true;this.bright=1;this.maxH=2160;this.time=0;
    const n=new T.TextureLoader().load('./tex/noise.png');n.wrapS=n.wrapT=T.RepeatWrapping;this.noise=n;
    // shared with the road shader so it can mirror the last frame
    this.ssr={uPrev:{value:null},uPVP:{value:new T.Matrix4()},uPInvP:{value:new T.Matrix4()},uSsr:{value:0},uRes:{value:new T.Vector2()},uNoise:{value:n},uTime:{value:0},uRain:{value:0},uNear:{value:.1},uFar:{value:2500}};
    this.atm={fog:.005,hfog:.01,hTop:7,fogCol:new T.Color(),moonDir:new T.Vector3(0,1,0),moonCol:new T.Color(),y0:0,lamp:{p:new T.Vector3(),d:new T.Vector3(0,0,1),c:new T.Color(),cos:.8,on:1},shadow:null,halos:Array.from({length:HALOS},()=>({p:new T.Vector3(),c:new T.Color(0,0,0)})),flash:0};
    this.fogP=pass(`varying vec2 vUv;uniform sampler2D tC,tD,tN,tS;uniform mat4 iVP,sM;uniform vec3 cP,fC,mD,mC,lP,lD,lC;uniform float uF,uH,uT,y0,lCos,time,flash,hasS;uniform vec3 hP[${HALOS}],hC[${HALOS}];
#include <packing>
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float hint(float ya,float dy,float d){float k=dy*d/uT;float a=exp(-clamp((ya-y0)/uT,-1.5,30.));return abs(k)<1e-3?a*d:a*d*(1.-exp(-k))/k;}
void main(){vec3 col=clamp(texture2D(tC,vUv).rgb,0.,200.);float z=texture2D(tD,vUv).x;vec4 w=iVP*vec4(vUv*2.-1.,z*2.-1.,1.);vec3 P=w.xyz/w.w;vec3 V=P-cP;float d=length(V);V/=d;bool sky=z>=.99999;if(sky)d=min(900.,34./max(.02,V.y));
float wis=texture2D(tN,(cP.xz+V.xz*min(d,26.))*.011+time*vec2(.006,.003)).r*.6+texture2D(tN,(cP.xz+V.xz*min(d,60.))*.0037-time*.002).g*.8;float dens=mix(1.,wis*1.5,.75);
float tau=uF*d+uH*dens*hint(cP.y,V.y,d);float tr=exp(-tau);
float mu=max(0.,dot(V,mD));vec3 amb=fC*(1.+.35*V.y)+mC*(.10+.55*pow(mu,6.)+.9*pow(mu,40.))*.22+flash*vec3(.55,.62,.8);
vec3 ins=vec3(0.);float sig=uF+uH*exp(-clamp((lP.y-y0)/uT,-1.5,30.));
#if MARCH>0
float md=min(d,72.);float j=ign(gl_FragCoord.xy+time*37.);for(int i=0;i<MARCH;i++){float t=(float(i)+j)/float(MARCH);t=t*t*md;float dt=2.*(float(i)+j)/float(MARCH)*md/float(MARCH);vec3 X=cP+V*t;vec3 L=X-lP;float r=length(L);L/=r;float c=dot(L,lD);if(c<lCos)continue;float ly=L.y-lD.y;vec2 hz=normalize(L.xz);float side=1.-dot(hz,normalize(lD.xz));float cone=exp(-side*9.)*(exp(-pow(max(0.,ly)/.055,2.))*step(0.,ly)+exp(-pow(min(0.,ly)/.20,2.))*step(ly,0.))*.9+.10*smoothstep(lCos,1.,c);float sh=1.;
if(hasS>.5){vec4 sc=sM*vec4(X,1.);sc.xyz/=sc.w;if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.)sh=step(sc.z-.0008,unpackRGBAToDepth(texture2D(tS,sc.xy)));}
float n=.55+.9*texture2D(tN,X.xz*.05+X.y*.07+time*vec2(.02,.01)).b*wis;float ph=.35+1.6*pow(max(0.,dot(V,L)),5.)+.5*pow(max(0.,-dot(V,L)),3.);ins+=lC*cone*sh*n*ph*exp(-(uF+uH)*(r+t))*sig*dt/(1.+.045*r*r)*.30;}
#endif
for(int i=0;i<${HALOS};i++){vec3 q=cP-hP[i];float b=dot(V,q),h=sqrt(max(.04,dot(q,q)-b*b));ins+=hC[i]*(atan((min(d,200.)+b)/h)-atan(b/h))/h*(uF+uH*.7)*exp(-(uF+uH*.4)*length(q));}
col=col*tr+amb*(1.-tr)+ins;gl_FragColor=vec4(col,sky?2000.:d);}`,{tC:{value:null},tD:{value:null},tN:{value:n},tS:{value:null},iVP:{value:new T.Matrix4()},sM:{value:new T.Matrix4()},cP:{value:new T.Vector3()},fC:{value:this.atm.fogCol},mD:{value:this.atm.moonDir},mC:{value:this.atm.moonCol},lP:{value:this.atm.lamp.p},lD:{value:this.atm.lamp.d},lC:{value:this.atm.lamp.c},uF:{value:0},uH:{value:0},uT:{value:7},y0:{value:0},lCos:{value:.8},time:{value:0},flash:{value:0},hasS:{value:0},hP:{value:this.atm.halos.map(h=>h.p)},hC:{value:this.atm.halos.map(h=>h.c)}},{MARCH:12});
    this.down=pass(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float first;vec3 g(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return min(c,vec3(60.));}void main(){vec3 c=g(vec2(0.))*4.+g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.))+2.*(g(vec2(-1.,0.))+g(vec2(1.,0.))+g(vec2(0.,1.))+g(vec2(0.,-1.)));c/=16.;if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.35,1.6,l)*.9+.10;}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new T.Vector2()},first:{value:0}});
    this.up=pass(`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.);c+=w*texture2D(t,vUv+vec2(x,y)*px).rgb;}gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}`,{t:{value:null},b:{value:null},px:{value:new T.Vector2()},k:{value:.9}});
    this.fin=pass(`varying vec2 vUv;uniform sampler2D tC,tB,tD;uniform mat4 iVP,pVP,carM;uniform vec3 carB;uniform float blur,expo,time,vig,grain,bloom,fade,sat;uniform vec2 res;uniform vec3 tint;
vec3 agx(vec3 v){const mat3 m=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=m*v;v=clamp((log2(max(v,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.16));v=l+(v-l)*sat;const mat3 n=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return n*v;}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec3 c;float z=texture2D(tD,vUv).x;
#if BLUR>0
vec4 w=iVP*vec4(vUv*2.-1.,z*2.-1.,1.);vec3 P=w.xyz/w.w;vec3 o=(carM*vec4(P,1.)).xyz;vec3 e=abs(o)-carB;float self=max(e.x,max(e.y,e.z));vec4 q=pVP*vec4(P,1.);vec2 pv=q.xy/q.w*.5+.5;vec2 vel=(vUv-pv)*blur;float L=length(vel*res);float mx=res.x*.035;if(L>mx)vel*=mx/L;vel*=smoothstep(-.05,.25,self);
float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;c=vec3(0.);for(int i=0;i<BLUR;i++){float t=(float(i)+.5+j)/float(BLUR)-.5;c+=min(texture2D(tC,vUv+vel*t).rgb,vec3(40.));}c/=float(BLUR);
#else
c=texture2D(tC,vUv).rgb;
#endif
c+=texture2D(tB,vUv).rgb*bloom;vec2 u=vUv-.5;u.x*=res.x/res.y*.62;c*=1.-vig*smoothstep(.25,.95,length(u));c=max(c,0.)*expo*tint;c=agx(c);c=clamp(c,0.,1.);c+=(h(gl_FragCoord.xy+fract(time)*917.)-.5)*grain*(1.2-c.g);c*=fade;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`,{tC:{value:null},tB:{value:null},tD:{value:null},iVP:{value:new T.Matrix4()},pVP:{value:new T.Matrix4()},carM:{value:new T.Matrix4()},carB:{value:new T.Vector3(1.2,1.6,2.9)},blur:{value:.5},expo:{value:1},time:{value:0},vig:{value:.42},grain:{value:.022},bloom:{value:.5},fade:{value:1},sat:{value:1.25},res:{value:new T.Vector2()},tint:{value:new T.Color(1,1,1)}},{BLUR:8});
    this.glow=new T.Scene();this.glowU={uD:{value:null},uRes:{value:new T.Vector2()},cP:{value:new T.Vector3()},lP:{value:this.atm.lamp.p},lD:{value:this.atm.lamp.d},lC:{value:this.atm.lamp.c},uF:{value:0},uH:{value:0},uT:{value:7},y0:{value:0},help:{value:1},time:{value:0},uNear:{value:.1},uFar:{value:2500}};
  }
  quality(k){this.q=QUALITY[k];this.scale=this.q.scale;this.fogP.m.defines.MARCH=this.q.march;this.fogP.m.needsUpdate=true;this.fin.m.defines.BLUR=this.q.blur;this.fin.m.needsUpdate=true;this.views.forEach(v=>v.w=0)}
  resize(w,h,dpr){this.cw=w;this.ch=h;let W=w*dpr,H=h*dpr;const m=Math.min(1,this.maxH/H,3840/W);this.pw=Math.round(W*m);this.ph=Math.round(H*m);this.gl.setPixelRatio(1);this.gl.setSize(this.pw,this.ph,false)}
  tune(ms){if(!this.auto)return;this.avg+=(ms-this.avg)*.05;let s=this.scale;if(this.avg>19.5)s-=.05;else if(this.avg<17.4&&++this.calm>600)s+=.05;s=clamp(s,.6,this.q.scale);if(Math.abs(s-this.scale)>.001){this.scale=s;this.calm=0;this.avg=17.4}}
  run(p,target,x,y,w,h){const g=this.gl;g.setRenderTarget(target);if(target){}else if(w){g.setViewport(x,y,w,h);g.setScissor(x,y,w,h);g.setScissorTest(true)}g.render(p.s,cam);if(!target&&w)g.setScissorTest(false)}
  // one eye: vi = view number, rect = part of the window
  render(scene,camera,vi=0,rect=[0,0,1,1],opt={}){
    const g=this.gl,q=this.q,v=this.views[vi],a=this.atm;const X=Math.round(rect[0]*this.pw),Y=Math.round(rect[1]*this.ph),W=Math.round(rect[2]*this.pw),H=Math.round(rect[3]*this.ph);const w=Math.max(16,Math.round(W*this.scale)),h=Math.max(16,Math.round(H*this.scale));v.size(w,h,q);
    if(opt.cut)v.has=false;
    camera.updateMatrixWorld();const vp=_vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),ivp=_ivp.copy(vp).invert();
    const S=this.ssr,last=v.fog[v.i];S.uPrev.value=v.has?last.texture:this.noise;S.uSsr.value=v.has&&q.ssr?1:0;S.uPVP.value.copy(v.prev);S.uRes.value.set(w,h);S.uTime.value=this.time;S.uNear.value=camera.near;S.uFar.value=camera.far;
    g.setRenderTarget(v.scene);g.setClearColor(0x000000,1);g.clear();g.render(scene,camera);
    v.i^=1;const out=v.fog[v.i];const F=this.fogP.u;F.tC.value=v.scene.texture;F.tD.value=v.scene.depthTexture;F.iVP.value.copy(ivp);F.cP.value.setFromMatrixPosition(camera.matrixWorld);F.uF.value=a.fog;F.uH.value=a.hfog;F.uT.value=a.hTop;F.y0.value=a.y0;F.lCos.value=a.lamp.cos;F.time.value=this.time;F.flash.value=a.flash;
    const sh=a.shadow&&a.shadow.shadow.map;F.hasS.value=sh?1:0;if(sh){F.tS.value=sh.texture;F.sM.value.copy(a.shadow.shadow.matrix)}
    this.run(this.fogP,out);
    // light sources drawn after the fog, hidden softly by depth
    const G=this.glowU;G.uD.value=v.scene.depthTexture;G.uRes.value.set(w,h);G.cP.value.copy(F.cP.value);G.uF.value=a.fog;G.uH.value=a.hfog;G.uT.value=a.hTop;G.y0.value=a.y0;G.time.value=this.time;G.uNear.value=camera.near;G.uFar.value=camera.far;const ac=g.autoClear;g.autoClear=false;g.setRenderTarget(out);if(opt.glow!==false)g.render(this.glow,camera);if(opt.over)g.render(opt.over,camera);g.autoClear=ac;
    // bloom
    let src=out;const D=this.down.u;v.b.forEach((b,i)=>{D.t.value=src.texture;D.px.value.set(1/src.width,1/src.height);D.first.value=i?0:1;this.run(this.down,b[0]);src=b[0]});
    const U=this.up.u;let hi=v.b[v.b.length-1][0];for(let i=v.b.length-2;i>=0;i--){U.t.value=hi.texture;U.b.value=v.b[i][0].texture;U.px.value.set(1/hi.width,1/hi.height);this.run(this.up,v.b[i][1]);hi=v.b[i][1]}
    const f=this.fin.u;f.tC.value=out.texture;f.tB.value=hi.texture;f.tD.value=v.scene.depthTexture;f.iVP.value.copy(ivp);f.pVP.value.copy(v.has?v.prev:vp);f.blur.value=this.blurOn&&v.has&&!opt.noBlur?(opt.blur??.55):0;f.res.value.set(w,h);f.expo.value=this.bright*(opt.expo??1)*1.5;f.time.value=this.time;f.fade.value=opt.fade??1;f.vig.value=opt.vig??.42;if(opt.car)f.carM.value.copy(opt.car).invert();else f.carB.value.set(0,0,0);if(opt.car)f.carB.value.set(1.15,1.7,2.7);
    this.run(this.fin,null,X,Y,W,H);v.prev.copy(vp);v.has=true;
  }
}
const _vp=new T.Matrix4(),_ivp=new T.Matrix4();
