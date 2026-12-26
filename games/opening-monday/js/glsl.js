// Shared shading code. Produced by Jack Orville Rose Jr
import * as T from '../vendor/three.js';
export const U={
  uSunDir:{value:new T.Vector3(.5,.6,.3)},uSunCol:{value:new T.Vector3(1,1,1)},uAmbU:{value:new T.Vector3(.3,.4,.6)},uAmbS:{value:new T.Vector3(.4,.4,.4)},uAmbA:{value:new T.Vector3(.3,.35,.45)},uAmbG:{value:new T.Vector3(.1,.09,.07)},
  uFogA:{value:new T.Vector3(.5,.6,.75)},uFogS:{value:new T.Vector3(1,.8,.6)},uFogP:{value:new T.Vector4(.00012,.012,0,0)},uFogV:{value:new T.Vector4(0,.05,0,0)},
  uSh0:{value:null},uSh1:{value:null},uSh2:{value:null},uShM:{value:[new T.Matrix4(),new T.Matrix4(),new T.Matrix4()]},uShR:{value:new T.Vector4(16,64,240,1/2048)},
  uCam:{value:new T.Vector3()},uTime:{value:0},uWind:{value:new T.Vector4(1,0,.4,0)},uWet:{value:0},uSnow:{value:0},uCloud:{value:new T.Vector4(0,0,.3,0)},
  uNoise:{value:null},uTan:{value:.7},uLeaf:{value:null},uBark:{value:null},uBarkN:{value:null},uShad:{value:1},uDay:{value:0},uUnder:{value:new T.Vector3(1,1,1)},uNear:{value:0}
};
export const COMMON=/*glsl*/`
precision highp float;precision highp int;precision highp sampler2DShadow;precision highp sampler2DArray;
uniform vec3 uSunDir,uSunCol,uAmbU,uAmbS,uAmbA,uAmbG,uFogA,uFogS,uCam;uniform vec4 uFogP,uFogV,uShR,uWind,uCloud;uniform float uTime,uWet,uSnow,uShad,uDay,uNear;uniform sampler2D uNoise;
#define sat(x) clamp(x,0.,1.)
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 h32(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
`;
export const WIND=/*glsl*/`
vec3 sway(vec3 wp,float flex,float ph){float t=uTime;vec2 d=uWind.xy;float g=texture(uNoise,wp.xz*.0035-d*t*.022).r;float s=uWind.z*(.35+1.3*g*g);
 float a=sin(t*1.7+ph*6.28+dot(wp.xz,d)*.35),b=sin(t*4.1+ph*17.+wp.y*1.3);return vec3(d.x,0.,d.y)*flex*s*(.45+.4*a+.12*b)+vec3(-d.y,0.,d.x)*flex*s*.18*b;}
`;
export const LIGHT=/*glsl*/`
uniform sampler2DShadow uSh0,uSh1,uSh2;uniform mat4 uShM[3];
float shTap(sampler2DShadow s,vec3 p,float r,float rot){float o=0.;float c=cos(rot),n=sin(rot);mat2 m=mat2(c,n,-n,c);
 o+=texture(s,vec3(p.xy+m*vec2(-.94,-.40)*r,p.z));o+=texture(s,vec3(p.xy+m*vec2(.95,-.77)*r,p.z));o+=texture(s,vec3(p.xy+m*vec2(-.09,-.93)*r,p.z));o+=texture(s,vec3(p.xy+m*vec2(.34,.29)*r,p.z));o+=texture(s,vec3(p.xy+m*vec2(-.42,.85)*r,p.z));return o*.2;}
float shadowAt(vec3 wp,vec3 n){if(uShad<.5)return 1.;float d=distance(wp,uCam);float rot=h12(gl_FragCoord.xy)*6.28;float r=1.;vec3 q;
 vec3 o=n*.02+uSunDir*.02;
 if(d<uShR.x*.86){q=(uShM[0]*vec4(wp+o,1.)).xyz;r=shTap(uSh0,q,uShR.w*1.5,rot);}
 else if(d<uShR.y*.9){q=(uShM[1]*vec4(wp+o*4.,1.)).xyz;r=shTap(uSh1,q,uShR.w*1.4,rot);}
 else if(d<uShR.z*.95){q=(uShM[2]*vec4(wp+o*14.,1.)).xyz;r=mix(shTap(uSh2,q,uShR.w*1.3,rot),1.,smoothstep(uShR.z*.8,uShR.z*.95,d));}
 return r;}
float cloudShade(vec3 wp){vec2 p=wp.xz+uSunDir.xz/max(uSunDir.y,.12)*-900.;float n=texture(uNoise,p*.00021+uCloud.xy).r*.65+texture(uNoise,p*.0007+uCloud.xy*2.3).g*.35;return mix(1.,smoothstep(uCloud.z+.16,uCloud.z-.10,n)*.82+.18,uCloud.w);}
vec3 ambient(vec3 n){float s=dot(normalize(n.xz+1e-4),normalize(uSunDir.xz+1e-4))*length(n.xz);float u=n.y*.5+.5;vec3 h=mix(uAmbA,uAmbS,s*.5+.5);vec3 c=mix(h,uAmbU,sat(n.y)*sat(n.y)*.75+.0);return mix(uAmbG,c,smoothstep(.12,.62,u));}
float D_GGX(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.1416*d*d);}
float V_S(float nv,float nl,float a){float k=a*.5+.001;return .25/((nv*(1.-k)+k)*(nl*(1.-k)+k));}
struct Surf{vec3 alb;vec3 n;float rough;float ao;float trans;float spec;};
vec3 shade(Surf s,vec3 wp,vec3 v,float sh){vec3 l=uSunDir;float nl=dot(s.n,l),nv=max(dot(s.n,v),.02);vec3 h=normalize(l+v);float nh=max(dot(s.n,h),0.);float f=pow(1.-max(dot(v,h),0.),5.);
 vec3 sun=uSunCol*sh;float a=s.rough*s.rough;float F=mix(.04,1.,f)*s.spec;vec3 c=s.alb*max(nl,0.)*sun*(1.-F)+min(D_GGX(nh,a)*V_S(nv,max(nl,0.),a),30.)*F*max(nl,0.)*sun;
 if(s.trans>0.){float w=sat(-nl*.55+.45)*.55+pow(sat(dot(-v,l)),6.)*1.1;c+=s.alb*vec3(1.15,1.05,.55)*sun*w*s.trans;}
 vec3 amb=ambient(s.n)*s.ao;c+=s.alb*amb;vec3 r=reflect(-v,s.n);float fr=.04+(max(1.-s.rough,.04)-.04)*pow(1.-nv,5.);c+=ambient(r)*fr*s.spec*s.ao*mix(1.,.35,s.rough);return c;}
`;
export const FOG=/*glsl*/`
vec3 fogInscat(vec3 rd){float m=max(dot(rd,uSunDir),0.);return mix(uFogA,uFogS,.18*m+.55*pow(m,6.)+.35*pow(m,28.));}
vec3 applyFog(vec3 c,vec3 wp){vec3 d=wp-uCam;float L=length(d);vec3 rd=d/max(L,1e-3);
 float hz=exp(-max(uCam.y-uFogP.z,-200.)*uFogP.y);float k=uFogP.y*d.y;float I=abs(k)>1e-3?(1.-exp(-k))/k:1.;float od=uFogP.x*hz*L*I;
 float vz=exp(-max(uCam.y-uFogV.z,-60.)*uFogV.y);k=uFogV.y*d.y;I=abs(k)>1e-3?(1.-exp(-clamp(k,-30.,30.)))/k:1.;float ov=uFogV.x*min(vz,8.)*L*min(I,60.);
 vec3 ext=exp(-od*vec3(.72,1.,1.42))*exp(-min(ov,20.));vec3 ins=fogInscat(rd);return c*ext+ins*(1.-ext)*mix(vec3(1),vec3(.96,1.,1.05),.5);}
`;
export function mat(o){const m=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:Object.assign({},U,o.uniforms||{}),defines:o.defines||{},vertexShader:COMMON+(o.vs),fragmentShader:COMMON+(o.fs),side:o.side??T.FrontSide,transparent:!!o.transparent,depthWrite:o.depthWrite??true,depthTest:o.depthTest??true,blending:o.blending??(o.transparent?T.NormalBlending:T.NoBlending)});m.alphaToCoverage=!!o.a2c;if(o.side===undefined)m.side=T.FrontSide;m.toneMapped=false;return m;}
export const depthFS=/*glsl*/`out vec4 o;void main(){o=vec4(1);}`;
