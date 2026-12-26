// Heron Knights. Produced by Jack Orville Rose Jr. Physically based surfaces: felt toys, basalt, lava light from below, and air that thickens with distance.
import * as THREE from 'three';
export const U = { time: { value: 0 }, lavaY: { value: 0 }, lavaC: { value: new THREE.Color(5, 1.5, 0.35) }, sunDir: { value: new THREE.Vector3(0.4, 0.6, 0.5) }, sunC: { value: new THREE.Color(1, 1, 1) }, fogC: { value: new THREE.Color(0.5, 0.6, 0.7) }, fogS: { value: new THREE.Color(1, 0.8, 0.6) }, fogD: { value: new THREE.Vector4(0.006, 0.05, 0, 40) }, camP: { value: new THREE.Vector3() }, wind: { value: 1 }, flashSky: { value: 0 } };
export const T = {}, QUAL = { oct: 4 }; const TL = new THREE.TextureLoader();
export const TEX = ['felt', 'basalt', 'rockgrey', 'rockmoss', 'lavarock', 'crust', 'sulphur', 'ashg'];
export function loadTex(name, srgb, rep = true) { return new Promise((ok, no) => TL.load(`./tex/${name}.webp`, t => { if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; T[name] = t; ok(t); }, undefined, no)); }
export const loadSurfaces = tick => Promise.all(TEX.flatMap(n => [loadTex(n + '_c', true).then(tick), loadTex(n + '_n', false).then(tick)]));
export const NOISE = `
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }

#ifndef OCT
#define OCT 4
#endif
float fbm2(vec2 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*vn2(p); p=p*2.03+17.1; a*=.5; } return s; }`;
export const AIR = `
uniform vec3 uFogC,uFogS,uSunDir,uCamP; uniform vec4 uFogD; uniform float uLavaY,uTime,uFlash; uniform vec3 uLavaC,uSunC;
vec3 airMix(vec3 c, vec3 wp){ vec3 d=wp-uCamP; float L=length(d); vec3 r=d/L; float s=pow(max(dot(r,uSunDir),0.),6.); vec3 f=mix(uFogC,uFogS,s*.8)*(1.+uFlash*1.5);
  float base=max(L-uFogD.w,0.)*uFogD.x; float h0=uCamP.y-uLavaY,h1=wp.y-uLavaY; float k=uFogD.y; float hm=k>0.0?exp(-k*max(min(h0,h1),0.)):1.; float a=1.-exp(-base*(.35+1.4*hm)); vec3 warm=uLavaC*.028*exp(-max(h1,0.)*.16)*(1.-exp(-L*.012)); return mix(c,f,a)+warm*(1.-uFogD.z); }
vec3 lavaLight(vec3 wp, vec3 n){ float h=max(wp.y-uLavaY,0.); float up=clamp(.5-.55*n.y,0.,1.); float fl=.86+.14*sin(uTime*1.7+wp.x*.5+wp.z*.3)*sin(uTime*2.3+wp.x*.23); return uLavaC*up*up*fl/(1.+h*h*.03+h*.12); }`;
const bindAir = s => Object.assign(s.uniforms, { uFogC: U.fogC, uFogS: U.fogS, uSunDir: U.sunDir, uCamP: U.camP, uFogD: U.fogD, uLavaY: U.lavaY, uTime: U.time, uLavaC: U.lavaC, uSunC: U.sunC, uFlash: U.flashSky, uWind: U.wind });
const FOGF = 'if(!(dot(gl_FragColor.rgb,vec3(1.))<1e5)) gl_FragColor.rgb=diffuseColor.rgb*.2; if(!(dot(gl_FragColor.rgb,vec3(1.))<1e5)) gl_FragColor.rgb=vec3(.02); gl_FragColor.rgb = airMix(max(gl_FragColor.rgb,0.), vWP);';
export { bindAir };
// ---- felt: colour from the sewing pattern, fuzz from a photographed fleece, light that catches in the pile
export function toyMat(o = {}) {
  const M = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: o.env ?? 1 }), u = { tF: { value: T.felt_c }, tFn: { value: T.felt_n }, uHit: { value: 0 }, uTint: { value: new THREE.Color(o.tint ?? 0xffffff) }, uScale: { value: o.scale || 1 }, uGhost: { value: 0 }, uShell: { value: o.shell || 0 }, uHot: { value: 0 } }; M.userData.u = u; if (o.shells) { M.defines = { ...M.defines, SHELLS: 1 }; } M.side = o.side ?? THREE.DoubleSide;
  M.customProgramCacheKey = () => 'toy' + (o.shells ? 1 : 0);
  M.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); bindAir(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aCol; attribute vec4 aMat; varying vec4 vCol; varying vec4 vMat; varying vec3 vBP; varying vec3 vBN; varying vec3 vWP; varying vec3 vX; varying vec3 vY; varying vec3 vZ; uniform float uScale;
      #ifdef SHELLS
      attribute float aSh; varying float vSh; uniform float uShell;
      #endif`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vCol=aCol; vMat=aMat; vBP=position*uScale; vBN=normal; { mat3 rr=mat3(1.);
      #ifdef USE_SKINNING
      rr=mat3(skinMatrix);
      #endif
      #ifdef USE_INSTANCING
      rr=mat3(instanceMatrix)*rr;
      #endif
      vX=normalize(normalMatrix*(rr*vec3(1.,0.,0.))); vY=normalize(normalMatrix*(rr*vec3(0.,1.,0.))); vZ=normalize(normalMatrix*(rr*vec3(0.,0.,1.))); }
      #ifdef SHELLS
      vSh=aSh; transformed+=normal*aSh*uShell*aMat.x; transformed.y-=aSh*aSh*uShell*.25*aMat.x;
      #endif`).replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 w=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      vWP=(modelMatrix*w).xyz; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vCol; varying vec4 vMat; varying vec3 vBP; varying vec3 vBN; varying vec3 vWP; varying vec3 vX; varying vec3 vY; varying vec3 vZ; uniform sampler2D tF,tFn; uniform float uHit,uGhost,uHot; uniform vec3 uTint; vec3 tN3; float tR; float tH;
      #ifdef SHELLS
      varying float vSh;
      #endif
      ${NOISE}${AIR}`).replace('#include <map_fragment>', `
      vec3 bw=pow(abs(normalize(vBN)),vec3(4.)); bw/=bw.x+bw.y+bw.z; vec3 q=vBP*1.9;
      vec3 a=texture2D(tF,q.zy).rgb*bw.x+texture2D(tF,q.xz).rgb*bw.y+texture2D(tF,q.xy).rgb*bw.z; vec3 nx=texture2D(tFn,q.zy).rgb,ny=texture2D(tFn,q.xz).rgb,nz=texture2D(tFn,q.xy).rgb;
      vec2 ax=nx.rg*2.-1.,ay=ny.rg*2.-1.,az=nz.rg*2.-1.; tN3=bw.x*vec3(0.,ax.y,ax.x)+bw.y*vec3(ay.x,0.,ay.y)+bw.z*vec3(az.x,az.y,0.); tR=nx.b*bw.x+ny.b*bw.y+nz.b*bw.z; tH=a.r;
      vec3 base=pow(max(vCol.rgb,0.),vec3(2.2))*uTint; float fur=clamp(vMat.x,0.,1.); float l=dot(base,vec3(.3,.6,.1)); base=mix(base,base*(.45+.85*a.r/.78),fur); base*=mix(1.,.9+.2*vn3(vBP*9.),fur); diffuseColor.rgb=base;
      #ifdef SHELLS
      if(vMat.x<.35&&vSh>0.) discard; { vec3 g=vBP*150.; vec3 w=pow(abs(normalize(vBN)),vec3(8.)); vec2 uv=w.x>w.y&&w.x>w.z?g.zy:w.y>w.z?g.xz:g.xy; vec2 c=floor(uv); float r=h21(c); float d=length(fract(uv)-.5); if(vSh>0.&&(r<vSh*.85+.08||d>.62*(1.12-vSh))) discard; diffuseColor.rgb*=.62+.55*vSh; }
      #endif`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(mix(vMat.y,.82+.18*tR,vMat.x),.04,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=clamp(vMat.w,0.,1.);')
      .replace('#include <normal_fragment_maps>', '{ vec3 pn=normalize(normalize(vBN)+tN3*vMat.x*.5); normal=normalize(vX*pn.x+vY*pn.y+vZ*pn.z); }')
      .replace('#include <emissivemap_fragment>', `
      vec3 Vv=normalize(vViewPosition); vec3 wN=inverseTransformDirection(normal,viewMatrix); float fz=pow(1.-clamp(dot(normal,Vv),0.,1.),2.6); float ao=clamp(vCol.a,0.,1.);
      vec3 lit=lavaLight(vWP,wN); totalEmissiveRadiance+=diffuseColor.rgb*lit*ao*(1.-vMat.w)*.9+lit*vMat.w*.35*diffuseColor.rgb;
      { float wrap=clamp(dot(wN,uSunDir)*.5+.5,0.,1.); vec3 vd=normalize(uCamP-vWP); float back=smoothstep(-.35,.75,dot(-vd,uSunDir)); float rim=pow(1.-clamp(dot(normal,Vv),0.,1.),3.2)*smoothstep(-.35,.45,dot(wN,uSunDir)); totalEmissiveRadiance+=(diffuseColor.rgb*.85+.035)*uSunC*rim*(.25+.55*back)*(.35+.65*vMat.x)*ao; totalEmissiveRadiance+=vMat.x*fz*(diffuseColor.rgb*.8+.012)*(uSunC*wrap*wrap*.12+uFogC*.30)*ao; }
      totalEmissiveRadiance+=pow(max(vCol.rgb,0.),vec3(2.2))*max(vMat.z,0.)*2.55*2.2; diffuseColor.rgb*=mix(1.,ao,.75);
      totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(2.6,2.2,1.9),uHit*.8); totalEmissiveRadiance+=uHot*vec3(2.4,.6,.1)*(.3+fz);`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n reflectedLight.indirectDiffuse*=vCol.a; reflectedLight.indirectSpecular*=mix(vCol.a,1.,.3);')
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n if(uGhost>0.){ float n=h21(floor(gl_FragCoord.xy)); if(n<uGhost) discard; }').replace('#include <fog_fragment>', FOGF);
  }; return M;
}
// ---- rock: hexagonal basalt with cracks, worn edges, moss or ash on top, and heat where it meets the lava
export function rockMat(o = {}) {
  const M = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: o.env ?? 0.9 }), u = { tA: { value: T[(o.tex || 'basalt') + '_c'] }, tN: { value: T[(o.tex || 'basalt') + '_n'] }, tB: { value: T[(o.top || 'rockmoss') + '_c'] }, tBn: { value: T[(o.top || 'rockmoss') + '_n'] }, uTone: { value: new THREE.Color(o.tone ?? 0xffffff) }, uTopC: { value: new THREE.Color(o.topc ?? 0x6f8a3a) }, uTopK: { value: o.topk ?? 0.6 }, uWet: { value: o.wet || 0 }, uBright: { value: o.bright || 1 }, uHeat: { value: o.heat ?? 1 }, uS: { value: o.scale || 0.45 }, uCr: { value: o.crack ?? 1 }, uGuano: { value: o.guano ?? 0.6 } }; M.userData.u = u; M.defines = { ...M.defines, OCT: QUAL.oct }; M.vertexColors = false;
  M.customProgramCacheKey = () => 'rock' + (o.inst ? 1 : 0) + M.defines.OCT;
  M.onBeforeCompile = s => {
    Object.assign(s.uniforms, u); bindAir(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aRk; varying vec4 vRk; varying vec3 vWP; varying vec3 vRP; varying vec3 vRN;`).replace('#include <project_vertex>', `#include <project_vertex>
      { vRk=aRk; vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      w=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;
      #endif
      vRP=w.xyz; vRN=normalize(mat3(modelMatrix)*wn); vWP=(modelMatrix*w).xyz; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vRk; varying vec3 vWP,vRP,vRN; uniform sampler2D tA,tN,tB,tBn; uniform vec3 uTone,uTopC; uniform float uTopK,uWet,uBright,uHeat,uS,uCr,uGuano; float rR; vec3 rN; float rHeat; float rTop;
      ${NOISE}${AIR}`).replace('#include <map_fragment>', `
      vec3 gn=normalize(vRN); vec3 bw=pow(abs(gn),vec3(6.)); bw/=bw.x+bw.y+bw.z; vec3 off=vRk.x*vec3(7.3,3.1,5.7); vec3 q=vRP*uS+off;
      vec3 a=texture2D(tA,q.zy).rgb*bw.x+texture2D(tA,q.xz).rgb*bw.y+texture2D(tA,q.xy).rgb*bw.z; vec3 nx=texture2D(tN,q.zy).rgb,ny=texture2D(tN,q.xz).rgb,nz=texture2D(tN,q.xy).rgb; rR=nx.b*bw.x+ny.b*bw.y+nz.b*bw.z;
      vec2 ax=nx.rg*2.-1.,ay=ny.rg*2.-1.,az=nz.rg*2.-1.; rN=(bw.x*vec3(0.,ax.y,ax.x)+bw.y*vec3(ay.x,0.,ay.y)+bw.z*vec3(az.x,az.y,0.))*1.35; a=mix(a,a*a*3.2,.45);
      float m1=vn3(vRP*.55),m2=vn3(vRP*2.7+9.); a*=(.72+.6*vRk.x)*(.8+.45*m1); a*=uTone*uBright; { float st=vn3(vRP*vec3(1.9,.13,1.9)+3.); a*=.72+.55*st; 
#if OCT>2
float gu=smoothstep(.66,.86,vn3(vRP*vec3(2.6,.22,2.6)+21.))*smoothstep(.2,1.,vRk.z)*(1.-abs(gn.y)); a=mix(a,vec3(.42,.40,.36),gu*.55*uGuano); a=mix(a,a*vec3(1.22,.92,.74),smoothstep(.6,.85,vn3(vRP*.8+40.))*.35);
#endif
 }
      // cooling cracks across each column
      float cy=vRP.y*1.05+vRk.x*13.+m2*.10; float seg=floor(cy); float cr=smoothstep(.035,.0,abs(fract(cy)-.5)-.004)*step(.35,h21(vec2(seg,vRk.x*91.)))*(1.-abs(gn.y))*uCr; a*=1.-.62*cr; rN.y+=cr*.9*sign(fract(cy)-.5);
      float edge=vRk.y; float side=1.-smoothstep(.25,.6,abs(gn.y)); a=mix(a,a*1.7+vec3(.026,.025,.024),smoothstep(.25,1.,edge)*(.35+.65*m2)*(1.-side)); a*=mix(1.,.22,side*smoothstep(.62,1.,edge+.12*(m2-.5))); a*=1.+side*.35*smoothstep(.62,.40,edge)*smoothstep(.12,.40,edge);
      // whatever lies on top
      vec3 tq=vRP*.5; vec3 b=texture2D(tB,tq.xz).rgb; vec2 bn=texture2D(tBn,tq.xz).rg*2.-1.; float up=smoothstep(.45,.85,gn.y); float cov=up*smoothstep(.62-uTopK*.75,.78-uTopK*.6,m1*.6+m2*.4+b.g*.25); float drip=smoothstep(.0,.6,vRk.z)*smoothstep(.55,.8,vn3(vRP*vec3(3.,.5,3.)+4.))*(1.-up)*uTopK*.6; rTop=max(cov,drip);
      vec3 tc=b*uTopC*2.6; a=mix(a,tc,rTop); rN=mix(rN,vec3(bn.x,0.,bn.y)*1.1,cov);
      float ao=vRk.w; a*=mix(1.,ao,.9);
      float hy=vWP.y-uLavaY; rHeat=smoothstep(1.7,-.3,hy+(m2-.5)*1.6)*uHeat; a*=1.-.35*rHeat; diffuseColor.rgb=a;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(mix(.42+.62*rR,.95,rTop)-uWet*(.38+.25*smoothstep(.4,.9,vRN.y))*(1.-rTop*.92)*(.4+.9*vn3(vRP*1.3)),.06,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=0.;')
      .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(normalize(normalize(vRN)+rN*.95),0.)).xyz);')
      .replace('#include <emissivemap_fragment>', `
      { vec3 wN=normalize(normalize(vRN)+rN*.6); vec3 lit=lavaLight(vWP,wN); totalEmissiveRadiance+=diffuseColor.rgb*lit*vRk.w*.72; if(rHeat>.01){ float ck=pow(1.-abs(vn3(vRP*vec3(2.2,1.6,2.2)+vec3(0.,-uTime*.05,0.))*2.-1.),9.); totalEmissiveRadiance+=uLavaC*rHeat*rHeat*(.05+1.1*ck)*.8; } float gl=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.); totalEmissiveRadiance+=gl*lit*.10*(1.-roughnessFactor*.6); float tr=smoothstep(-.3,.6,dot(normalize(vWP-uCamP),uSunDir)); totalEmissiveRadiance+=rTop*diffuseColor.rgb*uSunC*tr*(.10+.35*gl)*vRk.w; }`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\n reflectedLight.indirectDiffuse*=vRk.w; reflectedLight.indirectSpecular*=vRk.w*vRk.w;').replace('#include <fog_fragment>', FOGF);
  }; return M;
}
