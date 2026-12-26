// The scenery: a path-traced 4K plate with its own depth and surface directions,
// so fog, snow, sunbeams, lightning and gunfire light it for real.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { NOISE } from './glsl.js';
export const LOOK = {
  title:    { sun: [-.62, .10, -1], sunCol: [1.6, .75, .45], back: [.42, .36, .55], fog: [.30, .27, .42], fogK: .0009, haze: [.9, .5, .4], sunUv: [.10, .42], shafts: .25, water: 1, exp: .92, env: 1.3, snow: .55, wind: .25, key: [2.2, 1.6, 1.5], fill: .8 },
  quay:     { sun: [-.50, .30, -1], sunCol: [3.4, 1.9, 1.0], back: [.95, .72, .60], fog: [.46, .42, .48], fogK: .0011, haze: [1.4, .78, .42], sunUv: [.134, .567], shafts: .6, water: .6, exp: .95, env: 1.25, snow: .5, wind: .3, key: [3.2, 2.2, 1.5], fill: 1.0 },
  chapel:   { sun: [-1, .75, -.42], sunCol: [3.4, 2.5, 1.6], back: [.80, .82, .90], fog: [.55, .50, .44], fogK: .0012, haze: [1.1, .85, .55], sunUv: [-.10, 1.1], shafts: .35, water: 0, exp: .88, env: .95, snow: .22, wind: .08, key: [3.4, 2.7, 1.9], fill: .8 },
  icearch:  { sun: [.35, .55, -1], sunCol: [1.6, 1.6, 1.6], back: [.85, .95, 1.05], fog: [.80, .86, .92], fogK: .0045, haze: [.9, .95, 1.0], sunUv: [.62, .86], shafts: .2, water: 0, exp: .80, env: .85, snow: 1.35, wind: 1.0, key: [2.2, 2.4, 2.6], fill: .9 },
  blacksea: { sun: [.10, .20, -1], sunCol: [3.0, 3.0, 2.9], back: [.85, .90, .95], fog: [.42, .46, .50], fogK: .0012, haze: [1.2, 1.2, 1.15], sunUv: [.54, .50], shafts: .75, water: 1.6, exp: .86, env: .95, snow: .6, wind: .7, key: [2.4, 2.5, 2.6], fill: .7 },
  lantern:  { sun: [.05, .35, -1], sunCol: [2.2, 1.1, .6], back: [.85, .50, .38], fog: [.16, .09, .07], fogK: .0016, haze: [1.0, .55, .28], sunUv: [.5, .56], shafts: .30, water: 0, exp: 1.12, env: 1.5, snow: .16, wind: .04, key: [3.4, 2.1, 1.1], fill: 1.0 },
};
const N = 12;
export class Backdrop {
  constructor() {
    const v3 = () => new THREE.Vector3();
    this.u = { tA: { value: null }, tB: { value: null }, gA: { value: null }, gB: { value: null }, uMix: { value: 0 }, uCrack: { value: new THREE.Vector4(.5, .5, 0, 0) }, uScale: { value: new THREE.Vector2(1, 1) }, uOff: { value: new THREE.Vector2() }, uCam: { value: 0 }, uT: { value: 0 }, uFog: { value: v3() }, uFogK: { value: .003 }, uHaze: { value: v3() }, uSunUv: { value: new THREE.Vector2(.5, .5) }, uShaft: { value: 0 }, uWater: { value: 0 }, uDim: { value: 0 }, uNight: { value: 0 }, uStorm: { value: 0 }, uFlash: { value: 0 }, uFlashX: { value: .5 }, uLP: { value: Array.from({ length: N }, v3) }, uLC: { value: Array.from({ length: N }, v3) }, uBeam: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uWorld: { value: new THREE.Vector4(27.3, 14.4, 0, 0) }, uWarm: { value: 1 }, uExp: { value: 1 }, uHeal: { value: 0 }, uShake: { value: new THREE.Vector2() } };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }',
      fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D tA,tB,gA,gB; uniform float uMix,uCam,uT,uFogK,uShaft,uWater,uDim,uNight,uStorm,uFlash,uFlashX,uWarm,uExp,uHeal; uniform vec4 uCrack,uWorld,uBeam[4]; uniform vec2 uScale,uOff,uSunUv,uShake; uniform vec3 uFog,uHaze,uLP[${N}],uLC[${N}];
      ${NOISE}
      vec3 dec(vec3 c){ c=pow(c,vec3(2.2)); return c/(1.0-min(c,vec3(.982))); }
      void main(){
        vec2 sc=vUv+uShake, uv=(sc-.5)*uScale+.5+uOff; vec2 g=vec2((uv.x-.5)*27.3,uv.y*14.4);
        float br=0.; if(uMix>.001){ float d=length((uv-uCrack.xy)*vec2(1.9,1.)); br=smoothstep(uMix*1.7,uMix*1.7-.22,d+.16*fbm3(uv*9.)); }
        vec3 q=mix(texture2D(gA,uv).xyz,texture2D(gB,uv).xyz,br); vec2 pu=uv+vec2(uCam*q.z/27.3,0.);
        q=mix(texture2D(gA,pu).xyz,texture2D(gB,pu).xyz,br); float inv=q.z, sky=smoothstep(.0045,.0015,inv), z=20./max(inv,.004); vec3 n=vec3(q.xy*2.-1.,0.); n.z=sqrt(max(0.,1.-dot(n.xy,n.xy)));
        vec2 su=pu;
        // water and slush never sit still
        float wat=uWater*smoothstep(.55,.95,n.y)*(1.-sky)*smoothstep(.40,.30,uv.y)*smoothstep(.10,.16,uv.y);
        if(wat>.001){ vec2 w=vec2(g.x*inv*2.2,1./max(.38-uv.y,.012)); float a=vn(vec2(w.x*3.+uT*.25,w.y*2.2-uT*1.1)), b=vn(vec2(w.x*5.-uT*.3,w.y*4.1-uT*.8)); su+=wat*vec2(a-.5,(b-.5)*.8)*.0045*(.4+inv*2.); }
        vec3 c;
        if(sky>.5){ // clouds drift: two copies sliding and cross-fading
          vec2 dir=vec2(.010,.0012); float p1=fract(uT*.021), p2=fract(p1+.5), k=abs(p1*2.-1.); vec2 a=su+dir*(p1-.5), b=su+dir*(p2-.5);
          float ga=mix(texture2D(gA,a).z,texture2D(gB,a).z,br), gb=mix(texture2D(gA,b).z,texture2D(gB,b).z,br); if(ga>.003) a=su; if(gb>.003) b=su;
          c=mix(mix(dec(texture2D(tA,a).rgb),dec(texture2D(tB,a).rgb),br),mix(dec(texture2D(tA,b).rgb),dec(texture2D(tB,b).rgb),br),k); }
        else { c=dec(texture2D(tA,su).rgb); if(br>.001) c=mix(c,dec(texture2D(tB,su).rgb),br); }
        float l=dot(c,vec3(.25,.6,.15)); vec3 alb=c/(l+.30);
        // lamps breathe
        float warm=smoothstep(.25,.9,(c.r-c.b)/(c.r+.02))*smoothstep(1.2,3.5,l)*(1.-sky); float fl=.86+.22*vn(vec2(uT*5.,floor(pu.x*40.)))+.06*sin(uT*17.+pu.x*90.);
        vec3 cn=c; if(uNight>0.){ vec3 moon=l*vec3(.13,.21,.42)*(.55+.9*max(0.,dot(n,normalize(vec3(.4,.8,.35))))); if(sky>.5){ float st=step(.9985,h21(floor(pu*vec2(900.,470.))))*smoothstep(.45,.75,uv.y); moon=l*vec3(.045,.075,.17)+st*(.5+.5*sin(uT*2.+pu.x*400.))*vec3(.6,.7,.9)*smoothstep(.8,.1,l); } cn=mix(cn,mix(moon,c*1.15,warm),uNight); }
        if(uStorm>0.){ vec3 s=mix(vec3(l),cn,.35)*vec3(.42,.48,.58); cn=mix(cn,mix(s,c,warm),uStorm); } c=cn; c*=1.+(warm*uWarm)*(fl-1.)*1.2;
        if(wat>.001){ float gl=pow(vn(vec2(g.x*7.*(inv+.05)+uT*.3,uv.y*330.-uT*2.)),14.)*smoothstep(.36,.0,abs(uv.x-uSunUv.x)); c+=gl*wat*uHaze*2.6*(1.-.7*uNight); }
        // gunfire, bursts and beams light the place
        vec3 P=vec3(g.x*z/20.*.55+g.x*.45, 5.47+(g.y-5.47)*(z/20.*.55+.45), -(z-20.)*.42); vec3 add=vec3(0.);
        if(sky<.5) for(int i=0;i<${N};i++){ vec3 cL=uLC[i]; if(cL.r+cL.g+cL.b<.001) continue; vec3 L=uLP[i]-P; float d2=dot(L,L); add+=cL*max(0.,dot(n,L)/sqrt(d2)*.8+.2)/(1.+d2*.045); } c+=alb*add*.55;
        if(uFlash>.001){ vec3 L=normalize(vec3((uFlashX-.5)*3.,.9,.25)); c+=alb*uFlash*vec3(.75,.85,1.1)*(.25+max(0.,dot(n,L)))*(1.-sky)+sky*uFlash*vec3(.5,.6,.85)*smoothstep(.9,.0,length((uv-vec2(uFlashX,.95))*vec2(1.6,1.)))*(.4+fbm3(uv*7.)); }
        // air
        float sd=length((uv-uSunUv)*vec2(1.7,1.)); vec3 fogc=mix(uFog,uHaze,.75*exp(-sd*sd*5.)); fogc=mix(fogc,fogc*vec3(.12,.18,.36),uNight); fogc=mix(fogc,vec3(.16,.19,.24),uStorm*.8);
        float roll=fbm5(vec2(uv.x*3.2+uT*.02+z*.013,uv.y*5.5-uT*.008)); float fz=min(z,420.); float f=1.-exp(-fz*uFogK*(.45+1.1*roll)*(1.+uStorm)); f*=mix(1.,.0,sky)*smoothstep(1.05,.2,uv.y); c=mix(c,fogc,clamp(f,0.,.92));
        float low=exp(-max(0.,g.y-1.2)*.55)*(.5+.8*fbm3(vec2(g.x*.22+uT*.10,g.y*.8-uT*.03))); c=mix(c,fogc,.16*low);
        // light streaming from the sun
        vec2 r=uv-uSunUv; float an=atan(r.y,r.x*1.9); float ray=fbm3(vec2(an*3.+7.,uT*.05))*fbm3(vec2(an*8.+3.,-uT*.07)); float open_=mix(clamp((z-60.)/420.,0.,.55),1.,sky); c+=uHaze*uShaft*(1.-.85*uNight)*(1.-uStorm*.7)*(.30+ray)*exp(-sd*3.4)*.55*open_;
        for(int i=0;i<4;i++){ vec4 b=uBeam[i]; if(b.w<=0.) continue; float cx=b.x-(g.y-b.z)*.62, e=abs(g.x-cx)/b.y; float k=smoothstep(1.12,.72,e)*(.62+.38*vn(vec2((g.x+g.y*.62)*3.5,uT*.05))); c+=vec3(1.5,1.05,.60)*k*b.w*(.21+.12*fbm3(g*.8+vec2(uT*.12,0.)))*smoothstep(0.,1.6,g.y-b.z+1.2); }
        c*=1.-.42*uDim; c*=uExp; if(uHeal>0.) c+=uHeal*vec3(1.,.85,.6)*.4; gl_FragColor=vec4(c,1.);
      }` });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -100; this.L = 0;
  }
  look(k) { const L = LOOK[k]; this.k = L; const u = this.u; u.uFog.value.fromArray(L.fog); u.uFogK.value = L.fogK; u.uHaze.value.fromArray(L.haze); u.uSunUv.value.fromArray(L.sunUv); u.uShaft.value = L.shafts; u.uWater.value = L.water; u.uExp.value = L.exp; return L; }
  size(a) { const P = 4096 / 2160, u = this.u; if (a < P) { u.uScale.value.set(a / P, 1); u.uOff.value.set(0, 0); } else { u.uScale.value.set(1, P / a); u.uOff.value.set(0, -(1 - P / a) * .38); } }
  begin() { this.L = 0; for (const c of this.u.uLC.value) c.set(0, 0, 0); }
  light(x, y, r, g, b) { if (this.L >= N) return; const i = this.L++; this.u.uLP.value[i].set(x, y, 1.5); this.u.uLC.value[i].set(r, g, b); }
}
