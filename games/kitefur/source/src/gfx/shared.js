// Uniforms and shader code that every surface in the game shares: sky colour, fog, season, tide, wind.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) }), C = c => ({ value: new THREE.Color(c) }), F = v => ({ value: v });
export const U = {
  uTime: F(0), uSunDir: V(0, 1, 0), uSunCol: C('#fff'), uZen: C('#48f'), uHor: C('#cdf'), uGnd: C('#786'), uFog: F(.002), uStars: F(0), uCloud: F(.4), uAurora: F(0), uFogBase: F(0),
  uSnow: F(0), uWater: F(-20), uWaterDry: F(0), uIce: F(0), uNight: F(0), uSea: F(0), uPlayer: V(), uHeight: { value: null }, uCtl: { value: null }, uTexA: { value: null }, uTexB: { value: null }, uAwake: F(0), uGrow: F(1), uEmber: F(0), uPools: F(0), uLampT: F(1)
};
export const NOISE = /* glsl */`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec2 p){float a=.5,t=0.;for(int i=0;i<5;i++){t+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return t;}
`;
export const SKY = /* glsl */`
uniform vec3 uSunDir,uSunCol,uZen,uHor,uGnd;uniform float uFog,uFogBase,uTime,uSnow,uWater,uNight;
vec3 skyBase(vec3 d){
  float y=max(d.y,0.),s=max(dot(d,uSunDir),0.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));
  float low=1.-smoothstep(0.,.55,y);
  c+=uSunCol*(pow(s,7.)*.085*low+pow(s,48.)*.16)*(1.-.6*uNight);
  c=mix(c,uHor*.82+uGnd*.12,smoothstep(0.,-.16,d.y));
  return c;
}
vec3 airlight(vec3 col,vec3 wp,vec3 cam){
  vec3 v=wp-cam;float dist=length(v);vec3 d=v/max(dist,.001);
  float hA=max(cam.y-uFogBase,0.),hB=max(wp.y-uFogBase,0.),hm=exp(-min(hA,hB)*.022)*.55+exp(-max(hA,hB)*.022)*.45;
  float f=1.-exp(-pow(dist*uFog,1.25)*(.35+.9*hm));
  return mix(col,skyBase(normalize(vec3(d.x,max(d.y,.015)+.03,d.z))),clamp(f,0.,1.));
}
`;
// Every built-in material picks up the same air
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vAir;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\nvAir=cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz;\n#endif';
THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG\nvarying vec3 vAir;\n${SKY}\n#endif`;
THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\ngl_FragColor.rgb=airlight(gl_FragColor.rgb,vAir,cameraPosition);\n#endif';
export const share = sh => { for (const k in U) sh.uniforms[k] = U[k]; };
export function tune(mat, key, f) { mat.onBeforeCompile = sh => { share(sh); f && f(sh); }; mat.customProgramCacheKey = () => key; return mat; }
export const rep = (s, a, b) => { if (!s.includes(a)) console.error('shader hook missing: ' + a); return s.replace(a, b); };

// Texture-array lookups. A holds colour detail and height, B holds normal, roughness and hollow shade.
export const TEX = /* glsl */`
uniform mediump sampler2DArray uTexA,uTexB;
struct Surf{vec3 c;float h;vec2 n;float r;float o;};
Surf tx(vec2 uv,float l){vec4 a=texture(uTexA,vec3(uv,l)),b=texture(uTexB,vec3(uv,l));Surf s;s.c=a.rgb*a.rgb*4.;s.h=a.a;s.n=b.xy*2.-1.;s.r=b.z;s.o=b.w;return s;}
Surf mixS(Surf a,Surf b,float t){Surf s;s.c=mix(a.c,b.c,t);s.h=mix(a.h,b.h,t);s.n=mix(a.n,b.n,t);s.r=mix(a.r,b.r,t);s.o=mix(a.o,b.o,t);return s;}
float hb(float w,float ha,float hb_){return smoothstep(0.,1.,clamp((w*1.6-.3)+(hb_-ha)*.9*(1.-abs(w*2.-1.)),0.,1.));}
// three-way projection for rounded, natural shapes
void tri(vec3 p,vec3 n,float l,float k,out Surf s,out vec3 wn){
  vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;
  Surf x=tx(p.zy*k,l),y=tx(p.xz*k,l),z=tx(p.xy*k,l);
  s.c=x.c*w.x+y.c*w.y+z.c*w.z;s.h=x.h*w.x+y.h*w.y+z.h*w.z;s.r=x.r*w.x+y.r*w.y+z.r*w.z;s.o=x.o*w.x+y.o*w.y+z.o*w.z;s.n=vec2(0.);
  vec3 nx=vec3(x.n+n.zy,n.x),ny=vec3(y.n+n.xz,n.y),nz=vec3(z.n+n.xy,n.z);
  wn=normalize(nx.zyx*w.x+ny.xzy*w.y+nz.xyz*w.z);
}
`;
export const LAYERS = ['turf', 'litter', 'strata', 'sand', 'cobble', 'snow', 'gravel', 'basalt', 'lime', 'reef', 'brick', 'plaster', 'plank', 'slate', 'bark', 'brass', 'weave', 'ice', 'moss', 'wood'];
export const L = Object.fromEntries(LAYERS.map((n, i) => [n, i]));
