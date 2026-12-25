/* The surfaces of all three games. Every texture is drawn here by the graphics card when the page opens, so nothing is downloaded and everything stays sharp at 4K. */
const LAYER = { grass: 0, path: 1, sand: 2, snow: 3, cliff: 4, stone: 5, wood: 6, plaster: 7, cloth: 8, metal: 9, clay: 10, bark: 11, cobble: 12, crackle: 13 }, LAYERS = 14;
const TILE = [3.2, 2.6, 4, 5, 5, 2.4, 1.7, 2.6, .44, 1.6, 1.5, 1.4, 3, 4];             // how many world units one tile covers
const BAKE = `varying vec2 uv_; uniform float L; const float TAU=6.2831853;
float H(vec2 p,vec2 r){ p=mod(p,r); vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float N(vec2 p,vec2 r){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(H(i,r),H(i+vec2(1,0),r),f.x),mix(H(i+vec2(0,1),r),H(i+vec2(1,1),r),f.x),f.y); }
float F(vec2 u,vec2 f){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*N(u*f+float(i)*17.,f); f*=2.; a*=.5; } return s*1.03; }
vec3 V(vec2 u,vec2 f){ vec2 p=u*f,i=floor(p),q=fract(p); float a=9.,b=9.,k=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=vec2(H(i+g,f),H(i+g+51.,f)); float d=length(g+o*.8+.1-q); if(d<a){ b=a; a=d; k=H(i+g+97.,f); } else if(d<b) b=d; } return vec3(a,b,k); }
void main(){ vec2 u=uv_; float h=.5,a=.5; int l=int(L+.5);
 if(l==0){ float c=0.,t=0.; for(int i=0;i<3;i++){ float s=float(i); vec2 w=vec2(N(u*7.+s*9.,vec2(7.)),N(u*7.+s*31.,vec2(7.)))-.5; float r=N((u+w*.05)*(i==0?vec2(90,16):i==1?vec2(20,84):vec2(64,60))+s*7.,i==0?vec2(90,16):i==1?vec2(20,84):vec2(64,60)); c=max(c,r*(.75+.25*N(u*11.+s*5.,vec2(11.)))); } float cl=F(u,vec2(5.)); vec3 v=V(u,vec2(13.)); h=c*.75+cl*.35-.1; a=.18+c*.5+(cl-.5)*.75+(v.z>.9?.16*smoothstep(.22,.1,v.x):0.); }
 if(l==1){ float d=F(u,vec2(9.)); vec3 v=V(u+(F(u,vec2(6.))-.5)*.03,vec2(15.)),w=V(u,vec2(34.)); float s=step(.42,v.z)*smoothstep(.46,.2,v.x)*smoothstep(.03,.2,v.y-v.x),k=step(.5,w.z)*smoothstep(.42,.2,w.x); h=d*.4+max(s*.62,k*.3); a=.3+d*.34+s*(.14+v.z*.2)+k*.1; }
 if(l==2){ float w=F(u,vec2(3.)); float r=sin((u.y*13.+w*2.6+sin(u.x*TAU)*.35)*TAU)*.5+.5; r=pow(r,1.4); float g=N(u*260.,vec2(260.)); h=r*.55+w*.3+g*.12; a=.36+r*.16+(w-.5)*.3+g*.16; vec3 v=V(u,vec2(17.)); float q=step(.94,v.z)*smoothstep(.16,.1,v.x); h+=q*.3; a+=q*.3; }
 if(l==3){ float d=F(u,vec2(3.)),g=N(u*220.,vec2(220.)),m=F(u,vec2(24.)); h=d*.8+m*.2+g*.08; a=.42+(d-.5)*.22+(m-.5)*.16+pow(g,9.)*.4; }
 if(l==4){ float w=F(u,vec2(3.,4.))-.5; float y=u.y*9.+w*3.; float s=fract(y),b=H(vec2(floor(y),3.),vec2(9.)); float led=smoothstep(0.,.18,s)*smoothstep(1.,.72,s); vec3 v=V(u+w*.08,vec2(6.,11.)),x=V(u+w*.03,vec2(17.,23.)); float cr=smoothstep(.0,.09,v.y-v.x); float c2=smoothstep(.0,.1,x.y-x.x); float d=F(u,vec2(14.)); h=led*.42+cr*.26+c2*.1+d*.26+v.z*.12; a=.1+b*.24+cr*.16+c2*.06+d*.26+led*.1+v.z*.1; }
 if(l==5){ float d=F(u,vec2(10.)),e=F(u,vec2(3.)); float g=N(u*150.,vec2(150.)); vec3 v=V(u+(d-.5)*.07,vec2(5.)); float cr=smoothstep(.012,.05,v.y-v.x); cr=mix(1.,cr,step(.45,N(u*4.,vec2(4.)))); vec3 p=V(u,vec2(38.)); float pit=step(.8,p.z)*smoothstep(.3,.1,p.x); h=.5+(d-.5)*.55+g*.07-(1.-cr)*.42-pit*.22; a=.5+(d-.5)*.45+(e-.5)*.4+(g-.5)*.1-(1.-cr)*.34-pit*.16; }
 if(l==6){ float w=F(u,vec2(2.,5.)); vec3 k=V(u,vec2(2.,3.)); float kn=k.z>.55?smoothstep(.36,.02,k.x):0.; float g=u.y*15.+w*3.4+kn*2.2; float r=abs(fract(g)*2.-1.); float fi=N(u*vec2(9.,240.),vec2(9.,240.)),f2=N(u*vec2(4.,60.),vec2(4.,60.)); h=.35+smoothstep(0.,.5,r)*.32+fi*.2+f2*.12-kn*.2; a=.28+smoothstep(0.,.7,r)*.26+(fi-.5)*.24+(w-.5)*.4+(f2-.5)*.18+.1-kn*.3; }
 if(l==7){ float d=F(u,vec2(4.)),e=F(u,vec2(18.)); vec2 q=u+(vec2(d,e)-.5)*.06; float t=N(q*vec2(28.,9.),vec2(28.,9.)); vec3 v=V(u+(e-.5)*.05,vec2(4.)); float cr=mix(1.,smoothstep(.006,.03,v.y-v.x),step(.66,N(u*3.+4.,vec2(3.)))); h=.45+e*.26+t*.2-(1.-cr)*.25; a=.5+(d-.5)*.42+(e-.5)*.2+(t-.5)*.1-(1.-cr)*.2; }
 if(l==8){ vec2 p=u*22.; vec2 c=floor(p),f=fract(p)-.5; float o=mod(c.x+c.y,2.); float y=o<.5?f.x:f.y,x=o<.5?f.y:f.x; float th=sqrt(max(0.,1.-y*y*3.6))*(.72+.28*cos(x*3.14)); float fz=N(u*180.,vec2(180.)); h=th*.75+fz*.16; a=.26+th*.3+(H(c,vec2(22.))-.5)*.12+(fz-.5)*.14; }
 if(l==9){ float d=F(u,vec2(6.)),s=N(u*vec2(5.,300.),vec2(5.,300.)),t=N(u*vec2(160.,7.)+3.,vec2(160.,7.)); vec3 v=V(u,vec2(9.)); float dn=step(.72,v.z)*smoothstep(.4,.05,v.x); h=.5+(d-.5)*.3+(s-.5)*.12+(t-.5)*.06-dn*.2; a=.5+(d-.5)*.4+(s-.5)*.2+(t-.5)*.14-dn*.06; }
 if(l==10){ float d=F(u,vec2(6.)),e=F(u,vec2(30.)); h=.5+(d-.5)*.35+(e-.5)*.3; a=.5+(d-.5)*.2+(e-.5)*.14; }
 if(l==11){ float w=F(u,vec2(4.,3.))-.5; float r=abs(N((u+w*.06)*vec2(5.,22.),vec2(5.,22.))*2.-1.); float f=F(u,vec2(8.,40.)); h=smoothstep(0.,.55,r)*.6+f*.36; a=.12+smoothstep(0.,.5,r)*.38+f*.34; }
 if(l==12){ vec2 p=u*vec2(9.,11.); p.x+=.5*mod(floor(p.y),2.); vec2 r=vec2(9.,12.); vec3 v=V(u+(F(u,vec2(5.))-.5)*.02,vec2(9.)); float e=smoothstep(.03,.2,v.y-v.x),dm=smoothstep(.62,.1,v.x); float d=F(u,vec2(20.)); h=e*(.4+dm*.4)+d*.18; a=.12+e*(.24+v.z*.26)+d*.24; }
 if(l==13){ float w=F(u,vec2(5.)); vec3 v=V(u+(w-.5)*.05,vec2(6.)),x=V(u+(w-.5)*.03,vec2(19.)); float c=smoothstep(.0,.07,v.y-v.x),k=smoothstep(.0,.08,x.y-x.x); float d=F(u,vec2(16.)); h=c*.5+k*.14+d*.26+v.z*.1; a=.14+c*.28+k*.07+d*.24+v.z*.2; }
 gl_FragColor=vec4(h,clamp(a,0.,1.),0.,1.); }`;
const BAKE2 = `varying vec2 uv_; uniform sampler2D t; uniform float px,k; void main(){ vec2 e=vec2(px,0.); float h=texture2D(t,uv_).r; float x=texture2D(t,fract(uv_+e)).r-texture2D(t,fract(uv_-e)).r,y=texture2D(t,fract(uv_+e.yx)).r-texture2D(t,fract(uv_-e.yx)).r; float m=0.; for(int i=0;i<8;i++){ float a=float(i)*.785; m+=texture2D(t,fract(uv_+vec2(cos(a),sin(a))*px*7.)).r; } float ao=clamp(1.+(h-m/8.)*2.2,0.,1.); vec2 n=vec2(-x,-y)*k; n/=sqrt(1.+dot(n,n)); gl_FragColor=vec4(n*.5+.5,ao,texture2D(t,uv_).g); }`;
const RELIEF = [7, 9, 6, 4, 14, 8, 5, 5, 3.4, 4, 3, 8, 12, 12];
G.bakeSurfaces = () => {
  const N = G.texSize = window.TEST ? 512 : matchMedia('(pointer:coarse)').matches ? 512 : 1024, r = G.r, all = new Uint8Array(N * N * 4 * LAYERS), M = (f, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: QUAD, fragmentShader: f, depthTest: false, depthWrite: false });
  const o = { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, a = new THREE.WebGLRenderTarget(N, N, { ...o, type: THREE.HalfFloatType }), b = new THREE.WebGLRenderTarget(N, N, o), m1 = M(BAKE, { L: { value: 0 } }), m2 = M(BAKE2, { t: { value: a.texture }, px: { value: 1 / N }, k: { value: 1 } }), part = new Uint8Array(N * N * 4);
  for (let l = 0; l < LAYERS; l++) { m1.uniforms.L.value = l; m2.uniforms.k.value = RELIEF[l] * N / 1024 * .8; G.pass(m1, a); G.pass(m2, b); r.readRenderTargetPixels(b, 0, 0, N, N, part); all.set(part, l * N * N * 4); }
  r.setRenderTarget(null); a.dispose(); b.dispose(); const T = new THREE.DataArrayTexture(all, N, N, LAYERS); T.format = THREE.RGBAFormat; T.type = THREE.UnsignedByteType; T.wrapS = T.wrapT = THREE.RepeatWrapping; T.minFilter = THREE.LinearMipmapLinearFilter; T.magFilter = THREE.LinearFilter; T.generateMipmaps = true; T.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); T.needsUpdate = true; G.uni.detT.value = T;
};
G.uni.detT = { value: null }; G.uni.wind = { value: 1 };

/* shared shader pieces */
const BUMP = `uniform highp sampler2DArray detT;
vec3 bumpBy(vec3 n,vec3 pos,vec2 uv,vec2 nm){ vec3 a=dFdx(pos),b=dFdy(pos); vec2 s=dFdx(uv),t=dFdy(uv); vec3 q1=cross(b,n),q0=cross(n,a); vec3 T=q1*s.x+q0*t.x,B=q1*s.y+q0*t.y; float d=max(dot(T,T),dot(B,B)); float k=d>0.?inversesqrt(d):0.; return normalize(n+(T*nm.x+B*nm.y)*k); }`;
/* painted shapes: each triangle knows which surface it is made of */
const skin = (m, { stone = 0, amt = 1, extra = '' } = {}) => { m.onBeforeCompile = s => { Object.assign(s.uniforms, { rimC: G.uni.rim, rimI: G.uni.rimI, time: G.uni.time, detT: G.uni.detT });
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 tuv; varying vec3 vT; varying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT=tuv; vUp=position.y;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 rimC; uniform float rimI,time; varying vec3 vT; varying float vUp; vec4 dt; float dK;\n${BUMP}`)
    .replace('#include <color_fragment>', `#include <color_fragment>\nfloat ly=floor(vT.z+.5); ${stone ? `if(ly==${LAYER.clay}.||ly==${LAYER.plaster}.) ly=${LAYER.stone}.; if(ly==${LAYER.wood}.) ly=${LAYER.stone}.;` : ''} dt=texture(detT,vec3(vT.xy,ly)); dK=(ly==${LAYER.clay}.?.35:ly==${LAYER.cloth}.?.5:1.)*${amt.toFixed(2)}; diffuseColor.rgb*=mix(1.,(.58+.84*dt.a)*(.62+.38*dt.b),dK);`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=bumpBy(normal,-vViewPosition,vT.xy,(dt.xy*2.-1.)*dK*1.15);')
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(.55-dt.a)*.3*dK,.08,1.);')
    .replace('#include <opaque_fragment>', `float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.); outgoingLight+=rimC*diffuseColor.rgb*rm*rimI*1.5+rimC*rm*rimI*.08; ${extra}\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'skin' + stone + amt + extra; return m; };
const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
const MAT = {
  clay: skin(std({ roughness: .8, metalness: 0, envMapIntensity: .55 })), shiny: skin(std({ roughness: .3, metalness: .55, envMapIntensity: 1.5 }), { amt: .8 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), ghost: skin(std({ roughness: .22, transparent: true, opacity: .8, envMapIntensity: 1.3 }), { amt: .3 }), stone: skin(std({ roughness: .86, envMapIntensity: .5 }), { stone: 1 }),
  leaf: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })
};
MAT.leaf.onBeforeCompile = s => { s.uniforms.time = G.uni.time; s.uniforms.sunC = G.uni.sunC; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float time; varying float vLt;').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;
#else
vec3 ip=vec3(0.);
#endif
float sw=max(0.,position.y); transformed.x+=(sin(time*1.1+ip.x*.6+ip.z*.4)*.035+sin(time*2.7+position.x*6.+position.z*5.+ip.x)*.022)*sw; transformed.z+=cos(time*1.3+ip.z*.7+position.x*4.)*.025*sw; vLt=.0;`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 sunC;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*sunC*.14;\n#include <opaque_fragment>'); };

/* the ground: four soft surfaces blended by height, with rock on the slopes and a road worn through */
const groundMat = (road, o = {}) => { const m = std({ roughness: .94, envMapIntensity: .35 }); m.onBeforeCompile = s => { s.uniforms.detT = G.uni.detT; s.uniforms.roadC = m.userData.road = { value: C(m.userData.want || o.color || '#c9a06c') };
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 sf; attribute vec2 sr; varying vec4 vS; varying vec2 vR; varying vec3 wp,wn;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvS=sf; vR=sr; wp=(modelMatrix*vec4(transformed,1.)).xyz; wn=normalize(mat3(modelMatrix)*objectNormal);');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 roadC; varying vec4 vS; varying vec2 vR; varying vec3 wp,wn; ${BUMP}\nfloat q2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float qn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(q2(i),q2(i+vec2(1,0)),f.x),mix(q2(i+vec2(0,1)),q2(i+vec2(1,1)),f.x),f.y);}
vec4 gA; vec2 gU; vec2 gN; float gRough;
vec4 tx(float l,float s,vec2 u,vec2 dx,vec2 dy){ return textureGrad(detT,vec3(u/s,l),dx/s,dy/s); }`)
   .replace('#include <color_fragment>', `#include <color_fragment>
 vec2 U=wp.xz,X=dFdx(U),Y=dFdy(U); float mac=qn(U*.23)*.6+qn(U*.71+9.)*.4; vec4 w=vS; vec4 a=vec4(0.); vec4 A=vec4(.5),B=A,D=A,E=A;
 if(vS.x>.01) A=tx(${LAYER.grass}.,3.2,U,X,Y); if(vS.y>.01) B=tx(${LAYER.sand}.,4.,U,X,Y); if(vS.z>.01) D=tx(${LAYER.snow}.,5.,U,X,Y); if(vS.w>.01) E=tx(${LAYER.crackle}.,4.,U,X,Y);
 vec4 hh=vec4(A.a,B.a,D.a,E.a)*.5+vS*1.6; hh*=step(.01,vS); float mx=max(max(hh.x,hh.y),max(hh.z,hh.w))-.3; vec4 k=max(hh-mx,0.); k/=dot(k,vec4(1.)); vec4 g=A*k.x+B*k.y+D*k.z+E*k.w; vec3 col=diffuseColor.rgb*(.82+.36*mac);
 vec3 tint=mix(vec3(1.),mix(vec3(.86,1.,.74),vec3(1.16,1.05,.8),qn(U*.9+3.)),k.x*.75); col*=tint; float amtG=.62+.5*k.x; col*=mix(1.,.42+1.16*g.a,min(1.,amtG))*(.7+.3*g.b); gRough=mix(.95,.62,k.z); vec2 nm=(g.xy*2.-1.)*vec2(1.); vec2 uvN=U;
 float rk=smoothstep(.12,.55,vR.x+(g.a-.5)*.35); if(rk>.01){ vec3 an=abs(wn); bool xx=an.x>an.z; vec2 V0=xx?wp.zy:wp.xy; V0.x+=V0.y*.13; vec2 dX=dFdx(V0),dY=dFdy(V0); if(an.y>.86){ V0=U; dX=X; dY=Y; } vec4 R0=tx(${LAYER.cliff}.,5.,V0,dX,dY),R1=tx(${LAYER.cliff}.,1.7,V0+3.,dX,dY); float ra=R0.a*.7+R1.a*.3; float gr=smoothstep(.62,.82,an.y+(R0.a-.5)*.3); vec3 rc=diffuseColor.rgb*(.36+1.26*ra)*(.6+.4*R0.b)*(.86+.3*mac); rk*=1.-gr*.75; col=mix(col,rc,rk); nm=mix(nm,(R0.xy*2.-1.)*1.5+(R1.xy*2.-1.)*.6,rk); if(rk>.5) uvN=V0; gRough=mix(gRough,.88,rk); }
 float rd=vR.y+(qn(U*2.6)-.5)*.34+(g.a-.5)*.22; float rw=smoothstep(.42,.62,rd); if(rw>.005){ vec4 P=tx(${(LAYER[road])}.,${TILE[LAYER[road]].toFixed(1)},U,X,Y); vec3 pc=mix(mix(roadC,diffuseColor.rgb*1.15,.42*(1.-vS.x)*(1.-vS.z)),vec3(.36,.34,.4),vS.z*.8)*(.4+1.2*P.a)*(.62+.38*P.b)*(.86+.28*mac); col=mix(col,pc,rw); col*=1.-.32*smoothstep(.34,.5,rd)*(1.-smoothstep(.5,.66,rd)); nm=mix(nm,(P.xy*2.-1.)*1.2,rw); gRough=mix(gRough,.86,rw); }
 diffuseColor.rgb=col; gN=nm; gU=uvN;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=gRough;').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=bumpBy(normal,-vViewPosition,gU,gN*1.25);'); }; m.customProgramCacheKey = () => 'ground' + road; return m; };
MAT.ground = groundMat('path'); MAT.paved = groundMat('cobble', { color: '#cdb89a' });

/* fills in the ground's surface weights. pick(x, z, y) returns [grass, sand, snow, stone, rock, road] */
function groundSkin(g, pick) { const p = g.attributes.position, a = new Float32Array(p.count * 4), b = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const v = pick(p.getX(i), p.getZ(i), p.getY(i)); a.set(v.slice(0, 4), i * 4); b[i * 2] = v[4]; b[i * 2 + 1] = v[5]; } g.setAttribute('sf', new THREE.BufferAttribute(a, 4)); g.setAttribute('sr', new THREE.BufferAttribute(b, 2)); }

/* what is a shape made of? worked out from its colour and form unless the mold says so */
const HSL = { h: 0, s: 0, l: 0 };
function madeOf(shape, col, kind, say) { if (say) return LAYER[say]; if (kind === 'shiny') return LAYER.metal; if (kind === 'ghost') return LAYER.clay; col.getHSL(HSL, THREE.SRGBColorSpace); const { h, s, l } = HSL, brown = h > .025 && h < .125 && s > .16 && s < .74 && l > .1 && l < .66;
  if (shape === 'rock') return LAYER.cliff; if (brown && ['box', 'slab', 'brick', 'cyl', 'prism'].includes(shape)) return LAYER.wood; if (['slab', 'box', 'brick', 'prism'].includes(shape)) return LAYER.plaster; if (shape === 'taper' || (shape === 'pill' && l < .9)) return LAYER.cloth; return LAYER.clay; }

/* leaves: hundreds of little folded blades around a dark heart, lit as one soft mass */
function leafGeo(list) { let n = 0; for (const b of list) n += b.n * 2; const P = new Float32Array(n * 9), N = new Float32Array(n * 9), K = new Float32Array(n * 9); let o = 0; const d = new V3(), t = new V3(), u = new V3(), c = new V3(), q = new V3(), k = C('#000'), e = new V3();
  for (const b of list) { const R = rng(Math.round(b.p[0] * 971 + b.p[1] * 577 + b.p[2] * 313) + b.n); for (let i = 0; i < b.n; i++) { const y = 1 - 2 * (i + .5) / b.n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + R() * .5; d.set(Math.cos(a) * r, y, Math.sin(a) * r); const w = .72 + R() * .36; c.set(b.p[0] + d.x * b.s[0] / 2 * w, b.p[1] + d.y * b.s[1] / 2 * w, b.p[2] + d.z * b.s[2] / 2 * w); t.set(R() - .5, R() - .5, R() - .5).cross(d).normalize(); u.copy(d).multiplyScalar(.25 + R() * .5).add(q.crossVectors(d, t)).normalize(); if (b.droop) u.set(d.x * .5, -1, d.z * .5).normalize(), t.set(-d.z, 0, d.x).normalize(); const L = b.size * (.7 + R() * .6), S = L * (b.thin || .36);
      const A = [c.x - u.x * L, c.y - u.y * L, c.z - u.z * L], B = [c.x + t.x * S, c.y + t.y * S, c.z + t.z * S], D = [c.x - t.x * S, c.y - t.y * S, c.z - t.z * S], E = [c.x + u.x * L, c.y + u.y * L, c.z + u.z * L]; P.set([...A, ...B, ...E, ...A, ...E, ...D], o * 3); e.copy(d); e.y += .35; e.normalize(); k.copy(b.c).offsetHSL((R() - .5) * .035, (R() - .5) * .1, (R() - .5) * .1 + d.y * .05 + (w - .9) * .2); for (let j = 0; j < 6; j++) { N.set([e.x, e.y, e.z], (o + j) * 3); K.set([k.r, k.g, k.b], (o + j) * 3); } o += 6; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); return g; }
/* which ground each region is made of: grass, sand, snow, cracked stone */
const SURF = { meadow: [1, 0, 0, 0], fen: [1, 0, 0, 0], snow: [0, 0, 1, 0], glass: [0, .12, 0, .88], tower: [.34, 0, 0, .66], shore: [0, 1, 0, 0], coral: [0, .92, 0, .08], wrecks: [.08, .92, 0, 0], deep: [0, .3, 0, .7], edge: [0, .1, 0, .9] };
const surfMix = bw => { const o = [0, 0, 0, 0]; for (const k in bw) { const s = SURF[k] || SURF.meadow; for (let i = 0; i < 4; i++) o[i] += s[i] * bw[k]; } return o; };
const slopeAt = (W, x, z, e = .5) => Math.abs(W.y(x + e, z) - W.y(x - e, z)) + Math.abs(W.y(x, z + e) - W.y(x, z - e));
const softly = (f, x, z, e = .28) => (f(x, z) + f(x + e, z) + f(x - e, z) + f(x, z + e) + f(x, z - e)) / 5;
