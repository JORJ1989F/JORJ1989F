// Shared shader pieces. Produced by Jack Orville Rose Jr
export const NOISE = /* glsl */`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm3(vec2 p){ float s=0.,a=.5; for(int i=0;i<3;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.875; }
float fbm5(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s/.97; }`;
export const ENV = /* glsl */`
uniform sampler2D uEnv; uniform float uEnvGain; uniform vec3 uSunDir, uSunCol, uBack;
vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.0-min(c,vec3(.975))); }
vec3 envAt(vec3 d,float lod){ vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5, asin(clamp(d.y,-1.,1.))/3.14159265+.5); return dec(textureLod(uEnv,uv,lod).rgb)*uEnvGain; }`;
export const AGX = /* glsl */`
vec3 agxCurve(vec3 x){ vec3 x2=x*x, x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 agx(vec3 v){ const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
 v=M*max(v,0.); v=clamp((log2(max(v,1e-6))+12.47393)/(4.026069+12.47393),0.,1.); v=agxCurve(v); float l=dot(v,vec3(.2126,.7152,.0722)); v=l+1.34*(pow(v,vec3(1.24))*1.04-l); return clamp(I*v,0.,1.); }`;
