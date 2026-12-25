// Cathedral of Light - surfaces. Produced by Jack Orville Rose Jr
import * as THREE from 'three';
const TL = new THREE.TextureLoader(); export const TEX = {};
export async function loadTextures(aniso = 8) {
  const names = ['ashlar_c','ashlar_n','floor_c','floor_n','carved_c','carved_n','crypt_c','crypt_n','oak_c','oak_n','metal','glass','noise'];
  await Promise.all(names.map(async n => { const t = await TL.loadAsync(`./tex/${n}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (n.endsWith('_c')) t.colorSpace = THREE.SRGBColorSpace; TEX[n] = t; }));
  const M = MAT, S = THREE.MeshStandardMaterial;
  M.ashlar = new S({ map:TEX.ashlar_c, normalMap:TEX.ashlar_n, roughness:.88, normalScale:new THREE.Vector2(1.1, 1.1) });
  M.floor = new S({ map:TEX.floor_c, normalMap:TEX.floor_n, roughness:.42, normalScale:new THREE.Vector2(.6, .6) });
  M.carved = new S({ map:TEX.carved_c, normalMap:TEX.carved_n, roughness:.82, normalScale:new THREE.Vector2(1, 1) });
  M.crypt = new S({ map:TEX.crypt_c, normalMap:TEX.crypt_n, roughness:.92, normalScale:new THREE.Vector2(1.3, 1.3) });
  M.oak = new S({ color:0xc9bfae, map:TEX.oak_c, normalMap:TEX.oak_n, roughness:.58 });
  M.brass = new S({ color:0xd8a24a, metalness:1, roughness:1, roughnessMap:TEX.metal, envMapIntensity:1.3 }); M.iron = new S({ color:0x3a3c42, metalness:.9, roughness:1.6, roughnessMap:TEX.metal }); M.lead = new S({ color:0x4b4f58, metalness:.85, roughness:1.35, roughnessMap:TEX.metal });
  M.steel = new S({ color:0xcfd3da, metalness:1, roughness:.7, roughnessMap:TEX.metal, envMapIntensity:1.3 }); M.gold = new S({ color:0xffc65a, metalness:1, roughness:.55, roughnessMap:TEX.metal, envMapIntensity:1.5 });
  M.cloth = new S({ color:0x7a1f2a, roughness:.95, side:THREE.DoubleSide }); M.cloth2 = new S({ color:0x24386e, roughness:.95, side:THREE.DoubleSide }); M.leaf = new S({ color:0x4c6a2c, roughness:.75, side:THREE.DoubleSide }); M.vine = new S({ color:0x4a3a24, roughness:.9 }); M.petal = new S({ color:0xe58aa2, roughness:.7 }); M.petal2 = new S({ color:0xf4e6d2, roughness:.7 }); M.snow = new S({ color:0xe6eefc, roughness:.8 }); M.wax = new S({ color:0xf3e3c0, roughness:.5, emissive:0x3a1c08, emissiveIntensity:1.2 }); M.rope = new S({ color:0xb39263, roughness:.95 }); M.dark = new S({ color:0x08090d, roughness:.95 }); M.water = new S({ color:0x0b1216, roughness:.06, metalness:.1 });
  for (const k in M) M[k].name = k;
}
export const MAT = {};
export const lamp = (c, i = 4) => new THREE.MeshStandardMaterial({ color:0x111111, emissive:c, emissiveIntensity:i, roughness:.4 });
const v3 = THREE.Vector3;
// one set of light values shared by all glass
export const G = {
  tGlass:{ value:null }, tBack:{ value:null }, tEnv:{ value:null }, res:{ value:new THREE.Vector2(1, 1) }, time:{ value:0 }, back:{ value:new THREE.Color(1, .9, .7) }, backK:{ value:1 }, key:{ value:new v3(.3, .8, .55).normalize() }, keyC:{ value:new THREE.Color(1, .9, .75) }, envK:{ value:1 },
  balls:{ value:Array.from({ length:6 }, () => new THREE.Vector4(0, -99, 0, 0)) }, ballC:{ value:new THREE.Color(1, .93, .8) }, last:{ value:0 }, dark:{ value:0 }, party:{ value:0 }, cb:{ value:0 }, tone:{ value:-1 }, wave:{ value:new THREE.Vector4(0, 0, 99, 0) }, motif:{ value:0 },
};
export const GLSL = `
uniform sampler2D tGlass,tBack; uniform samplerCube tEnv; uniform vec2 res; uniform float time,backK,envK,last,dark,party,cb,tone; uniform vec3 back,key,keyC,ballC; uniform vec4 balls[6]; uniform vec4 wave; uniform float motif;
vec3 envS(vec3 r,float lod){ return textureLod(tEnv,vec3(-r.x,r.yz),lod).rgb*envK; }
float ballGlow(vec3 p){ float g=0.; for(int i=0;i<6;i++){ if(balls[i].w>0.){ vec3 d=p-balls[i].xyz; g+=balls[i].w/(1.+dot(d,d)*2.2);} } return g; }
float h1(float n){ return fract(sin(n)*43758.5453); }
`;
export function glassMat(n) {
  G.tGlass.value = TEX.glass;
  return new THREE.ShaderMaterial({ uniforms:G, transparent:false, vertexShader:`
    attribute vec4 aSize; attribute vec4 aData; attribute vec3 aCol; varying vec3 vP,vN,vW,vL; varying vec4 vS,vD; varying vec3 vC; varying vec2 vR;
    void main(){ const float r=.12; vec3 c=clamp(position,-(.5-r),.5-r); vec3 s=c/(.5-r); vec3 o=(position-c)/r; float b=min(.055,min(aSize.x,aSize.y)*.2); vec3 h=aSize.xyz*.5; float gr=aData.w; vec3 p=s*(h-b)+o*b; p*=gr;
      vP=p; vS=vec4(h,b); vD=aData; vC=aCol; vL=normal; vec4 w=instanceMatrix*vec4(p,1.); vW=(modelMatrix*w).xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); vR=(instanceMatrix*vec4(1.,0.,0.,0.)).xy; gl_Position=projectionMatrix*viewMatrix*modelMatrix*w; }`,
    fragmentShader:GLSL + `
    varying vec3 vP,vN,vW,vL; varying vec4 vS,vD; varying vec3 vC; varying vec2 vR;
    float sdTri(vec2 p){ const float k=1.7320508; p.x=abs(p.x)-1.; p.y=p.y+1./k; if(p.x+k*p.y>0.) p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.; p.x-=clamp(p.x,-2.,0.); return -length(p)*sign(p.y); }
    float sdDrop(vec2 p){ p.y+=.25; float a=length(p)-.62; vec2 q=p-vec2(0.,.0); float k=max(abs(q.x)*1.25+q.y*.72-.86,-q.y); return min(a,k); }
    float sdBell(vec2 p){ float w=mix(.95,.42,smoothstep(-.7,.55,p.y)); w*=smoothstep(.95,.4,p.y); float d=max(abs(p.x)-w,max(-p.y-.62,p.y-.9)); return min(d,length(p-vec2(0.,-.8))-.2); }
    float sdStar(vec2 p){ float a=atan(p.y,p.x),r=length(p); float m=.62+.38*cos(a*8.); return r-mix(.5,1.,m); }
    // painted grisaille, a different flower for each place
    float ln(float d,float w){ return smoothstep(w,w*.35,abs(d)); }
    float paint(vec2 q,vec2 k,float s){ float r=length(q),a=atan(q.x,q.y),m=0.; float n=motif<.5?4.:motif<1.5?6.:motif<2.5?5.:motif<3.5?6.:8.; float w=6.2832/n; float f=abs(mod(a+w*.5,w)-w*.5);
      if(motif<.5){ m=ln(r-(.42+.24*cos(f*4.)),.05); m=max(m,ln(r-.16,.04)); vec2 v=vec2(abs(k.x),k.y); float vine=k.y-.42*sin(k.x*5.+s); m=max(m,ln(vine,.09)*step(.62,abs(k.x)*1.2)); m=max(m,smoothstep(.1,.05,length(vec2(fract(k.x*3.2)-.5,(vine-.22)*1.2)))*step(.55,abs(k.x))); }
      else if(motif<1.5){ m=ln(length(vec2(sin(f),cos(f))*r-vec2(0.,.38))-.21,.035); m=max(m,ln(r-.68,.035)); m=max(m,smoothstep(.09,.05,r)); m=max(m,ln(f*r-.02,.02)*step(.66,r)); }
      else if(motif<2.5){ m=ln(r-(.40+.27*abs(cos(f*2.5))),.045); m=max(m,ln(r-(.20+.12*abs(cos(f*2.5))),.035)); m=max(m,smoothstep(.09,.05,r)); m=max(m,ln(f*r,.022)*step(.2,r)*step(r,.5)); }
      else if(motif<3.5){ m=ln(f*r,.03)*step(r,.74); for(float i=1.;i<4.;i++){ float d=abs(f*r*.866-abs(cos(f)*r-.2*i-.05)*1.2+.0); m=max(m,ln(d-.02,.03)*step(r,.8)*step(.2*i,r)*step(r,.2*i+.2)); } }
      else { m=ln(r-(.28+.36*pow(1.-f/(w*.5),2.2)),.04); m=max(m,ln(r-.17,.03)); m=max(m,smoothstep(.06,.03,length(vec2(sin(f-w*.5),cos(f-w*.5))*r-vec2(0.,.62)))); }
      vec2 c=1.-abs(k); m=max(m,ln(length(c*vec2(1.,1.))-.36,.035)); m=max(m,ln(min(c.x*1.6,c.y)-.13,.028)*.8); return m; }
    void main(){
      float type=floor(vD.x+.5), seed=vD.y, glow=vD.z; vec3 N=normalize(vN), V=normalize(cameraPosition-vW); vec2 p=vP.xy; vec2 e2=vS.xy-abs(p); float e=min(e2.x,e2.y);
      vec4 g=texture2D(tGlass,p*.42+vec2(h1(seed),h1(seed+7.))); float front=smoothstep(.5,.95,vL.z); vec2 rp=(g.xy-.5)*2.;
      float came=smoothstep(.052,.044,e); float inlay=0.; vec2 q=p/min(vS.x,vS.y); float sym=1e3,ring=0.;
      if(type==1.){ vec2 k=vec2(p.x/vS.x,p.y/vS.y); float d1=abs(abs(k.x)+abs(k.y)-.82)*min(vS.x,vS.y)*.8; inlay=smoothstep(.024,.016,d1); if(e2.x>.05&&e2.y>.05&&abs(k.x)+abs(k.y)>.82) rp*=1.6; }
      if(type==2.) sym=sdStar(q*1.45); if(type==3.) sym=sdBell(q*1.45); if(type==4.) sym=sdTri(q*1.7+vec2(0.,.1)); if(type==5.) sym=sdDrop(q*1.6);
      float inS=smoothstep(.04,-.04,sym), edS=smoothstep(.13,.06,abs(sym)); if(type>1.5&&type<5.5) inlay=max(inlay,edS);
      float metal=max(came,inlay)*front; metal=max(metal,(1.-front)*.0);
      vec3 col=vC; float amt=1.;
      if(type==2.){ col=mix(vec3(.55,.28,.05),vec3(1.,.72,.2),inS); } if(type==4.){ float a=atan(q.y,q.x)+time*.4; col=mix(vC*.8+.2,.55+.45*cos(a+vec3(0.,2.1,4.2)),.35+.6*inS);} if(type==5.){ col=mix(vec3(.12,.035,.02),vec3(1.,.36,.08),inS); amt=mix(.35,1.,inS);} if(type==3.) col=mix(vC,vec3(1.,.95,.8),inS*.7);
      vec3 Np=normalize(N+vec3(rp*.16*front,0.)+vec3(p/vS.xy*vec2(.05,.09),0.)*front);
      vec3 outc;
      if(type==6.){ // forged iron
        float n=texture2D(tGlass,p*1.7+seed).b; vec3 M=normalize(N+vec3((g.xy-.5)*.9,0.)*front); vec3 R=reflect(-V,M); float bv=smoothstep(.0,.09,e); vec3 sp=envS(R,3.2)*vec3(.5,.52,.58); vec3 H=normalize(key+V); sp+=keyC*pow(max(dot(M,H),0.),38.)*.8; float riv=length(abs(p)-(vS.xy-vec2(.13)))-.045; float rv=smoothstep(.012,-.012,riv); outc=sp*(.35+.35*n)*(1.-.55*(1.-bv))+vec3(.012,.013,.016); outc+=rv*(sp*.9+keyC*.05); outc+=ballGlow(vW)*ballC*.05; 
      } else {
        vec2 suv=gl_FragCoord.xy/res; vec2 ro=rp*.035*front+N.xy*.05; vec3 behind=textureLod(tBack,suv+ro,2.5).rgb;
        float thick=mix(1.,.62,smoothstep(0.,.12,e))+g.b*.5-.25; col/=max(max(col.r,max(col.g,col.b)),.05)*1.04; vec3 ab=pow(max(col,vec3(.008)),vec3(.82+thick*.85));
        float sway=.82+.18*sin(vW.x*.6+vW.y*.35+time*.35); float hgt=.7+.4*smoothstep(3.,11.,vW.y); vec3 L=(back*.75+.25)*1.55*backK*sway*hgt*(.55+1.1*g.b)*(.75+.5*h1(seed*1.7))*(1.-dark*.97);
        float bg=ballGlow(vW); vec3 tr=ab*(L+behind*.9)*amt; tr+=ab*ballC*bg*(1.1+dark*2.2)*(.6+.8*g.b);
        float wv=exp(-pow((length(vW.xy-wave.xy)-wave.z)*1.6,2.))*wave.w; tr+=ab*(back*1.4+.6)*wv*2.;
        tr*=.80+.42*smoothstep(1.,.0,length(p/vS.xy*vec2(.8,.9)-vec2(0.,.25))); tr+=ab*glow*2.4; tr+=ab*party*(.6+.6*sin(time*4.5+vW.x*1.1+vW.y*1.7))*1.5; if(last>0.) tr+=(ab*2.2+vec3(.25,.2,.12))*(.6+.4*sin(time*6.+seed));
        if(type==2.) tr+=vec3(1.,.55,.14)*inS*(1.1+.5*sin(time*2.6))*(1.-dark*.5); if(type==5.) tr+=vec3(1.,.28,.05)*inS*(.9+.45*sin(time*5.+seed*3.)); if(type==3.) tr+=vec3(1.,.9,.6)*inS*.3; if(tone>-.5&&abs(vD.y-floor(vD.y/4.)*4.-tone)<.5) tr+=(ab+.12)*(.9+.5*sin(time*5.));
        vec3 R=reflect(-V,Np); float F=.04+.96*pow(1.-max(dot(Np,V),0.),5.); vec3 sp=envS(R,mix(1.,4.2,front))*(F*1.9+.02); vec3 H=normalize(key+V); float nh=max(dot(Np,H),0.); sp+=keyC*(pow(nh,420.)*5.+pow(nh,40.)*.10);
        float rim=(1.-front); tr*=mix(1.,1.55,rim); 
        // deeper inside the pane: streaks, seeds and a painted flower on the face
        vec2 pin=p-(V.xy/max(V.z,.25))*.34*front; vec4 g2=texture2D(tGlass,pin*.27+vec2(h1(seed+2.),h1(seed+5.))), g3=texture2D(tGlass,pin*1.3+h1(seed+9.)); float strk=smoothstep(.30,.78,g2.b); tr*=mix(1.,.62+.72*strk,front); tr=mix(tr,tr.gbr*.35+tr*.75,front*smoothstep(.62,.86,g2.r+g2.b*.25)*.35); tr+=ab*smoothstep(.72,.95,g3.b)*front*(.25+backK*.35);
        if(type<1.5||type==3.){ vec2 k=p/(vS.xy-.05); float pm=paint(p/min(vS.x,vS.y)*1.08,k,seed)*front*(1.-came); if(type==1.) pm*=.55; float age=.55+.45*g3.b; tr*=1.-pm*.62*age; tr+=vec3(1.,.72,.25)*smoothstep(.32,.0,length(p/min(vS.x,vS.y)))*.10*front*(.4+backK); float hat=smoothstep(.62,.95,max(abs(k.x),abs(k.y)))*(.5+.5*sin((p.x+p.y)*150.)); tr*=1.-hat*.16*front; }
        float dmg=glow<0.?1.:0.; outc=tr+sp;
        vec3 LN=normalize(N+vec3(sign(p)*step(e2.yx,e2.xy)*smoothstep(.0,.05,e)*.0,0.)); float bevel=smoothstep(.0,.024,e)*smoothstep(.052,.03,e); vec3 Rl=reflect(-V,normalize(LN+vec3((g.xy-.5)*.5,0.))); vec3 ld=envS(Rl,3.5)*vec3(.34,.36,.4)*(.45+bevel)+vec3(.010,.011,.013)+keyC*pow(max(dot(LN,H),0.),24.)*.10*bevel+ab*bg*.06; outc=mix(outc,ld,metal);
        if(vD.x>1.02&&vD.x<1.4&&type==1.){ float cr=0.; vec2 c0=(vec2(h1(seed),h1(seed+3.))-.5)*vS.xy*.8; vec2 q0=p-c0; float ra=length(q0), an=atan(q0.y,q0.x); for(float i=0.;i<6.;i++){ float a0=i*1.05+h1(seed+i)*.8; float w=(h1(floor(ra*9.)+i)-.5)*.16; float da=abs(mod(an-a0-w+3.1416,6.2832)-3.1416); cr=max(cr,smoothstep(.016,.004,da*ra)*step(ra,.18+h1(i+seed*2.)*.6)); } cr=max(cr,smoothstep(.012,.003,abs(ra-.11-.03*sin(an*5.)))*step(.2,sin(an*2.+seed))); outc=mix(outc,vec3(1.,.97,.9)*(.35+backK*.6),clamp(cr,0.,1.)*.75*(1.-metal)); }
      }
      if(cb>.5&&front>.5){ if(type>1.5&&type<5.5){ outc=mix(outc,vec3(.008),smoothstep(.30,.2,sym)); outc=mix(outc,vec3(1.25),inS);} if(type==1.) outc=mix(outc,vec3(1.25),inlay*(1.-came)); if(type==6.){ float xx=min(abs(p.x-p.y*vS.x/vS.y),abs(p.x+p.y*vS.x/vS.y)); outc=mix(outc,vec3(.9),smoothstep(.035,.02,xx)*(1.-came)); } }
      gl_FragColor=vec4(outc,1.);
    }` });
}
export function ballMat(cube) {
  return new THREE.ShaderMaterial({ uniforms:Object.assign({ bEnv:{ value:cube }, tMetal:{ value:TEX.metal }, tint:{ value:new THREE.Color(.93, .94, .97) }, rough:{ value:.35 }, heat:{ value:0 }, glassy:{ value:0 } }, G), vertexShader:`varying vec3 vN,vW,vO; void main(){ vO=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader:GLSL + `uniform samplerCube bEnv; uniform sampler2D tMetal; uniform vec3 tint; uniform float rough,heat,glassy; varying vec3 vN,vW,vO;
    void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); vec3 o=normalize(vO); vec3 w=pow(abs(o),vec3(6.)); w/=w.x+w.y+w.z; vec3 m=texture2D(tMetal,o.yz*.5+.5).rgb*w.x+texture2D(tMetal,o.xz*.5+.5).rgb*w.y+texture2D(tMetal,o.xy*.5+.5).rgb*w.z;
      vec3 Np=normalize(N+(m.rgb-.35)*.035*rough); vec3 R=reflect(-V,Np); float lod=rough*(1.2+m.g*2.4)+m.r*rough*1.2; vec3 c=textureLod(bEnv,vec3(-R.x,R.yz),lod).rgb; vec3 c2=envS(R,lod+1.); c=max(c,c2*.35); c*=.95*mix(.30,1.2,smoothstep(-.45,.4,R.y));  float F=pow(1.-max(dot(Np,V),0.),5.); c*=mix(tint*.86,vec3(1.),F*.6); c*=1.-m.b*.35*rough;
      vec3 H=normalize(key+V); float nh=max(dot(Np,H),0.); c+=keyC*(pow(nh,600.)*9.+pow(nh,60.)*.35); c+=tint*(.012+.07*pow(.5+.5*N.y,3.)); c+=ballC*pow(1.-max(dot(N,V),0.),3.)*.22; c+=dark*vec3(1.,.9,.7)*.7;
      c=mix(c,c*vec3(1.2,.5,.45)+vec3(1.6,.42,.5)*(.35+pow(1.-max(dot(N,V),0.),1.5)),heat); gl_FragColor=vec4(c,1.); }` });
}
// tint any standard material with ball light so the table glows where the ball is
export function warmBy(mat, k = 1) {
  mat.onBeforeCompile = s => { s.uniforms.balls = G.balls; s.uniforms.ballC = G.ballC; s.uniforms.darkK = G.dark; s.uniforms.partyK = G.party; s.uniforms.gtime = G.time;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\n vec4 wpp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wpp=instanceMatrix*wpp;\n#endif\n vWp=(modelMatrix*wpp).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform vec4 balls[6]; uniform vec3 ballC; uniform float darkK,partyK,gtime;').replace('#include <opaque_fragment>', `float bg=0.; for(int i=0;i<6;i++){ if(balls[i].w>0.){ vec3 d=vWp-balls[i].xyz; bg+=balls[i].w/(1.+dot(d,d)*1.6);} } outgoingLight*=1.-darkK*.93; outgoingLight+=diffuseColor.rgb*ballC*bg*(${k.toFixed(2)}+darkK*2.4); outgoingLight+=diffuseColor.rgb*partyK*(.5+.5*sin(gtime*4.+vWp.y*1.3+vec3(0.,2.1,4.2)))*.8;\n#include <opaque_fragment>`); };
  mat.customProgramCacheKey = () => 'warm' + k; return mat;
}
