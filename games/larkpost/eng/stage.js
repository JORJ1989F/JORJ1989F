/* The picture: renderer, sun, sky light, quality and camera. Produced by Jack Orville Rose Jr. */
import { THREE, AIR, clamp, lerp, damp } from './base.js';
import { Lens } from './post.js';
import { setAniso } from './mats.js';
import { G as BG } from './beast.js';
import { wind } from './flora.js';
import { T as T3 } from './kit3.js';

/* most pixels drawn per frame, shadow size, blur, contact shade, grass, fur */
export const QUAL = {
  low:    { px: 1.0e6, sh: 1024, dof: 0, ao: 1, ms: 0, grass: .35, fur: 6 },
  medium: { px: 2.1e6, sh: 2048, dof: 1, ao: 1, ms: 2, grass: .65, fur: 10 },
  high:   { px: 3.7e6, sh: 3072, dof: 1, ao: 1, ms: 4, grass: 1, fur: 14 },
  ultra:  { px: 8.3e6, sh: 4096, dof: 1, ao: 1, ms: 4, grass: 1.3, fur: 18 }
};
const C = h => new THREE.Color(h);

export class Stage {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.setPixelRatio(1);
    setAniso(Math.min(8, r.capabilities.getMaxAnisotropy()));
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2('#888', 0);
    this.cam = new THREE.PerspectiveCamera(20, 16 / 9, 4, 160);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true;
    this.scene.add(this.sun, this.sun.target);
    this.fill = new THREE.DirectionalLight('#8aa', 0); this.scene.add(this.fill, this.fill.target);
    this.lamps = Array.from({ length: 4 }, () => { const l = new THREE.PointLight('#ffb060', 0, 9, 1.7); this.scene.add(l); return l; });
    this.lens = new Lens(r); this.pm = new THREE.PMREMGenerator(r); this.envs = new Map();
    this.look = new THREE.Vector3(); this.want = new THREE.Vector3(); this.dist = 30; this.wdist = 30; this.pitch = .56; this.yaw = Math.PI / 4;
    this.wyaw = this.yaw; this.wpitch = this.pitch; this.shake = 0; this.t = 0; this.slow = 0; this.fast = 0; this.scale = 1;
    this.quality(localStorageGet('lp-q') || 'auto');
  }
  guess() {
    const mob = /mobi|android|iphone|ipad/i.test(navigator.userAgent); if (mob) return 'low';
    let g = ''; try { const e = this.r.getContext().getExtension('WEBGL_debug_renderer_info'); g = e ? this.r.getContext().getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; } catch (e) { }
    if (/swiftshader|llvmpipe|software/i.test(g)) return 'low';
    if (/rtx|radeon rx|rx [5-9]\d{3}|m[1-9] (pro|max|ultra)|arc a7/i.test(g)) return 'ultra';
    if (/gtx|radeon|apple|geforce/i.test(g)) return 'high';
    return 'medium';
  }
  quality(n) {
    this.qname = n; const k = n === 'auto' ? this.guess() : n; this.qk = k; const q = this.q = QUAL[k] || QUAL.medium;
    this.scale = 1; this.lens.q = { ao: q.ao, dof: q.dof, shafts: 0, bloom: 1, samples: q.ms };
    BG.furShells = q.fur; this.sun.shadow.mapSize.set(q.sh, q.sh); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } this.w = 0;
  }
  resize() {
    const c = this.r.domElement, dpr = Math.min(window.devicePixelRatio || 1, 3), cw = c.clientWidth || innerWidth, ch = c.clientHeight || innerHeight;
    let W = cw * dpr, H = ch * dpr; const k4 = this.qk === 'ultra' && this.force4k ? Math.max(1, 2160 / H) : 1; W *= k4; H *= k4;
    const s = Math.min(1, Math.sqrt(this.q.px / (W * H))) * this.scale; W = Math.max(320, Math.round(W * s / 2) * 2); H = Math.max(180, Math.round(H * s / 2) * 2);
    if (W !== this.w || H !== this.h) { this.w = W; this.h = H; this.r.setSize(W, H, false); this.lens.size(W, H); }
    this.cam.aspect = W / H; this.cam.fov = this.cam.aspect < 1 ? 30 : 20; this.cam.updateProjectionMatrix();
  }
  /* th.sky: top, hor, gnd colours; sun: colour, power, direction; env: strength; room: true for lamp-lit interiors */
  light(th) {
    const L = th.light, d = new THREE.Vector3(...L.dir).normalize(); this.dir = d;
    this.sun.color.set(L.sun); this.sun.intensity = L.power; this.fill.color.set(L.fill || '#dfe8f4'); this.fill.intensity = (L.fillI ?? .55); this.fill.position.set(12, 9, 14);
    AIR.uSunDir.value.copy(d); AIR.uFogA.value.set(L.fog || L.hor); AIR.uFogS.value.set(L.fogS || L.sun); AIR.uFogD.value = L.fogD ?? .004; AIR.uFogH.value = L.fogH ?? .25; AIR.uFogY.value = L.fogY ?? -1; AIR.uWet.value = L.wet || 0; AIR.uSnow.value = L.snow || 0; AIR.uWind.value = L.wind ?? 1; AIR.uNightA.value = L.night || 0;
    BG.rim.value.set(L.sun).multiplyScalar(.16 * L.power / 3); BG.rimDir.value.copy(d);
    this.scene.environment = this.env(th.key || JSON.stringify(L), L); this.scene.environmentIntensity = L.env ?? 1;
    this.scene.background = th.bg === 'void' || !th.bg ? C(L.back || '#000') : C(th.bg);
    if (th.land && /void|drop/.test(th.edge || '')) { AIR.uFogD.value = .03; AIR.uFogH.value = .6; AIR.uFogY.value = -1.2; if (!L.back || L.back === '#000') this.scene.background = C(L.fog || L.hor); }
    const g = this.lens.grade; g.expo = L.expo ?? 1; g.con = L.con ?? 1.06; g.sat = L.sat ?? 1.08; g.tint.set(L.tint || '#fff'); g.lift.set(L.lift || '#000'); g.vig = L.vig ?? .34; g.bloom = L.bloom ?? .05; g.grain = .012; g.sharp = .22;
  }
  env(key, L) {
    if (this.envs.has(key)) return this.envs.get(key).texture;
    const s = new THREE.Scene(), d = new THREE.Vector3(...L.dir).normalize();
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, fog: false, toneMapped: false, uniforms: { a: { value: C(L.top) }, b: { value: C(L.hor) }, c: { value: C(L.gnd) }, d: { value: d }, s: { value: C(L.sun).multiplyScalar(L.sunGlow ?? 6) }, r: { value: L.room ? 1 : 0 }, w: { value: C(L.lamp || '#ffc080').multiplyScalar(L.lampI ?? 5) } },
      vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 v;uniform vec3 a,b,c,d,s,w;uniform float r;void main(){vec3 n=normalize(v);vec3 k=n.y>0.?mix(b,a,pow(n.y,.55)):mix(b,c,pow(-n.y,.35));
        if(r<.5){float q=max(dot(n,d),0.);k+=s*(pow(q,350.)*2.+pow(q,24.)*.12+pow(q,5.)*.05);float cl=smoothstep(.35,.8,sin(n.x*5.+sin(n.z*7.))*.5+.5)*smoothstep(.02,.3,n.y)*smoothstep(.95,.4,n.y);k+=b*cl*.35;}
        else{vec2 u=vec2(atan(n.z,n.x)*1.9,n.y*3.);vec2 f=abs(fract(u)-.5);float win=smoothstep(.22,.18,f.x)*smoothstep(.34,.3,f.y)*step(.12,n.y)*step(n.y,.62);k+=w*win*.55;float q=max(dot(n,d),0.);k+=s*pow(q,18.)*.4;}
        gl_FragColor=vec4(k,1.);}` });
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), m)); const rt = this.pm.fromScene(s, L.room ? .02 : .008, .1, 100); this.envs.set(key, rt); return rt.texture;
  }
  setLamps(list) { this.lamps.forEach((l, i) => { const p = list[i]; if (p) { l.position.set(p[0], p[1], p[2]); l.color.set(p[3] || '#ffb060'); l.userData.i = p[4] ?? 14; l.distance = p[5] || 9; l.intensity = l.userData.i; } else { l.intensity = 0; l.userData.i = 0; } }); }
  snap() { this.look.copy(this.want); this.dist = this.wdist; this.yaw = this.wyaw; this.pitch = this.wpitch; }
  frame(dt, draw = true) {
    this.t += dt; const t = this.t; AIR.uT.value = t; BG.time.value = t; wind.t.value = t; T3.value = t; this.resize();
    const k = 5; this.look.x = damp(this.look.x, this.want.x, k, dt); this.look.y = damp(this.look.y, this.want.y, 4, dt); this.look.z = damp(this.look.z, this.want.z, k, dt); this.dist = damp(this.dist, this.wdist, 3, dt); this.yaw = damp(this.yaw, this.wyaw, 3, dt); this.pitch = damp(this.pitch, this.wpitch, 3, dt);
    const c = this.cam, a = this.yaw, p = this.pitch, asp = c.aspect < 1 ? 1 / .78 : 1, D = this.dist * asp; this.shake = Math.max(0, this.shake - dt * 1.6); const s = this.shake * this.shake * .35;
    c.position.set(this.look.x + Math.sin(a) * Math.cos(p) * D + Math.sin(t * 61) * s, this.look.y + Math.sin(p) * D + Math.sin(t * 53) * s, this.look.z + Math.cos(a) * Math.cos(p) * D);
    this.roll = damp(this.roll || 0, this.wroll || 0, 3, dt); c.up.set(Math.sin(this.roll) * Math.cos(a), Math.cos(this.roll), -Math.sin(this.roll) * Math.sin(a)); c.lookAt(this.look.x + Math.sin(t * 47) * s * .5, this.look.y, this.look.z); c.near = Math.max(1, D - 30); c.far = D + 60; c.updateProjectionMatrix(); c.updateMatrixWorld();
    const R = this.shR || 15, S = this.sun; const q = 2 * R / this.q.sh, fx = Math.round(this.look.x / q) * q, fz = Math.round(this.look.z / q) * q; S.target.position.set(fx, this.look.y, fz); S.position.copy(S.target.position).addScaledVector(this.dir || new THREE.Vector3(1, 2, 1), 40);
    const sc = S.shadow.camera; if (sc.right !== R) { sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = 5; sc.far = 90; sc.updateProjectionMatrix(); } S.shadow.bias = -.0004; S.shadow.normalBias = .03; S.shadow.radius = 2.2;
    this.lamps.forEach((l, i) => { if (l.userData.i) l.intensity = l.userData.i * (.93 + .07 * Math.sin(t * 9 + i * 7) * Math.sin(t * 5.3 + i)); });
    this.lens.focus = D; this.lens.blur = this.blur ?? 1.1; if (draw) this.lens.render(this.scene, c, dt, null);
    BG.furPx.value = this.h / (2 * Math.tan(c.fov * Math.PI / 360));
    /* keep it smooth: draw fewer pixels if frames come late, more when there is room */
    if (this.qname === 'auto' && dt > 0 && !document.hidden) { if (dt > 1 / 42) { this.slow += dt; this.fast = 0; } else { this.fast += dt; this.slow = Math.max(0, this.slow - dt * .5); } if (this.slow > 1.2 && this.scale > .5) { this.scale = Math.max(.5, this.scale * .86); this.slow = 0; } if (this.fast > 8 && this.scale < 1) { this.scale = Math.min(1, this.scale * 1.08); this.fast = 0; } }
  }
}
export const localStorageGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
export const localStorageSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
