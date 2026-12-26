// Ground, sea, sky, far islands and streams.
import * as THREE from 'three';
import { U, NOISE, SKY, TEX, L, tune, rep, share } from './shared.js';
import { HALF, N, CELL } from '../sim/field.js';
import { noise, fbm, clamp, smooth, worley, TAU, rng } from '../core/util.js';

export function fieldTextures(field, map) {
  const a = new Float32Array(N * N); a.set(field.h);
  const t = new THREE.DataTexture(a, N, N, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  const c = new Uint8Array(N * N * 4);
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    const x = i * CELL - HALF, z = j * CELL - HALF; c[k * 4] = field.path[k] * 255; c[k * 4 + 1] = clamp(field.ao[k]) * 255; c[k * 4 + 2] = field.cover[k] * 255;
    let p = 0; if (map.look.pools && field.path[k] < .1) { const w = worley(x * .034 + noise(x * .02, z * .02, 1) * .4, z * .034, 9); p = smooth(.09, .16, w[1] - w[0]) * smooth(.4, .6, fract(w[2] * 7.3) + .1) * smooth(.06, .02, field.slope(x, z)); } c[k * 4 + 3] = p * 255;
  }
  const s = new THREE.DataTexture(c, N, N, THREE.RGBAFormat, THREE.UnsignedByteType); s.minFilter = THREE.LinearFilter; s.magFilter = THREE.LinearFilter; s.needsUpdate = true;
  U.uHeight.value = t; U.uCtl.value = s; return [t, s];
}
const fract = v => v - Math.floor(v);
export const HGT = /* glsl */`
uniform highp sampler2D uHeight;uniform sampler2D uCtl;
float hgt(vec2 p){vec2 u=clamp((p+${HALF}.)/${CELL.toFixed(8)},0.,${N - 1}.001-.002),i=floor(u),f=u-i;ivec2 q=ivec2(i);return mix(mix(texelFetch(uHeight,q,0).r,texelFetch(uHeight,min(q+ivec2(1,0),${N - 1}),0).r,f.x),mix(texelFetch(uHeight,min(q+ivec2(0,1),${N - 1}),0).r,texelFetch(uHeight,min(q+ivec2(1,1),${N - 1}),0).r,f.x),f.y);}
vec2 cuv(vec2 p){return ((p+${HALF}.)/${CELL.toFixed(8)}+.5)/${N}.;}
`;

export function groundMaterial(look) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1 }), tl = look.tex.map(n => L[n]), tc = look.tint.map(c => new THREE.Color(c));
  return tune(m, 'ground', sh => {
    sh.uniforms.uTL = { value: tl }; sh.uniforms.uTC = { value: tc }; sh.uniforms.uGA = { value: new THREE.Color(look.grass.a) }; sh.uniforms.uGB = { value: new THREE.Color(look.grass.b) };
    sh.vertexShader = rep(sh.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vNW;'); sh.vertexShader = rep(sh.vertexShader, '#include <project_vertex>', '#include <project_vertex>\nvW=transformed;vNW=objectNormal;');
    let f = sh.fragmentShader; f = rep(f, '#include <common>', `#include <common>\nvarying vec3 vW;varying vec3 vNW;uniform float uTL[5];uniform vec3 uTC[5];uniform vec3 uGA,uGB;uniform sampler2D uCtl;uniform float uSea,uPools,uGrow,uIce,uEmber;${NOISE}${TEX}\nvec2 cuv(vec2 p){return ((p+${HALF}.)/${CELL.toFixed(8)}+.5)/${N}.;}\nvec3 gN;float gR,gO;vec3 gE;`);
    f = rep(f, '#include <map_fragment>', /* glsl */`
      vec3 p=vW,n0=normalize(vNW);vec4 ct=texture2D(uCtl,cuv(p.xz));float dist=length(p-cameraPosition),far=smoothstep(26.,90.,dist);
      float m1=vn(p.xz*.11),m2=fb(p.xz*.027),m3=vn(p.xz*.9),steep=1.-n0.y;
      float wr=smoothstep(.17,.33,steep+(m3-.5)*.12+(m1-.5)*.1);
      float shoreT=uWater+1.1+(m1-.5)*1.4;float ws=max(1.-smoothstep(shoreT-.5,shoreT+.7,p.y),uSea*(1.-smoothstep(4.6,7.4,p.y+(m1-.5)*2.))*.9);
      float wp=ct.r;float wl=smoothstep(.5,.72,m2+(m3-.5)*.25)*(1.-wp);
      Surf a=tx(p.xz*.42,uTL[0]);{Surf a2=tx(p.xz*.093+.3,uTL[0]);a.c=mix(a.c,a.c*(.45+.55*a2.c),.7);}
      vec3 gt=mix(uGA,uGB,clamp(m2*1.3-.2+(m3-.5)*.35,0.,1.));a.c*=mix(gt,uTC[0],.25)*1.05;
      if(wl>.01){Surf b=tx(p.xz*.36+.1,uTL[1]);b.c*=uTC[1];a=mixS(a,b,hb(wl*.52,a.h,b.h));}
      if(ws>.01){Surf b=tx(p.xz*.23,uTL[3]);b.c*=uTC[3];a=mixS(a,b,hb(ws,a.h,b.h));}
      if(wp>.01){Surf b=tx(p.xz*.31,uTL[4]);b.c*=uTC[4]*(.8+.35*m1);a=mixS(a,b,hb(clamp(wp*1.25-.08,0.,1.),a.h,b.h));}
      vec3 wn=normalize(vec3(a.n+n0.xz,n0.y).xzy);
      if(wr>.01){Surf b;vec3 bn;tri(p,n0,uTL[2],.17,b,bn);Surf d;vec3 dn;tri(p,n0,uTL[2],.71,d,dn);b.c*=mix(vec3(1.),d.c,.55)*uTC[2]*(.66+.45*m2)*(.72+.5*smoothstep(.25,.75,vn(vec2(p.y*.62+m2*5.,m1*2.))));b.c=mix(b.c,b.c*vec3(.82,.95,.7),smoothstep(.5,.75,m1)*.5);float t=hb(wr,a.h,b.h);a=mixS(a,b,t);wn=normalize(mix(wn,normalize(bn*.75+dn*.45),t));}
      // season: snow lies on whatever faces up, and thins out in patches as it melts
      float sn=uSnow*1.9-.45-(1.-n0.y)*1.7*(1.+m3)-(1.-ct.g)*.35-a.h*.5+(m2-.5)*1.5-wp*(.42+.5*a.h);sn=clamp(sn*2.2,0.,1.)*step(.001,uSnow);
      float glit=0.;if(sn>.01){Surf b=tx(p.xz*.27,${L.snow}.);b.c*=vec3(.86,.9,1.);b.c=mix(b.c,b.c*vec3(.8,.86,.98),wp*.6);a=mixS(a,b,sn);wn=normalize(mix(wn,vec3(b.n*.8+n0.xz,n0.y).xzy,sn));vec3 vd=normalize(cameraPosition-p);glit=pow(h21(floor(p.xz*90.)),60.)*sn*step(.7,fract(dot(vd,vec3(7.3,5.1,9.7))+h21(floor(p.xz*90.)+3.)))*(1.-far);}
      // damp ground by the water, and light rippling over the sea bed
      float wet=1.-smoothstep(uWater+.05,uWater+.75+(m3-.5)*.4,p.y);a.c*=mix(1.,.55,wet*(1.-uIce*.6));a.r=mix(a.r,.28,wet*.7);
      if(p.y<uWater&&uIce<.5){vec2 q=p.xz*.55;float t=uTime*.55;float c1=vn(q+vec2(t,-t*.7)),c2=vn(q*1.7-vec2(t*.8,t));float ca=pow(1.-abs(c1+c2-1.),9.);a.c*=1.+ca*1.6*smoothstep(0.,1.,uWater-p.y)*exp(-(uWater-p.y)*.22);}
      float pool=ct.a*uPools;if(pool>.02){float rp=fb(p.xz*2.2+uTime*vec2(.25,.17)),r2=fb(p.xz*2.2-uTime*vec2(.2,.23)+5.);vec3 pc=mix(vec3(.55,.86,.82),vec3(.13,.55,.62),smoothstep(.2,1.,pool));a.c=mix(a.c,pc,smoothstep(.1,.45,pool)*.88);wn=normalize(mix(wn,vec3((rp-.5)*.22,1.,(r2-.5)*.22),smoothstep(.15,.4,pool)));a.r=mix(a.r,.05,smoothstep(.15,.4,pool));}
      gE=vec3(0.);if(uEmber>0.){float cr=smoothstep(.62,.9,1.-a.o+wr*.25)*wr;gE=vec3(1.,.28,.06)*cr*uEmber*(1.2+.5*sin(uTime*.8+m2*20.))*uNight*2.;}
      diffuseColor.rgb=min(a.c*mix(.82,1.,ct.g),vec3(.96));gN=normalize(mix(wn,n0,far*.35));gR=clamp(a.r-glit*.5,.05,1.);gO=a.o*mix(.35,1.,ct.g);gE+=glit*uSunCol*.5;{vec3 dn=fwidth(gN);gR=clamp(sqrt(gR*gR+min(dot(dn,dn)*.5,.3)),.05,1.);}`);
    f = rep(f, '#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);'); f = rep(f, '#include <roughnessmap_fragment>', 'float roughnessFactor=gR;'); f = rep(f, '#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gE;');
    f = rep(f, '#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=gO;reflectedLight.indirectSpecular*=gO*gO;reflectedLight.directDiffuse*=mix(.8,1.,gO);');
    sh.fragmentShader = f;
  });
}
// 64 tiles with two detail levels each, plus skirts to hide the joins
export function ground(field, look) {
  const g = new THREE.Group(), mat = groundMaterial(look), T = 8, S = (N - 1) / T, near = [], h = field.h;
  const idx = st => { const n = S / st, out = [], w = S + 3; const at = (i, j) => (j + 1) * w + i + 1; for (let j = -1; j <= n; j++) for (let i = -1; i <= n; i++) { const a0 = i < 0 ? -1 : i * st, a1 = i < 0 ? 0 : i === n ? S + 1 : (i + 1) * st, b0 = j < 0 ? -1 : j * st, b1 = j < 0 ? 0 : j === n ? S + 1 : (j + 1) * st; const a = at(a0, b0), b = at(a1, b0), c = at(a0, b1), d = at(a1, b1); if ((i + j) & 1) out.push(a, c, b, b, c, d); else out.push(a, c, d, a, d, b); } return out; };
  const I = [1, 2, 4].map(s => new THREE.BufferAttribute(new Uint32Array(idx(s)), 1));
  for (let tj = 0; tj < T; tj++) for (let ti = 0; ti < T; ti++) {
    const w = S + 3, pos = new Float32Array(w * w * 3), nor = new Float32Array(w * w * 3); let k = 0, lo = 1e9, hi = -1e9;
    for (let j = -1; j <= S + 1; j++) for (let i = -1; i <= S + 1; i++, k += 3) {
      const ii = clamp(i, 0, S) + ti * S, jj = clamp(j, 0, S) + tj * S, q = jj * N + ii, skirt = i < 0 || j < 0 || i > S || j > S, y = h[q]; lo = Math.min(lo, y); hi = Math.max(hi, y);
      pos[k] = ii * CELL - HALF; pos[k + 1] = y - (skirt ? 2.5 : 0); pos[k + 2] = jj * CELL - HALF;
      const nx = h[jj * N + Math.max(0, ii - 1)] - h[jj * N + Math.min(N - 1, ii + 1)], nz = h[Math.max(0, jj - 1) * N + ii] - h[Math.min(N - 1, jj + 1) * N + ii], l = Math.hypot(nx, 2 * CELL, nz); nor[k] = nx / l; nor[k + 1] = 2 * CELL / l; nor[k + 2] = nz / l;
    }
    if (hi < -9) continue;
    const cx = (ti + .5) * S * CELL - HALF, cz = (tj + .5) * S * CELL - HALF, geo = I.map(ix => { const b = new THREE.BufferGeometry(); b.setIndex(ix); return b; }), P = new THREE.BufferAttribute(pos, 3), Q = new THREE.BufferAttribute(nor, 3), sp = new THREE.Sphere(new THREE.Vector3(cx, (lo + hi) / 2, cz), Math.hypot(S * CELL * .72, (hi - lo) / 2 + 2));
    for (const b of geo) { b.setAttribute('position', P); b.setAttribute('normal', Q); b.boundingSphere = sp; }
    const mesh = new THREE.Mesh(geo[0], mat); mesh.receiveShadow = true; mesh.castShadow = true; mesh.userData = { geo, cx, cz }; g.add(mesh); near.push(mesh);
  }
  g.userData.lod = (x, z, k = 1) => { for (const m of near) { const d = Math.max(Math.abs(m.userData.cx - x), Math.abs(m.userData.cz - z)); m.geometry = m.userData.geo[d < 60 * k ? 0 : d < 130 * k ? 1 : 2]; m.castShadow = d < 95; } };
  return g;
}

export function sea(look) {
  const rings = 90, seg = 128, pos = [], ix = []; pos.push(0, 0, 0);
  for (let i = 1; i <= rings; i++) { const r = Math.pow(i / rings, 2.7) * 1700 + i * .35; for (let j = 0; j < seg; j++) pos.push(Math.cos(j / seg * TAU) * r, 0, Math.sin(j / seg * TAU) * r); }
  for (let j = 0; j < seg; j++) ix.push(0, 1 + (j + 1) % seg, 1 + j);
  for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) { const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg; ix.push(a, b, a + seg, b, b + seg, a + seg); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(ix);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uSh: { value: new THREE.Color(look.water[0]) }, uDp: { value: new THREE.Color(look.water[1]) } },
    vertexShader: /* glsl */`uniform float uTime,uWater,uIce;varying vec3 vP;${HGT}
      void main(){vec3 p=position;p.xz+=cameraPosition.xz;p.xz=vec2(p.x,p.z);float d=length(position.xz);vec2 q=p.xz;float w=(sin(q.x*.42+uTime*1.1)+sin(q.y*.37-uTime*.9)+sin((q.x+q.y)*.23+uTime*.7))*.06*(1.-uIce);w*=1.-smoothstep(60.,220.,d);p.y=uWater+w;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: /* glsl */`varying vec3 vP;uniform vec3 uSh,uDp;uniform float uIce,uCloud;${SKY}${NOISE}${HGT}${TEX}
      vec2 wv(vec2 p,float s,float t){float e=.09;float a=fb(p*s+t),b=fb(p*s+vec2(e,0.)+t),c=fb(p*s+vec2(0.,e)+t);return vec2(a-b,a-c)/e;}
      void main(){vec3 v=vP-cameraPosition;float dist=length(v);vec3 d=v/dist;
        float inside=step(max(abs(vP.x),abs(vP.z)),${HALF}.);float depth=mix(14.,uWater-hgt(vP.xz),inside);if(depth<-.25)discard;
        vec2 g=(wv(vP.xz,.35,uTime*.22)*.5+wv(vP.zx,1.05,-uTime*.34)*.32+wv(vP.xz+9.,3.1,uTime*.5)*.13*exp(-dist*.03));g*=mix(1.,.32,smoothstep(20.,260.,dist));
        vec3 n=normalize(vec3(g.x*.42,1.,g.y*.42));if(cameraPosition.y<vP.y)n=-n;
        vec3 r=reflect(d,n);r.y=abs(r.y);float fr=.02+.98*pow(1.-max(dot(-d,n),0.),5.);
        vec3 sky=skyBase(r);sky=mix(sky,sky*.75+uSunCol*.2,smoothstep(.45,.8,fb(r.xz/(r.y+.25)*1.4+uTime*.01))*uCloud*.7);
        float dp=max(depth,0.),ab=1.-exp(-dp*.42);vec3 lit=(uSunCol*max(uSunDir.y,.12)*.34+uHor*.42+uZen*.2);
        vec3 body=mix(uSh,uDp,smoothstep(0.,1.,1.-exp(-dp*.2)))*lit;body+=uSh*uSunCol*.12*pow(max(dot(d,uSunDir)*.5+.5,0.),3.)*max(g.x+.3,0.);
        vec3 c=mix(body,sky,fr);float sp=pow(max(dot(r,uSunDir),0.),520.);c+=uSunCol*sp*5.;c+=uSunCol*pow(max(dot(r,uSunDir),0.),60.)*.22;
        float al=mix(.18+.8*ab,1.,fr);
        // foam lines that creep up the beach
        float fnz=fb(vP.xz*1.3+uTime*.12),band=sin(dp*5.2-uTime*1.1+fnz*5.);float foam=(1.-smoothstep(.0,.42,dp))*smoothstep(.32,.62,fnz+.18)+(1.-smoothstep(.1,1.35,dp))*smoothstep(.72,.98,band*.5+.5)*smoothstep(.4,.6,fnz);foam=clamp(foam,0.,1.)*inside;
        c=mix(c,lit*1.7+.08,foam*.85);al=max(al,foam*.9);
        if(uIce>.001){Surf s=tx(vP.xz*.11,17.);float ed=smoothstep(0.,1.4,dp);vec3 ic=s.c*mix(vec3(.72,.86,.95),vec3(.34,.58,.72),ed*.8)*(uSunCol*max(uSunDir.y,.15)*.3+uHor*.42+uZen*.2);vec3 n2=normalize(vec3(s.n.x*.35,1.,s.n.y*.35));vec3 r2=reflect(d,n2);r2.y=abs(r2.y);ic=mix(ic,skyBase(r2),.05+.7*pow(1.-max(dot(-d,n2),0.),4.));ic+=uSunCol*pow(max(dot(r2,uSunDir),0.),180.)*1.5;float drift=smoothstep(.47,.66,fb(vP.xz*.16)+(1.-ed)*.2);ic=mix(ic,lit*1.75*vec3(.93,.96,1.),drift*uSnow);
          float th=smoothstep(0.,.25,uIce*1.3-fb(vP.xz*.3)*.9);c=mix(c,ic,th);al=mix(al,.97,th);}
        if(cameraPosition.y<vP.y){c=mix(uSh*lit*1.6,sky,.35);al=.75;}
        al*=smoothstep(-.25,.03,depth);gl_FragColor=vec4(airlight(c,vP,cameraPosition),al);}` });
  share(m); m.uniforms = { ...m.uniforms, ...U }; const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false; mesh.renderOrder = 5; return mesh;
}

const SKYFRAG = /* glsl */`${SKY}${NOISE}varying vec3 vD;uniform float uStars,uCloud,uAurora,uDisc;
float cl(vec2 p){return fb(p)*.62+fb(p*2.7+3.)*.28+.05;}
void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);float s=max(dot(d,uSunDir),0.);
  if(uStars>.01&&d.y>0.){vec3 q=d*190.;vec3 i=floor(q);float h=h31(i);vec3 f=fract(q)-.5;float st=step(.9925,h)*smoothstep(.32,.0,length(f-(vec3(h31(i+1.),h31(i+2.),h31(i+3.))-.5)*.4));c+=st*uStars*(.6+.9*h31(i+5.))*(.75+.25*sin(uTime*2.+h*900.))*vec3(.9,.95,1.2)*smoothstep(0.,.25,d.y)*uDisc;float mw=fb(vec2(dot(d,vec3(.8,.2,.5))*5.,dot(d,vec3(-.3,.6,.7))*2.4)*2.);c+=vec3(.16,.17,.32)*uStars*smoothstep(.45,.85,mw)*smoothstep(.55,.0,abs(dot(d,normalize(vec3(.5,.35,-.8)))))*.7;}
  // sun by day, a cratered moon by night
  float disc=smoothstep(.99955,.9998,s);if(uNight>.5){float ms=smoothstep(.9986,.99885,s);vec3 u=normalize(cross(uSunDir,vec3(0,1,0)));vec2 mp=vec2(dot(d,u),dot(d,cross(u,uSunDir)))*46.;disc=0.;c=mix(c,vec3(1.5,1.55,1.8)*(.72+.42*fb(mp+4.)),ms*uDisc);c+=vec3(.35,.42,.75)*pow(s,240.)*.7*uDisc;}
  c+=uSunCol*disc*14.*uDisc;
  if(uAurora>.01&&d.y>.02){vec2 p=d.xz/(d.y+.25);float a=0.;for(int i=0;i<9;i++){float z=1.+float(i)*.07;vec2 q=p*z;float b=vn(vec2(q.x*2.1+sin(q.y*1.7+uTime*.08)*1.2,q.y*.7+uTime*.05));a+=pow(1.-abs(b*2.-1.),9.)*(1.-float(i)/9.);}c+=mix(vec3(.1,1.,.55),vec3(.55,.25,1.),smoothstep(.15,.7,d.y))*a*.13*uAurora*smoothstep(.02,.25,d.y);}
  if(d.y>.0){vec2 p=d.xz/(d.y+.13)*1.05+uTime*vec2(.004,.002);float n=cl(p);float cov=mix(.74,.36,uCloud);float a=smoothstep(cov,cov+.24,n);if(a>.003){vec2 sd=normalize(uSunDir.xz+1e-4)*.16;float n2=cl(p+sd),n3=cl(p+sd*2.3);float shade=clamp((n-n2)*2.1+(n-n3)*1.1+.55,0.,1.);float thick=smoothstep(cov,cov+.5,n);vec3 dark=mix(uHor*.62,uZen*.62,.45)+.02,lite=uHor*.5+uSunCol*(.24+.2*uSunDir.y)*(1.-.35*uNight);vec3 k=mix(dark,lite,shade*(1.-.42*thick));k+=uSunCol*pow(s,14.)*(1.-thick)*.42;a*=smoothstep(.015,.2,d.y);c=mix(c,k,a*.94);}}
  gl_FragColor=vec4(c,1.);}`;
export function sky(disc = 1) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uDisc: { value: disc } }, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: SKYFRAG });
  const s = new THREE.Mesh(new THREE.IcosahedronGeometry(10, 5), m); s.frustumCulled = false; s.renderOrder = 2; return s;
}

// Hazy islands on the horizon, so every view has somewhere further to look
export function vista(map, kitTri) {
  const R = rng(map.seed + 900), geos = [];
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * TAU + R.range(-.2, .2), d = R.range(430, 1050), rad = R.range(60, 170), H = R.range(26, 120) * (map.game === 2 ? 1.5 : 1), g = new THREE.PlaneGeometry(2, 2, 44, 44).rotateX(-Math.PI / 2), p = g.attributes.position;
    const col = new Float32Array(p.count * 3), mt = new Float32Array(p.count * 3), rock = new THREE.Color(map.look.tint[2]).multiplyScalar(.62), gr = new THREE.Color(map.look.grass.a), c = new THREE.Color();
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), r = Math.hypot(x, z) + noise(x * 2, z * 2, i) * .22; const m = Math.max(0, 1 - r), y = Math.pow(m, .8) * (.45 + .75 * Math.abs(fbm(x * 2.2 + i * 7, z * 2.2, 5, i))) * H * 1.5 - 6; p.setXYZ(k, x * rad, y, z * rad); }
    g.computeVertexNormals(); for (let k = 0; k < p.count; k++) { const ny = g.attributes.normal.getY(k); c.copy(rock).lerp(gr, smooth(.55, .85, ny)); c.toArray(col, k * 3); mt[k * 3] = ny > .75 ? L.moss : L.strata; mt[k * 3 + 1] = .05; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(mt, 3)); g.translate(Math.cos(a) * d, 0, Math.sin(a) * d); g.deleteAttribute('uv'); geos.push(g);
  }
  return geos;
}

export function streamMesh(s, look) { // running water that whitens where the bed falls away
  const n = s.pts.length, pos = [], uv = [], ix = []; let run = 0; const across = 6;
  s.pts.forEach((p, i) => { const a = s.pts[Math.max(0, i - 1)], b = s.pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, nx = (b[2] - a[2]) / l, nz = -(b[0] - a[0]) / l, drop = Math.abs(b[1] - a[1]) / l; if (i) run += Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]); for (let j = 0; j <= across; j++) { const t = j / across * 2 - 1, w = s.w + 2.2; pos.push(p[0] + nx * t * w, p[1], p[2] + nz * t * w); uv.push(t, run, drop); } if (i) for (let j = 0; j < across; j++) { const q = (i - 1) * (across + 1) + j; ix.push(q, q + 1, q + across + 1, q + 1, q + across + 2, q + across + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(uv, 3)); g.setIndex(ix); g.computeVertexNormals();
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, uSh: { value: new THREE.Color(look.water[0]) } }, vertexShader: 'attribute vec3 aS;varying vec3 vS,vP;void main(){vS=aS;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vS,vP;uniform vec3 uSh;${SKY}${NOISE}void main(){float t=uTime*2.2;vec2 q=vec2(vS.x*4.,vS.y*.8-t);float a=fb(q*vec2(1.,.8)),b=fb(q*vec2(2.3,1.1)+4.-t*.3);vec3 d=normalize(vP-cameraPosition);vec3 n=normalize(vec3((a-.5)*.5,1.,(b-.5)*.5));vec3 r=reflect(d,n);r.y=abs(r.y);float fr=.03+.9*pow(1.-max(dot(-d,n),0.),4.);vec3 lit=uSunCol*max(uSunDir.y,.12)*.36+uHor*.42+uZen*.2;vec3 c=mix(uSh*lit*.8,skyBase(r),fr);float ed=smoothstep(.72,.98,abs(vS.x)+(a-.5)*.25),fall=smoothstep(.22,.7,vS.z);float fo=clamp(fall*smoothstep(.3,.62,b+fall*.25)+smoothstep(.6,.8,a+b*.3)*.35+ed*smoothstep(.4,.6,a)*.8,0.,1.);c=mix(c,lit*1.8+.05,fo);c+=uSunCol*pow(max(dot(r,uSunDir),0.),200.)*2.;gl_FragColor=vec4(airlight(c,vP,cameraPosition),mix(.62,.96,max(fo,fr))*(1.-smoothstep(.9,1.,abs(vS.x))));}` });
  const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 4; return mesh;
}
