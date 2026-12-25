// Amberdeep. Produced by Jack Orville Rose Jr. Loads the soil photographs into one stack and makes materials that wrap them around any shape.
import * as THREE from 'three';
export const LAYERS = ['timber', 'loam', 'gravel', 'clay', 'shale', 'amber', 'basalt', 'ash', 'root', 'bone', 'magma', 'stone', 'grass'];
export const TEX = { value: null }, NRM = { value: null }, TIME = { value: 0 }, LAMP = { value: new THREE.Vector4(0, 0, 0, 0) }, GOLD = { value: 0 };
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('missing ' + src)); i.src = src; });
export async function loadLayers(size, tick) {
  const n = LAYERS.length, cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d', { willReadFrequently: true }); const C = new Uint8Array(size * size * 4 * n), N = new Uint8Array(size * size * 4 * n);
  await Promise.all(LAYERS.flatMap((l, i) => [[C, l + '_c'], [N, l + '_n']].map(async ([buf, f]) => { const im = await img('./tex/' + f + '.webp'); g.drawImage(im, 0, 0, size, size); buf.set(g.getImageData(0, 0, size, size).data, i * size * size * 4); tick?.(); })));
  const mk = (d, s) => { const t = new THREE.DataArrayTexture(d, size, size, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = s ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
  TEX.value = mk(C, 1); NRM.value = mk(N, 0);
}
export const image = async (src, srgb = 1) => { const t = new THREE.Texture(await img(src)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; };
export const NOISE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.1)*.27+vn(p*4.1+3.7)*.15+vn(p*8.3)*.08;}`;
export const TRI = /* glsl */`
precision highp sampler2DArray; uniform sampler2DArray uC,uN;
void triSample(vec3 p,vec3 n,float L,float sc,out vec3 col,out vec3 nn,out float ht){
  vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;p*=sc;col=vec3(0.);vec3 t=vec3(0.);ht=0.;vec4 s;
  if(w.z>.04){vec2 u=p.xy;col+=texture(uC,vec3(u,L)).rgb*w.z;s=texture(uN,vec3(u,L));t+=vec3(s.xy*2.-1.,0.)*w.z;ht+=s.z*w.z;}
  if(w.x>.04){vec2 u=p.zy;col+=texture(uC,vec3(u,L)).rgb*w.x;s=texture(uN,vec3(u,L));t+=vec3(0.,s.y*2.-1.,s.x*2.-1.)*w.x;ht+=s.z*w.x;}
  if(w.y>.04){vec2 u=p.xz;col+=texture(uC,vec3(u,L)).rgb*w.y;s=texture(uN,vec3(u,L));t+=vec3(s.x*2.-1.,0.,1.-s.y*2.)*w.y;ht+=s.z*w.y;}
  nn=t;}`;
// a material for props: layer photo wrapped from three sides, in the object's own space
export function wrapMat(layer, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: o.color ?? 0xffffff, roughness: o.rough ?? .85, metalness: o.metal ?? 0, vertexColors: !!o.vc, side: o.side ?? THREE.FrontSide });
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; } const L = LAYERS.indexOf(layer), sc = o.scale ?? .5, u = m.userData.u = { uC: TEX, uN: NRM, uTime: TIME, uHeat: { value: o.heat ?? 0 }, ...(o.uniforms || {}) };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP,vON;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvOP=position;vON=normal;${o.world ? 'vOP=(modelMatrix*vec4(position,1.)).xyz;vON=mat3(modelMatrix)*normal;' : ''}\n#ifdef USE_INSTANCING\nvOP+=vec3(instanceMatrix[3][0],instanceMatrix[3][1],0.)*1.7;\n#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE}${TRI}\nuniform float uTime,uHeat;varying vec3 vOP,vON;${o.pars || ''}vec3 tC,tN;float tH;`)
      .replace('#include <map_fragment>', `${o.cut || ''}triSample(vOP,normalize(vON),${L}.,${sc.toFixed(3)},tC,tN,tH);diffuseColor.rgb*=tC;${o.extra || ''}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=clamp(roughness+(.5-tH)*.25,.05,1.);`)
      .replace('#include <normal_fragment_maps>', `normal=normalize(normal+(viewMatrix*vec4(tN*${(o.bump ?? .9).toFixed(2)},0.)).xyz);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${o.heat ? 'totalEmissiveRadiance+=vec3(1.,.28,.05)*uHeat*smoothstep(.45,.1,tH+.12*sin(uTime*2.+vOP.x*3.));' : ''}${o.glow || ''}`); };
  m.customProgramCacheKey = () => 'wrap' + layer + JSON.stringify([sc, o.world, o.bump, !!o.heat, o.extra, o.glow, o.cut]); return m;
}
