// Drawing: turns the simulation state into a lit, realistic 3D picture.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { T, ENEMY } from '../data/tuning.js';
import { ZONES, LOOKS, VARIANTS } from '../data/zones.js';
import { QUALITY, QUALITY_ORDER, DYN, CAM } from '../data/quality.js';
import { SHEPHERD_KINDS } from '../data/story.js';
import { dxw, wrap } from './sim.js';
import { buildScenery } from './scenery.js';
import { jet, enemyModel, plushAnimal, crateModel, shieldBubble, materials, COL } from './models.js';
import { Particles, Marks, Debris } from './fx.js';

const W = T.worldW, PI = Math.PI, TAU = PI * 2, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), rs = () => Math.random() - 0.5;
const SHOT_KIND = { orb: 0, dart: 1, arc: 2, big: 3 }, SHOT_COL = { orb: [1, 0.36, 0.26], dart: [1, 0.3, 0.38], arc: [1, 0.66, 0.16], big: [1, 0.25, 0.6] };
const PSHOT_COL = { bolt: [0.5, 0.88, 1], wide: [0.6, 1, 0.7], strong: [1, 0.9, 0.5], homing: [0.85, 0.7, 1] };
const CRATE_COL = { power: 0xffd24a, wide: 0x6cf58a, strong: 0xffa63a, homing: 0xc9a0ff, bolt: 0x7fd8ff, burst: 0xffffff }, CRATE_LET = { power: 'P', wide: 'W', strong: 'S', homing: 'H', bolt: 'B', burst: '✦' };

export class View {
  constructor(canvas, opts) {
    this.opts = opts; this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false });
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(40, 1, 1, 3000); this.camU = 0; this.shake = 0; this.flash = 0; this.flashCool = 0; this.time = 0; this.scale = 1; this.avg = 16.7; this.calm = 0; this.lowT = 0;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.5); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true; this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.05; this.scene.add(this.sun, this.sun.target);
    this.lamps = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffa040, 0, 45, 1.6); this.scene.add(l); return l; });
    this.pLight = new THREE.PointLight(0xbfe0ff, 0, 22, 1.5); this.scene.add(this.pLight);
    this.fog = new THREE.Fog(0xffffff, 60, 1000); this.scene.fog = this.fog;
    this.sky = this.makeSky(); this.scene.add(this.sky);
    this.pmrem = new THREE.PMREMGenerator(r);
    this.smoke = new Particles(2600, false); this.sparks = new Particles(2600, true); this.marks = new Marks(1600);
    this.debris = new Debris(320, new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.4 }));
    this.scene.add(this.smoke.mesh, this.sparks.mesh, this.marks.mesh, this.debris.mesh);
    this.pool = { players: new Map(), enemies: new Map(), shepherds: new Map(), crates: new Map() }; this.bossView = null; this.allyMesh = null; this.sched = [];
    this.crateSprites = {}; for (const k in CRATE_LET) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = 'rgba(10,20,16,0.85)'; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.lineWidth = 8; x.strokeStyle = '#' + CRATE_COL[k].toString(16).padStart(6, '0'); x.stroke(); x.fillStyle = x.strokeStyle; x.font = 'bold 84px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(CRATE_LET[k], 64, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.crateSprites[k] = new THREE.SpriteMaterial({ map: t, depthTest: false, toneMapped: false }); }
    this.setQuality(opts.quality || 'auto'); this.resize();
  }
  makeSky() {
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uCloud: { value: 0.5 }, uTime: { value: 0 }, uDim: { value: 1 } },
      vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: `uniform vec3 uTop, uHor, uSun, uSunCol; uniform float uCloud, uTime, uDim; varying vec3 vDir;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
        void main(){ vec3 d = normalize(vDir); float h = max(0.0, d.y); vec3 c = mix(uHor, uTop, pow(h, 0.5));
          float s = max(0.0, dot(d, uSun)); c += uSunCol * (pow(s, 700.0) * 30.0 + pow(s, 30.0) * 0.3 + pow(s, 4.0) * 0.1) * uDim;
          vec2 q = d.xz / (d.y + 0.22) * 1.1 + vec2(uTime * 0.006, 0.0); float n = fbm(q * 1.6); float cl = smoothstep(1.0 - uCloud, 1.25 - uCloud, n) * smoothstep(0.0, 0.12, d.y);
          vec3 cc = mix(uHor, vec3(1.0), 0.55) * (0.35 + 0.75 * uDim) + uSunCol * pow(s, 5.0) * 0.5 * uDim; c = mix(c, cc, cl * 0.8);
          gl_FragColor = vec4(c, 1.0); }`,
    });
    const s = new THREE.Mesh(new THREE.SphereGeometry(2000, 32, 16), m); s.frustumCulled = false; s.renderOrder = -10; return s;
  }
  setQuality(name) {
    this.auto = name === 'auto'; const h = Math.max(window.innerHeight * (window.devicePixelRatio || 1), 720);
    this.qName = this.auto ? (h >= 2000 ? '4k' : h >= 1300 ? '1440p' : '1080p') : name; this.q = QUALITY[this.qName] || QUALITY['1080p']; this.applyQuality();
  }
  applyQuality() {
    const q = this.q; this.sun.shadow.mapSize.set(q.shadow, q.shadow); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    this.scale = 1; this.resize();
  }
  resize() {
    const w = Math.max(320, window.innerWidth), h = Math.max(200, window.innerHeight), dpr = window.devicePixelRatio || 1, q = this.q || QUALITY['1080p'];
    this.pr = Math.min(dpr, q.maxH / h) * this.scale; this.renderer.setPixelRatio(this.pr); this.renderer.setSize(w, h, false);
    this.aspect = w / h; this.viewW = T.viewH * this.aspect; this.w = w; this.h = h;
    const n = 1, k = n / CAM.dist, top = (CAM.bottom + T.viewH - CAM.eyeY) * k, bot = (CAM.bottom - CAM.eyeY) * k, hw = this.viewW / 2 * k;
    this.camera.projectionMatrix.makePerspective(-hw, hw, top, bot, n, 3000); this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
    const pw = Math.round(w * this.pr), ph = Math.round(h * this.pr);
    if (!this.composer || this.msaa !== q.msaa) {
      this.msaa = q.msaa; const rt = new THREE.WebGLRenderTarget(pw, ph, { type: THREE.HalfFloatType, samples: q.msaa });
      this.composer = new EffectComposer(this.renderer, rt); this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(pw, ph), 0.32, 0.7, 1.0); this.composer.addPass(this.bloom); this.composer.addPass(new OutputPass());
    }
    this.composer.setPixelRatio(this.pr); this.composer.setSize(w, h);
  }
  // keeps 60 fps by lowering the drawing size in small steps, never below 60%
  tune(ms) {
    if (!this.opts.dynamic) return; this.avg += (ms - this.avg) * 0.05; let s = this.scale;
    if (this.avg > DYN.down) { s -= DYN.step; this.calm = 0; } else if (this.avg < DYN.up && ++this.calm > DYN.calmFrames) s += DYN.step;
    s = Math.min(1, Math.max(DYN.min, s));
    if (s <= DYN.min && this.avg > DYN.down) { if (++this.lowT > DYN.dropAfter && this.auto) { const i = QUALITY_ORDER.indexOf(this.qName); if (i < QUALITY_ORDER.length - 1) { this.qName = QUALITY_ORDER[i + 1]; this.q = QUALITY[this.qName]; this.lowT = 0; this.avg = 16.7; this.applyQuality(); return; } } } else this.lowT = 0;
    if (s !== this.scale) { this.scale = s; this.calm = 0; this.avg = 16.7; this.resize(); }
  }

  // ---------- zone loading ----------
  loadZone(zi, variant = 'day') {
    if (this.zoneKey === zi + variant + this.qName) return; this.zoneKey = zi + variant + this.qName; this.zi = zi;
    for (const g of [this.gA, this.gB]) if (g) { this.scene.remove(g); }
    if (this.gA) this.gA.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    materials(this.q.tex);
    const sc = buildScenery(zi, this.q), look = sc.look, V = VARIANTS[variant], id = ZONES[zi].id; this.hf = sc.hf; this.look = look; this.variant = V; this.zid = id;
    // light shafts
    if (!look.cave) { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const x = cv.getContext('2d'), gr = x.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 256); const g2 = x.createLinearGradient(0, 0, 0, 256); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.3, 'rgba(0,0,0,1)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = g2; x.fillRect(0, 0, 64, 256);
      const rt = new THREE.CanvasTexture(cv), rm = new THREE.MeshBasicMaterial({ map: rt, transparent: true, opacity: id === 'valley' ? 0.16 : 0.09, blending: THREE.AdditiveBlending, depthWrite: false, color: look.sunCol, fog: false, side: THREE.DoubleSide });
      const n = id === 'salt' ? 0 : 26; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(5 + (i % 4) * 3, 70), rm); m.position.set(i * W / n + (i % 3) * 5, 30, -14 - (i % 5) * 7); m.rotation.z = -Math.atan2(look.sun[0], look.sun[1]) * 0.8; m.userData.anim = { type: 'ray', ph: i }; sc.group.add(m); } }
    this.gA = sc.group; this.gB = sc.group.clone(); const a = [], b = []; this.gA.traverse(o => a.push(o)); this.gB.traverse(o => b.push(o)); this.anims = sc.anim.slice();
    a.forEach((o, i) => { if (o.userData.anim) { b[i].userData.anim = o.userData.anim; this.anims.push({ type: o.userData.anim.type, o, d: o.userData.anim, off: 0 }, { type: o.userData.anim.type, o: b[i], d: o.userData.anim, off: 1 }); } });
    this.scene.add(this.gA, this.gB);
    // light, sky, fog
    const sunCol = new THREE.Color(V.sunCol || look.sunCol), sd = new THREE.Vector3(...look.sun).normalize(); this.sunDir = sd;
    this.sun.color.copy(sunCol); this.sun.intensity = look.sunI * V.sunMul; const u = this.sky.material.uniforms;
    u.uTop.value.set(look.sky[0]).multiplyScalar(V.skyMul); u.uHor.value.set(look.sky[1]).multiplyScalar(V.skyMul); u.uSun.value.copy(sd); u.uSunCol.value.copy(sunCol); u.uDim.value = V.sunMul; u.uCloud.value = look.cave ? -1 : V.rain ? 0.95 : id === 'salt' ? 0.4 : id === 'snow' ? 0.62 : 0.52;
    this.fog.color.set(look.fog).multiplyScalar(V.skyMul); this.fog.near = look.cave ? 50 : 70; this.fog.far = look.fogFar / V.fogMul; if (look.cave) this.fog.far = look.fogFar;
    this.hemi.color.set(look.sky[0]).multiplyScalar(V.skyMul); this.hemi.groundColor.set(look.ground[1]).multiplyScalar(V.skyMul); this.hemi.intensity = look.cave ? 0.2 : 0.3;
    const es = new THREE.Scene(), sky2 = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 12), this.sky.material); es.add(sky2); const gd = new THREE.Mesh(new THREE.CircleGeometry(100, 16).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(look.ground[0]).multiplyScalar(0.6 * V.skyMul * (0.3 + 0.7 * V.sunMul)) })); gd.position.y = -2; es.add(gd);
    if (look.cave) for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(6, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffa040).multiplyScalar(6) })); s.position.set(Math.cos(i) * 60, 30 + (i % 2) * 20, Math.sin(i * 2.2) * 60); es.add(s); }
    if (this.envRT) this.envRT.dispose(); this.envRT = this.pmrem.fromScene(es, 0, 1, 500); this.scene.environment = this.envRT.texture; this.scene.environmentIntensity = look.env * Math.max(0.25, V.skyMul);
    sky2.geometry.dispose(); gd.geometry.dispose();
    this.pLight.intensity = look.cave ? 60 : variant === 'night' ? 80 : 0;
    this.debris.mesh.material.color.set(look.ground[1]);
    this.renderer.shadowMap.needsUpdate = true;
  }

  ex(x) { return this.camU + dxw(x, wrap(this.camU)); }
  toScreen(x, y) { return [(this.ex(x) - this.camX) / this.viewW + 0.5, 1 - (y - CAM.bottom) / T.viewH]; }
  toWorld(nx, ny) { return [wrap(this.camX + (nx - 0.5) * this.viewW), CAM.bottom + (1 - ny) * T.viewH]; }

  // ---------- per-frame sync ----------
  sync(sim, dt, evs) {
    this.time += dt; const t = this.time, zi = sim.zi;
    // camera
    const live = sim.players.filter(p => !p.out); let tgt = this.camU;
    if (live.length === 1) { const p = live[0]; tgt = this.ex(p.x) + p.face * T.camLead * Math.min(this.viewW, 54); }
    else if (live.length > 1) { const a = this.ex(live[0].x), b = this.ex(live[1].x); tgt = (a + b) / 2; }
    this.camU += (tgt - this.camU) * (1 - Math.exp(-dt * 3.2));
    if (live.length === 1) { const px = this.ex(live[0].x), lim = this.viewW * 0.42; if (px - this.camU > lim) this.camU = px - lim; if (this.camU - px > lim) this.camU = px + lim; }
    this.shake = Math.max(0, this.shake - dt * 2.2); const sh = this.opts.shake ? this.shake * this.shake : 0;
    this.camX = this.camU + Math.sin(t * 91) * sh * 0.5; const cy = CAM.eyeY + Math.cos(t * 77) * sh * 0.5;
    this.camera.position.set(this.camX, cy, CAM.dist); this.camera.rotation.set(0, 0, 0); this.camera.updateMatrixWorld(); this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert();
    this.sky.position.copy(this.camera.position); this.sky.material.uniforms.uTime.value = t;
    const base = Math.floor(this.camU / W) * W; if (this.gA) { this.gA.position.x = base; this.gB.position.x = base + (this.camU - base > W / 2 ? W : -W); }
    // sun and shadows follow the camera
    const sx = Math.round(this.camU / 2) * 2; this.sun.target.position.set(sx, 6, -8); this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 160);
    const sc = this.sun.shadow.camera, hw = this.viewW / 2 + 16; if (sc.right !== hw) { sc.left = -hw; sc.right = hw; sc.top = 46; sc.bottom = -34; sc.near = 10; sc.far = 420; sc.updateProjectionMatrix(); }
    if (this.look.cave) { for (let i = 0; i < 3; i++) { const lx = (Math.floor(this.camU / 30) + i - 1) * 30 + 15; this.lamps[i].position.set(lx, sim.ceil - 3.5, -3); this.lamps[i].intensity = 260 + 40 * Math.sin(t * 3 + lx); } } else for (const l of this.lamps) l.intensity = 0;
    if (live[0]) this.pLight.position.set(this.ex(live[0].x), live[0].y + 1, 4);
    this.marks.begin();
    this.syncPlayers(sim, dt, t); this.syncEnemies(sim, dt, t); this.syncBoss(sim, dt, t); this.syncShepherds(sim, dt, t); this.syncCrates(sim, dt, t); this.syncShots(sim, t);
    for (const e of evs) this.onEvent(e, sim);
    this.runSched(dt); this.ambient(sim, dt, t); this.animate(dt, t);
    this.smoke.update(dt); this.sparks.update(dt); this.debris.update(dt, (x, z) => this.hf ? this.hf(wrap(x), Math.max(-200, Math.min(12, z))) : 0); this.marks.end(t);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 3); this.flashCool -= dt; this.renderer.toneMappingExposure = (this.opts.exposure || 1) * (1 + this.flash * 0.9);
  }
  render() { this.composer.render(); }

  syncPool(map, list, make, upd) {
    for (const v of map.values()) v.seen = false;
    for (const o of list) { let v = map.get(o.id); if (!v) { v = make(o); map.set(o.id, v); this.scene.add(v.g); } v.seen = true; upd(o, v); }
    for (const [k, v] of map) if (!v.seen) { this.scene.remove(v.g); map.delete(k); }
  }
  syncPlayers(sim, dt, t) {
    this.syncPool(this.pool.players, sim.players.filter(p => !p.out).map(p => (p.id = 'p' + p.i, p)), p => { const g = new THREE.Group(), m = jet(p.i ? 1 : 0); g.add(m); return { g, m, yaw: 0 }; }, (p, v) => {
      v.g.visible = p.alive; if (!p.alive) return;
      v.g.position.set(this.ex(p.x), p.y, 0); const ty = p.face > 0 ? 0 : PI; let d = ty - v.yaw; v.yaw += d * Math.min(1, dt / Math.max(0.02, T.player.turnTime * 0.6));
      v.g.rotation.y = v.yaw; const k = Math.abs(Math.sin(v.yaw)); v.m.rotation.x = -p.vy / T.player.speed * 0.75 * p.face + k * 0.9; v.m.rotation.z = p.vy / T.player.speed * 0.22;
      const sp = Math.hypot(p.vx, p.vy) / T.player.speed; v.m.userData.flame.scale.set(0.5 + sp * 0.9 + rs() * 0.15, 1, 1);
      v.m.userData.core.visible = false; if (this.opts.showHit) this.marks.add(this.ex(p.x), p.y, 0.45, p.hitR * 1.1, p.hitR * 1.1, 0, 7, 1, 0.55, 0.2, 1.6);
      if (p.inv > 0) this.marks.add(this.ex(p.x), p.y, 0.4, 2.4, 2.4, 0, 7, 0.6, 0.9, 1, 0.5 + 0.5 * Math.sin(t * 18));
      if (p.shield > 0) this.marks.add(this.ex(p.x), p.y, 0.4, 2.0, 2.0, 0, 7, 0.4, 1, 0.6, 0.7);
      if (p.burstT > 0) { const r = (1 - p.burstT / T.player.burstTime) * T.player.burstR; this.marks.add(this.ex(p.x), p.y, 0.4, r, r, 0, 7, 0.7, 0.9, 1, 2 * p.burstT / T.player.burstTime); }
      if (sp > 0.3 && Math.random() < 0.5) this.smoke.spawn(this.ex(p.x) - p.face * 1.9, p.y + rs() * 0.1, rs() * 0.2, -p.face * 2, 0.3, 0, 0.5, 0.15, 0.6, 1, 1, 1, 0.16, 0, 1);
    });
  }
  syncEnemies(sim, dt, t) {
    this.syncPool(this.pool.enemies, sim.enemies, e => { const g = new THREE.Group(), m = enemyModel(e.type); g.add(m); const f = new THREE.Mesh(this.flashGeo || (this.flashGeo = new THREE.SphereGeometry(1, 10, 8)), this.flashMat || (this.flashMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.9, 0.7), transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false }))); f.scale.setScalar(e.r * 1.15); f.visible = false; g.add(f); return { g, m, f, sp: 0 }; }, (e, v) => {
      const x = this.ex(e.x), g = v.g, m = v.m; g.position.set(x, e.y, 0); v.f.visible = e.flash > 0;
      const sIn = e.spawnT > 0 ? Math.max(0.05, 1 - e.spawnT / 0.6) : 1; g.scale.setScalar(sIn); if (e.spawnT > 0) this.marks.add(x, e.y, 0.4, 1.6 * (1.2 - sIn) + e.r, 1.6 * (1.2 - sIn) + e.r, 0, 7, 1, 0.6, 0.2, 1);
      switch (e.type) {
        case 'gleaner': m.rotation.z = Math.sin(t * 3 + e.ph) * 0.12; m.rotation.y = t * 0.8; if (e.st === 'lift' || e.st === 'grab') this.marks.add(x, e.y - 1.4, 0.3, 0.12, 1.0, 0, 5, 1, 0.7, 0.2, 0.7); break;
        case 'skitter': g.rotation.y = e.face > 0 ? 0 : PI; m.rotation.x = Math.sin(t * 6 + e.ph) * 0.5; break;
        case 'lobber': m.rotation.y = t * 1.2; break;
        case 'shieldwing': { const ty = (e.sface || 1) > 0 ? PI : 0; g.rotation.y += (ty - g.rotation.y) * Math.min(1, dt * 6); if (e.flipT > 0) this.marks.add(x, e.y, 0.4, 1.7, 1.7, 0, 7, 0.4, 0.85, 1, 0.5); break; }
        case 'bramble': m.rotation.x = t * 0.5; m.rotation.y = t * 0.7; break;
        case 'thresher': m.rotation.z = -t * 14; break;
        case 'lancer': g.rotation.y = e.face > 0 ? 0 : PI; m.rotation.x = t * (e.st === 'dash' ? 30 : 3);
          if (e.st === 'warn') this.marks.add(x + e.face * 21, e.y, 0.3, 21, 0.28, 0, 6, 1, 0.3, 0.3, 1.4);
          if (e.st === 'dash') this.sparks.spawn(x - e.face * 1.5, e.y, 0, -e.face * 4, rs(), 0, 0.25, 0.7, 0.1, 3, 1.2, 0.6); break;
        case 'kite': m.rotation.z = (e.g.ang || 0) + PI / 4; if (e.gi === 0 && e.g.b && !e.g.b.dead && e.spawnT <= 0 && e.g.b.spawnT <= 0) { const bx = this.ex(e.g.b.x), dx = bx - x, dy = e.g.b.y - e.y; this.marks.add((x + bx) / 2, (e.y + e.g.b.y) / 2, 0.3, Math.hypot(dx, dy) / 2, 0.32, Math.atan2(dy, dx), 5, 1, 0.2, 0.4, 1); } break;
        case 'burrower': g.visible = e.st !== 'under' && e.st !== 'warn'; m.rotation.y = t * 7; if (!g.visible) { const gy = sim.ground(e.x); if (Math.random() < 0.6) this.smoke.spawn(x + rs(), gy + 0.2, rs() * 2, rs() * 2, 1 + rnd(2), rs(), 0.7, 0.5, 1.6, ...this.dustCol(), 0.5, 2, 1); if (e.st === 'warn') { this.marks.add(x, gy + 3, 0.3, 0.35, 3, 0, 8, 1, 0.4, 0.2, 2); this.marks.add(x, gy + 0.4, 0.3, 2.4, 0.5, 0, 7, 1, 0.3, 0.2, 1.5); } } break;
        case 'warden': m.rotation.z = t * 0.7; if (e.warn > 0) { const k = 1 - e.warn / (T.boss.warn * sim.diff.warn); this.marks.add(x, e.y, 0.4, 2 + k * 2.5, 2 + k * 2.5, 0, 7, 1, 0.3, 0.25, 2); } break;
        case 'mine': m.rotation.y = t * 2 + e.ph; m.rotation.x = t; this.marks.add(x, e.y, 0.3, 0.9, 0.9, 0, 9, 1, 0.15, 0.1, 0.5 + 0.5 * Math.sin(t * 10 + e.ph)); break;
        case 'roller': v.sp -= e.vx * dt / 1.1; m.rotation.z = v.sp; if (Math.random() < 0.4) this.smoke.spawn(x, e.y - 0.9, rs() * 2, rs(), 0.8, 0, 0.6, 0.4, 1.4, ...this.dustCol(), 0.4, 1, 1); break;
      }
    });
  }
  bossMeshes(b) {
    const id = b.id, g = new THREE.Group(), parts = [];
    const one = (type, s = 1) => { const m = enemyModel(type); m.scale.setScalar(s); g.add(m); return m; };
    if (id === 'saltgrinder') { const m = one('saltgrinder'); const d1 = one('grinderDrum'), d2 = one('grinderDrum'); parts.push({ m, d1, d2 }); }
    else if (id === 'augers') { for (let i = 0; i < 2; i++) { const h = new THREE.Group(), m = enemyModel('auger'); m.scale.setScalar(0.62); h.add(m); const sb = shieldBubble(3.1); h.add(sb); g.add(h); parts.push({ h, m, sb }); } }
    else if (id === 'foremanpair') { for (let i = 0; i < 2; i++) parts.push({ m: one('foreman', 0.95) }); }
    else if (id === 'loom') { parts.push({ m: one('loomCore') }); for (let i = 0; i < 4; i++) parts.push({ m: one('loomArm') }); }
    else if (id === 'keel') { const m = jet(2); m.scale.setScalar(1.5); g.add(m); parts.push({ m }); }
    else parts.push({ m: one(id) });
    const f = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3), transparent: true, opacity: 0.35, depthWrite: false })); g.add(f);
    this.scene.add(g); return { b, g, parts, f, id, yaw: 0 };
  }
  syncBoss(sim, dt, t) {
    const b = sim.boss;
    if (this.bossView && this.bossView.b !== b) { this.scene.remove(this.bossView.g); this.bossView = null; }
    if (!b) return; if (!this.bossView) this.bossView = this.bossMeshes(b);
    const v = this.bossView, x = this.ex(b.x), P = v.parts, pp = b.pp, px = i => this.ex(pp[i].x), tp = sim.target(b), face = dxw(tp.x, b.x) > 0 ? 1 : -1;
    v.f.visible = false; // hits show as sparks, so rapid fire never hides or strobes the boss
    const wob = b.breakT > 0 ? Math.sin(t * 50) * 0.08 : 0;
    if (v.id === 'saltgrinder') { P[0].m.position.set(x, b.y + wob, -0.5); P[0].d1.position.set(x + 5.9, b.y + 1.9, -0.5); P[0].d2.position.set(x - 5.9, b.y + 1.9, -0.5); P[0].d1.rotation.z = -t * 4; P[0].d2.rotation.z = t * 4;
      for (const s of [-1, 1]) if (Math.random() < 0.7) this.smoke.spawn(x + s * 6.5 + rs(), b.y + 0.5, 1 + rs(), s * rnd(1, 4), rnd(1, 3), rs(), 1.1, 0.8, 3, ...this.dustCol(), 0.55, 1.5, 0.6);
      if (Math.random() < 0.3) this.smoke.spawn(x - 2.6, b.y + 6, -0.5, rs(), 2.5, 0, 1.6, 0.5, 2.2, 0.1, 0.1, 0.1, 0.5, -0.5, 0.3); }
    else if (v.id === 'augers') { for (let i = 0; i < 2; i++) { const h = P[i].h; h.position.set(px(i), pp[i].y, 0); const ty = face > 0 ? 0 : PI; h.rotation.y += (ty - h.rotation.y) * Math.min(1, dt * 4); P[i].m.rotation.x = t * 5 * (i ? -1 : 1); P[i].sb.visible = pp[i].shield; P[i].sb.scale.setScalar(1 + 0.03 * Math.sin(t * 9)); } }
    else if (v.id === 'foremanpair') { for (let i = 0; i < 2; i++) { P[i].m.position.set(px(i), pp[i].y, 0); P[i].m.rotation.y = t; } }
    else if (v.id === 'loom') { P[0].m.position.set(x, b.y, -1); P[0].m.rotation.z = Math.sin(t * 0.5) * 0.2; P[0].m.scale.setScalar(1.15 + wob); for (let i = 1; i < 5; i++) { P[i].m.position.set(px(i), pp[i].y, 0); P[i].m.rotation.z = -t; const dx = px(i) - x, dy = pp[i].y - b.y; this.marks.add((x + px(i)) / 2, (b.y + pp[i].y) / 2, -0.2, Math.hypot(dx, dy) / 2, 0.1, Math.atan2(dy, dx), 5, 1, 0.6, 0.15, 0.35); } }
    else if (v.id === 'keel') { const m = P[0].m; m.position.set(x, b.y, 0); const ty = face > 0 ? 0 : PI; v.yaw += (ty - v.yaw) * Math.min(1, dt * 6); m.rotation.y = v.yaw; m.rotation.x = -b.vy / 14 * 0.6 * face; m.userData.core.visible = false; }
    else { const m = P[0].m; m.position.set(x, b.y + wob, 0); if (v.id === 'foreman') m.rotation.y = t; if (v.id === 'baler') m.rotation.z = Math.sin(t * 1.5) * 0.06 + b.vx * 0.01; if (v.id === 'whiteout') { m.rotation.z = -b.vx * 0.012; if (Math.random() < 0.5) this.smoke.spawn(x + rs() * 8, b.y + 1.5 + rs() * 2, rs() * 2, rs() * 3, -1, 0, 1.2, 0.4, 1.6, 0.9, 0.95, 1, 0.3, 1, 0.5); } }
    // weak point glow, tells, beams
    for (let i = 0; i < pp.length; i++) if (pp[i].weak && !pp[i].shield) this.marks.add(px(i), pp[i].y, 0.3, pp[i].r * 1.25, pp[i].r * 1.25, 0, 7, 1, 0.75, 0.3, 0.5 + 0.3 * Math.sin(t * 6));
    if (b.warnT > 0 && b.next) { const o = sim.origin(b, b.next[1].from), k = 1 - b.warnT / (T.boss.warn * sim.diff.warn), ox = this.ex(o.x); this.marks.add(ox, o.y, 0.4, 1.5 + k * 3, 1.5 + k * 3, 0, 7, 1, 0.3, 0.25, 2.5);
      if (b.next[0] === 'beam') { const o0 = sim.origin(b, 0), x0 = this.ex(o0.x); for (const a of [b.beamA0, b.beamA0 + b.next[1].sweep]) this.marks.add(x0 + Math.cos(a) * 18, o0.y + Math.sin(a) * 18, 0.3, 18, 0.25, a, 6, 1, 0.3, 0.3, 1.5); }
      if (b.next[0] === 'link') { const dx = px(1) - px(0), dy = pp[1].y - pp[0].y; this.marks.add((px(0) + px(1)) / 2, (pp[0].y + pp[1].y) / 2, 0.3, Math.hypot(dx, dy) / 2, 0.25, Math.atan2(dy, dx), 6, 1, 0.3, 0.3, 1.5); }
      if (b.next[0] === 'dash') { const a = Math.atan2(tp.y - b.y, dxw(tp.x, b.x)); this.marks.add(x + Math.cos(a) * 12, b.y + Math.sin(a) * 12, 0.3, 12, 0.3, a, 6, 1, 0.3, 0.3, 1.5); } }
    if (b.beam && b.beam.on) { const o0 = sim.origin(b, 0), x0 = this.ex(o0.x), a = b.beam.ang; this.marks.add(x0 + Math.cos(a) * 18, o0.y + Math.sin(a) * 18, 0.3, 18, 0.9, a, 5, 1, 0.35, 0.25, 1.6); for (let i = 0; i < 2; i++) { const d = rnd(4, 36); this.sparks.spawn(x0 + Math.cos(a) * d, o0.y + Math.sin(a) * d, 0, rs() * 6, rs() * 6, 0, 0.3, 0.5, 0.1, 3, 1, 0.5); } }
    if (b.link > 0) { const dx = px(1) - px(0), dy = pp[1].y - pp[0].y, live = b.link < b.linkLen - 0.5; this.marks.add((px(0) + px(1)) / 2, (pp[0].y + pp[1].y) / 2, 0.3, Math.hypot(dx, dy) / 2, live ? 0.7 : 0.25, Math.atan2(dy, dx), live ? 5 : 6, 1, 0.3, 0.35, 1.5); }
    for (const c of sim.columns) { const cx = this.ex(c.x), gy = sim.ground(c.x), hh = (sim.ceil + 6 - gy) / 2; if (c.t > 0) { this.marks.add(cx, gy + hh, 0.3, c.w / 2, hh, 0, 8, 1, 0.35, 0.25, 2); this.marks.add(cx, gy + 0.3, 0.3, c.w / 2, 0.25, 0, 5, 1, 0.3, 0.2, 0.8); } else { this.marks.add(cx, gy + hh, 0.3, hh, c.w / 2, PI / 2, 5, this.zid === 'snow' ? 0.8 : 1, this.zid === 'snow' ? 0.9 : 0.5, this.zid === 'snow' ? 1 : 0.3, 1.2); for (let i = 0; i < 3; i++) this.smoke.spawn(cx + rs() * c.w, gy + rnd(hh * 2), rs(), rs() * 2, -rnd(10, 22), 0, 0.5, 0.8, 1.6, ...this.dustCol(), 0.7, 0, 0); } }
    if (sim.ally) { if (!this.allyMesh) { this.allyMesh = jet(2); this.allyMesh.userData.core.visible = false; this.scene.add(this.allyMesh); } this.allyMesh.visible = true; this.allyMesh.position.set(this.ex(sim.ally.x), sim.ally.y, -0.5); this.allyMesh.rotation.y = sim.ally.face > 0 ? 0 : PI; } else if (this.allyMesh) this.allyMesh.visible = false;
  }
  syncShepherds(sim, dt, t) {
    this.syncPool(this.pool.shepherds, sim.shepherds.filter(s => s.st !== 'lost'), s => ({ g: plushAnimal(SHEPHERD_KINDS[s.id % SHEPHERD_KINDS.length], [COL.ember, 0x2a7de1, 0xffc93a, 0x2e9e5b][s.id % 4]), yaw: 0 }), (s, v) => {
      const g = v.g, x = this.ex(s.x); g.position.set(x, s.y, s.st === 'ground' ? -0.6 : 0); g.scale.setScalar(1.15);
      if (s.st === 'ground') { const ty = s.dir >= 0 ? -0.95 : 0.95 - PI; v.yaw += (ty - v.yaw) * Math.min(1, dt * 4); g.rotation.set(0, v.yaw, Math.sin(t * 2 + s.id) * 0.05); g.position.y += Math.abs(Math.sin(t * 5 + s.id)) * (s.dir ? 0.08 : 0); if (s.claim) g.rotation.z = Math.sin(t * 14) * 0.12; }
      else if (s.st === 'held') g.rotation.set(0, t * 3, Math.sin(t * 12) * 0.25);
      else if (s.st === 'falling') { g.rotation.set(Math.sin(t * 5 + s.id) * 0.5, t * 4, Math.sin(t * 7) * 0.5); this.marks.add(x, s.y + 0.8, 0.3, 1.5, 1.5, 0, 7, 1, 0.8, 0.3, 0.8 + 0.6 * Math.sin(t * 12)); }
      else g.rotation.set(0, -0.95, Math.sin(t * 4 + s.id) * 0.2);
    });
  }
  syncCrates(sim, dt, t) {
    this.syncPool(this.pool.crates, sim.crates, c => { const g = new THREE.Group(), m = crateModel(); g.add(m); const s = new THREE.Sprite(this.crateSprites.power); s.scale.setScalar(1.7); s.position.set(0, 0, 1); s.renderOrder = 16; g.add(s); return { g, s }; }, (c, v) => {
      v.g.position.set(this.ex(c.x), c.y + Math.sin(t * 2) * 0.2, 0); v.g.rotation.z = Math.sin(t * 1.5) * 0.08; const k = c.kinds[c.k]; v.s.material = this.crateSprites[k]; const cc = CRATE_COL[k];
      this.marks.add(v.g.position.x, c.y, 0.2, 2.2, 2.2, 0, 7, (cc >> 16 & 255) / 255, (cc >> 8 & 255) / 255, (cc & 255) / 255, 0.8 + 0.4 * Math.sin(t * 5)); v.g.visible = c.life > 4 || Math.sin(t * 20) > -0.3;
    });
  }
  syncShots(sim, t) {
    for (const s of sim.pshots) { const c = PSHOT_COL[s.kind] || PSHOT_COL.bolt, big = s.kind === 'strong' ? 1.5 : 1; this.marks.add(this.ex(s.x), s.y, 0.2, 1.3 * big, 0.26 * big, Math.atan2(s.vy, s.vx), 4, c[0], c[1], c[2], 1.3); }
    for (const s of sim.eshots) { const c = SHOT_COL[s.kind], k = SHOT_KIND[s.kind]; if (k === 1) this.marks.add(this.ex(s.x), s.y, 0.5, s.r * 3.6, s.r * 1.7, Math.atan2(s.vy, s.vx), 1, c[0], c[1], c[2], 1); else this.marks.add(this.ex(s.x), s.y, 0.5, s.r * 2.1, s.r * 2.1, 0, k, c[0], c[1], c[2], 1); }
  }

  // ---------- effects ----------
  dustCol() { const c = this._dc || (this._dc = new THREE.Color()); c.set(this.look.ground[0]).multiplyScalar(0.8 * Math.max(0.2, this.variant.skyMul)); return [c.r, c.g, c.b]; }
  boom(x, y, s, col = COL.gun) {
    const n = Math.floor(10 * s) + 6;
    for (let i = 0; i < n; i++) { const a = rnd(TAU), v = rnd(3, 13) * Math.sqrt(s); this.sparks.spawn(x, y, 0, Math.cos(a) * v, Math.sin(a) * v, rs() * 4, rnd(0.25, 0.6), 0.5 * s, 0.05, 3, 1.5 + rnd(1), 0.5, 1, 6, 1.5); }
    this.sparks.spawn(x, y, 0.2, 0, 0, 0, 0.18, 1.2 * s, 3.6 * s, 3, 2.2, 1.4);
    for (let i = 0; i < n * 0.7; i++) { const a = rnd(TAU), v = rnd(0.5, 4) * Math.sqrt(s); this.smoke.spawn(x + rs() * s, y + rs() * s, rs(), Math.cos(a) * v, Math.sin(a) * v + 1, rs() * 2, rnd(0.8, 1.8), 0.6 * s, 2.2 * s, 0.16, 0.15, 0.14, 0.7, -0.6, 1.2, rs() * 2); }
    for (let i = 0; i < 5; i++) { const a = rnd(TAU), v = rnd(4, 11); this.debris.spawn(x, y, 0, Math.cos(a) * v, Math.sin(a) * v + 3, rs() * 5, rnd(0.25, 0.5) * Math.sqrt(s), i % 2 ? col : COL.harvest); }
  }
  dust(x, y, n = 8, s = 1) { for (let i = 0; i < n; i++) this.smoke.spawn(x + rs() * 2 * s, y + rnd(0.5), rs() * 2, rs() * 5 * s, rnd(0.5, 4) * s, rs() * 2, rnd(0.7, 1.5), 0.5 * s, 2.4 * s, ...this.dustCol(), 0.6, 1.5, 1.2, rs()); }
  sparkle(x, y, r, g, b, n = 12) { for (let i = 0; i < n; i++) { const a = rnd(TAU), v = rnd(2, 8); this.sparks.spawn(x, y, 0.3, Math.cos(a) * v, Math.sin(a) * v, 0, rnd(0.4, 0.9), 0.35, 0.02, r * 2.5, g * 2.5, b * 2.5, 1, 3, 2); } }
  doFlash(a) { if (this.flashCool > 0) return; this.flashCool = 0.4; this.flash = Math.max(this.flash, a); }
  later(t, fn) { this.sched.push({ t, fn }); }
  runSched(dt) { for (const s of this.sched) { s.t -= dt; if (s.t <= 0) s.fn(); } this.sched = this.sched.filter(s => s.t > 0); }
  onEvent(e, sim) {
    const x = e.x !== undefined ? this.ex(e.x) : 0, y = e.y;
    switch (e.t) {
      case 'shot': this.sparks.spawn(x + sim.players[e.i].face * 1.7, y, 0.2, 0, 0, 0, 0.06, 0.5, 0.1, 2, 2.5, 3); break;
      case 'hit': this.sparkle(x, y, 1, 0.8, 0.4, 3); break;
      case 'hitWeak': this.sparkle(x, y, 1, 0.5, 0.3, 4); break;
      case 'deflect': this.sparkle(x, y, 0.4, 0.8, 1, 3); break;
      case 'spark': if (e.g) this.dust(x, y, 2, 0.5); break;
      case 'kill': this.boom(x, y, Math.max(0.6, e.r)); this.shake = Math.min(1, this.shake + 0.15 * e.r); break;
      case 'boom': this.boom(x, y, e.s || 1); break;
      case 'fizz': this.dust(x, y, 4, 0.5); break;
      case 'playerDie': this.boom(x, y, 2.2, COL.chalk); this.shake = Math.min(1.2, this.shake + 0.8); this.doFlash(0.5); for (let i = 0; i < 6; i++) this.debris.spawn(x, y, 0, rs() * 14, rnd(2, 10), rs() * 6, 0.4, i % 2 ? COL.chalk : COL.ember); break;
      case 'shieldPop': this.sparkle(x, y, 0.4, 1, 0.6, 24); break;
      case 'respawn': { const p = sim.players[e.i]; this.sparkle(this.ex(p.x), p.y, 0.6, 0.9, 1, 20); break; }
      case 'burst': this.doFlash(0.7); this.shake = Math.min(1.2, this.shake + 0.6); for (let i = 0; i < 40; i++) { const a = rnd(TAU), v = rnd(14, 32); this.sparks.spawn(x, y, 0.2, Math.cos(a) * v, Math.sin(a) * v, 0, rnd(0.4, 0.9), 0.9, 0.1, 1.6, 2.4, 3, 1, 0, 1); } break;
      case 'catch': this.sparkle(x, y, 1, 0.75, 0.3, 18); break;
      case 'deliver': this.sparkle(x, y + 1, 0.4, 1, 0.5, 18); this.dust(x, y, 4, 0.5); break;
      case 'landed': this.dust(x, y, 5, 0.6); break;
      case 'lost': this.smoke.spawn(x, y, 0, 0, 2, 0, 1.2, 1, 3, 0.05, 0.05, 0.05, 0.6); break;
      case 'dropped': this.sparkle(x, y, 1, 0.9, 0.5, 8); break;
      case 'taken': case 'grab': this.sparkle(x, y - 1.5, 1, 0.6, 0.1, 6); break;
      case 'collect': { const c = CRATE_COL[e.kind]; this.sparkle(x, y, (c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255, 24); break; }
      case 'burst_up': this.dust(x, y, 16, 1.3); for (let i = 0; i < 5; i++) this.debris.spawn(x, y + 0.5, rs() * 2, rs() * 8, rnd(5, 11), rs() * 4, rnd(0.2, 0.45), this.look.ground[1]); this.shake = Math.min(1, this.shake + 0.2); break;
      case 'dig': this.dust(x, y, 10, 1); break;
      case 'warn': if (e.dust) this.dust(x, y, 6, 0.8); break;
      case 'dash': this.sparkle(x, y, 1, 0.4, 0.3, 8); break;
      case 'column': { const gy = sim.ground(e.x); this.dust(x, gy, 14, 1.6); for (let i = 0; i < 6; i++) this.debris.spawn(x + rs() * 2, sim.ceil + rnd(4), rs() * 3, rs() * 3, -rnd(10, 25), 0, rnd(0.3, 0.7), this.zid === 'snow' ? 0xf4f8fc : this.look.ground[1]); this.shake = Math.min(1, this.shake + 0.25); break; }
      case 'bossTell': break;
      case 'bossFire': this.sparkle(x, y, 1, 0.4, 0.3, 10); break;
      case 'bossIn': this.shake = Math.min(1.2, this.shake + 0.7); break;
      case 'swap': this.sparkle(x, y, 0.4, 0.85, 1, 20); break;
      case 'phase': {
        // the wow moment: the boss tears the scenery apart
        this.shake = 1.3; this.doFlash(0.6); this.boom(x, y, 3.5); const gy = sim.ground(e.x);
        for (let i = 0; i < 46; i++) { const dx = rs() * 50; this.debris.spawn(x + dx, sim.ground(wrap(e.x + dx)) + 0.3, rs() * 8 - 3, rs() * 10, rnd(7, 20), rs() * 6, rnd(0.4, 1.3), i % 3 ? this.look.ground[1] : this.look.ground[2], 3.5); }
        for (let i = 0; i < 8; i++) this.later(i * 0.07, () => this.dust(x + rs() * 44, gy, 10, 2.4));
        break;
      }
      case 'bossDie': {
        this.shake = 1.5; this.doFlash(0.9); const parts = e.parts || [{ x: e.x, y: e.y, r: 2 }];
        for (let i = 0; i < (e.mini ? 6 : 16); i++) this.later(i * 0.11, () => { const q = parts[i % parts.length]; this.boom(this.ex(q.x) + rs() * q.r * 2, q.y + rs() * q.r * 2, 1.5 + rnd(2.5)); this.shake = Math.max(this.shake, 0.7); });
        for (let i = 0; i < 40; i++) this.debris.spawn(x + rs() * 6, y + rs() * 4, rs() * 2, rs() * 24, rnd(-2, 18), rs() * 8, rnd(0.4, 1.2), i % 2 ? COL.gun : COL.harvest, 4);
        break;
      }
      case 'flee': this.sparkle(x, y, 1, 0.4, 0.2, 30); for (let i = 0; i < 12; i++) this.smoke.spawn(x, y, 0, rs() * 6, rnd(2), 0, 1.2, 0.8, 2.5, 0.12, 0.1, 0.1, 0.6); break;
      case 'captives': this.doFlash(0.6); break;
      case 'secret': this.sparkle(x, y, 1, 0.9, 0.4, 60); break;
      case 'extraLife': { const p = sim.players[e.i]; this.sparkle(this.ex(p.x), p.y, 0.5, 1, 0.6, 30); break; }
      case 'mine': this.sparkle(x, y, 1, 0.2, 0.2, 5); break;
    }
  }
  ambient(sim, dt, t) {
    const id = this.zid, cx = this.camX, hw = this.viewW / 2 + 6, V = this.variant, dc = this.dustCol();
    if (id === 'salt') { if (Math.random() < 0.25) this.smoke.spawn(cx + rs() * hw * 2, rnd(2, 5), -rnd(20), 4 + rnd(3), rnd(0.3), 0, 3, 0.6, 2.4, dc[0], dc[1], dc[2], 0.12); const dx = Math.floor(t / 14) * 61 % 80 - 40 + cx; this.smoke.spawn(dx + Math.sin(t * 5) * 1.2, 3 + rnd(1), -16 + Math.cos(t * 5) * 1.2, rs() * 2, rnd(3, 6), rs() * 2, 2.2, 0.5, 2.2, dc[0], dc[1], dc[2], 0.3, 0, 0.3, 2); }
    if (id === 'canyon' && Math.random() < 0.5) this.smoke.spawn(cx + rs() * hw * 2, rnd(2, 12), -rnd(24), 6 + rnd(5), rs(), 0, 2.5, 0.4, 1.6, dc[0], dc[1], dc[2], 0.14);
    if (id === 'valley' && Math.random() < 0.5) this.sparks.spawn(cx + rs() * hw * 2, rnd(2, 16), -rnd(14) + 4, 1 + rs(), rs() * 0.6, 0, 4, 0.07, 0.07, 1.6, 1.5, 1.0, 0.8, 0, 0);
    if (id === 'snow' || (V.rain && id !== 'hive')) { const rain = V.rain && id !== 'snow'; for (let i = 0; i < (rain ? 8 : 5); i++) this.smoke.spawn(cx + rs() * hw * 2.4, 27 + rnd(3), -rnd(30) + 8, rain ? -3 : -4 + rs() * 2, rain ? -34 : -rnd(4, 7), 0, rain ? 0.9 : 5, rain ? 0.09 : 0.1, rain ? 0.09 : 0.1, 0.95, 0.97, 1, rain ? 0.5 : 0.9); }
    if (V.rain && Math.random() < 0.004) this.doFlash(0.8);
    if (id === 'hive') { if (Math.random() < 0.3) this.sparks.spawn(cx + rs() * hw * 2, rnd(2, 20), -rnd(16) + 2, rs(), 0.6 + rnd(0.6), 0, 3, 0.12, 0.02, 2.5, 1.5, 0.4, 0.9); if (Math.random() < 0.25) this.smoke.spawn(cx + rs() * hw * 2, sim.ceil + 2, -rnd(8), 0, -6, 0, 2.6, 0.07, 0.07, 0.6, 0.7, 0.8, 0.7, 12); }
  }
  animate(dt, t) {
    for (const a of this.anims) {
      if (a.type === 'time') a.u.value = t;
      else if (a.type === 'spin') a.o.rotation.z += a.d.sp * dt;
      else if (a.type === 'flag') { a.o.rotation.y = Math.sin(t * 5 + a.d.ph) * 0.7; a.o.rotation.x = Math.sin(t * 7 + a.d.ph) * 0.25; }
      else if (a.type === 'ray') a.o.material.opacity = a.o.material.opacity;
      else if (a.type === 'tumble') { if (a.off === 0) { a.d.x = wrap(a.d.x + a.d.sp * dt); } a.o.position.set(a.d.x, this.hf(a.d.x, a.d.z) + 0.6 + Math.abs(Math.sin(t * 3 + a.d.sp)) * 0.5, a.d.z); a.o.rotation.z -= a.d.sp * dt * 1.5; }
      else if (a.type === 'sheep') { const o = this._o || (this._o = new THREE.Object3D()), H = a.d.homes; for (let i = 0; i < H.length * 3; i++) { const h = H[Math.floor(i / 3)], k = i % 3, px = h + (k - 1) * 2.2 + Math.sin(t * 0.25 + i * 2.1) * 1.6, pz = -1.8 - k * 1.1 + Math.cos(t * 0.2 + i) * 0.5; o.position.set(px, a.d.hf(wrap(px), pz) + Math.abs(Math.sin(t * 4 + i)) * 0.05, pz); o.rotation.set(0, Math.cos(t * 0.25 + i * 2.1) > 0 ? 0 : PI, 0); o.scale.setScalar(1.25); o.updateMatrix(); a.o.setMatrixAt(i, o.matrix); } a.o.instanceMatrix.needsUpdate = true; }
    }
  }
  clearPools() { for (const m of Object.values(this.pool)) { for (const v of m.values()) this.scene.remove(v.g); m.clear(); } if (this.bossView) { this.scene.remove(this.bossView.g); this.bossView = null; } this.smoke.n = 0; this.sparks.n = 0; this.sched.length = 0; }
}
