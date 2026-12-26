// The Quiet Crown. Produced by Jack Orville Rose Jr
// Soft toys: fleece fabric, sewn seams, and a short pile of fur drawn in thin layers.
import * as THREE from 'three';
import { toyData, pair, tex } from './assets.js';
const U = { fc: { value: null }, fn: { value: null }, cn: { value: null }, hair: { value: null }, time: { value: 0 }, wet: { value: 0 } };
export const plushUniforms = U;
export async function initPlush() {
  const [a, b, c] = await Promise.all([pair('curly_teddy_natural'), pair('polar_fleece'), pair('rough_linen')]); U.fc.value = a[0]; U.fn.value = a[1]; U.fc2 = { value: b[0] }; U.cn.value = c[1];
  const n = 256, d = new Uint8Array(n * n * 4); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; // tufts: one hair in each cell with its own height
  const cells = 64, k = n / cells; for (let cy = 0; cy < cells; cy++) for (let cx = 0; cx < cells; cx++) { const ox = 0.25 + r() * 0.5, oy = 0.25 + r() * 0.5, h = 0.35 + r() * 0.65, sh = 0.7 + r() * 0.3; for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { const q = Math.hypot((x + 0.5) / k - ox, (y + 0.5) / k - oy) * 2.1, i = ((cy * k + y) * n + cx * k + x) * 4, v = Math.max(0, 1 - q); d[i] = v * h * 255; d[i + 1] = sh * 255; d[i + 2] = h * 255; d[i + 3] = 255; } }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.hair.value = t;
}
function plushMat(shell, o) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.92, sheen: shell ? 0 : 0.55, sheenRoughness: 0.55, sheenColor: new THREE.Color(0.5, 0.47, 0.44), alphaTest: shell ? 0.5 : 0 });
  m.userData.u = { tint: { value: new THREE.Color(1, 1, 1) }, flash: { value: 0 }, fabric: { value: o.fabric ?? 5.5 }, len: { value: o.len ?? 0.022 }, dens: { value: o.dens ?? 9 }, glow: { value: 0 }, lag: { value: new THREE.Vector3() } };
  m.defines = shell ? { SHELL: 1 } : {};
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 paint; attribute vec4 kindA; varying vec3 vBind; varying vec3 vBN; varying vec4 vPaint; varying vec2 vKind; varying float vLayer; uniform float len; uniform vec3 lag;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vBind = position; vBN = normal; vPaint = paint; vKind = kindA.xy; vLayer = 0.0;
      #ifdef SHELL
        vLayer = (float(gl_InstanceID) + 1.0) / LAYERS; transformed += normal * len * vLayer * paint.a * 1.6;
      #endif`)
      .replace('#include <project_vertex>', `
      #ifdef SHELL
        transformed += (vec3(0., -.35, 0.) * len + lag * .02) * vLayer * vLayer * paint.a;
      #endif
      #include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vBind; varying vec3 vBN; varying vec4 vPaint; varying vec2 vKind; varying float vLayer; uniform sampler2D fc; uniform sampler2D fn; uniform sampler2D cn; uniform sampler2D hair; uniform vec3 tint; uniform float flash, fabric, dens, wet, glow; float gK; vec3 gB;
      vec4 tri(sampler2D t, vec3 p, vec3 b){ return texture2D(t, p.zy)*b.x + texture2D(t, p.xz)*b.y + texture2D(t, p.xy)*b.z; }`)
      .replace('#include <map_fragment>', `
      gK = floor(vKind.x * 255. / 36. + .5); gB = pow(abs(normalize(vBN)), vec3(5.)); gB /= gB.x + gB.y + gB.z; vec3 col = pow(max(vPaint.rgb, vec3(0.)), vec3(2.2));
      #ifdef SHELL
        if (vPaint.a < .12) discard; vec4 h = tri(hair, vBind * dens * .8, gB); if (h.r < vLayer * .8 - .02) discard; col *= mix(.62, 1.22, vLayer) * (.8 + .35 * h.g);
      #else
        if (gK < .5) { vec4 f = tri(fc, vBind * fabric * .5, gB); float l = dot(f.rgb, vec3(.33)); col *= .55 + l * .9; }
        else if (gK < 1.5) { vec4 f = tri(cn, vBind * 9., gB); col *= .82 + .3 * f.r; }
        else if (gK > 5.5) { vec4 f = tri(fc, vBind * 11., gB); col *= .75 + .35 * dot(f.rgb, vec3(.33)); }
        if (vKind.y > .5) { float d = abs(vBind.z); float a = (vBind.x * .8 + vBind.y) * 26.; float th = smoothstep(.0075, .0045, abs(d - .009)) * smoothstep(.62, .5, abs(fract(a) - .5) * 2.); col *= mix(1., .45, smoothstep(.007, .001, d)); col = mix(col, vec3(.72, .62, .46), th * .55); }
      #endif
      col = mix(col, col * vec3(.55, .56, .6), wet * .6); diffuseColor.rgb = mix(col * tint, vec3(1.), flash * .7);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = gK < .5 ? mix(.95,.6,wet) : gK < 1.5 ? mix(.85,.5,wet) : gK < 2.5 ? .5 : gK < 3.5 ? .08 : gK < 4.5 ? .3 : gK < 5.5 ? .05 : .7;`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = gK > 3.5 && gK < 4.5 ? .95 : 0.;`)
      .replace('#include <normal_fragment_maps>', `
      #ifndef SHELL
        { vec3 w = gB; float sc = gK < .5 ? fabric * .5 : gK < 1.5 ? 9. : 11.; float amt = gK < .5 ? .85 : gK < 1.5 ? .55 : gK < 2.5 ? .2 : gK > 5.5 ? .35 : 0.; if (amt > 0.) { vec2 nx, ny, nz; vec4 q;
          if (gK < .5 || gK > 5.5) { q = texture2D(fn, vBind.zy*sc); nx = q.ra*2.-1.; q = texture2D(fn, vBind.xz*sc); ny = q.ra*2.-1.; q = texture2D(fn, vBind.xy*sc); nz = q.ra*2.-1.; }
          else { q = texture2D(cn, vBind.zy*sc); nx = q.ra*2.-1.; q = texture2D(cn, vBind.xz*sc); ny = q.ra*2.-1.; q = texture2D(cn, vBind.xy*sc); nz = q.ra*2.-1.; }
          vec3 dn = vec3(0., nx.y, nx.x)*w.x + vec3(ny.x, 0., ny.y)*w.y + vec3(nz.x, nz.y, 0.)*w.z; normal = normalize(normal + (viewMatrix * vec4(dn, 0.)).xyz * amt); } }
      #endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * glow;`);
  };
  m.customProgramCacheKey = () => 'plush' + (shell ? 'S' + o.layers : ''); if (shell) m.defines.LAYERS = o.layers.toFixed(1); return m;
}
// A sewn toy ready to pose: .bone(name) gives the joint, .rest the sewing position
export async function makeToy(name, o = {}) {
  const D = await toyData(name), bones = D.bones.map(([n, , x, y, z]) => { const b = new THREE.Bone(); b.name = n; b.userData.h = new THREE.Vector3(x, y, z); return b; });
  D.bones.forEach(([, p], i) => { const b = bones[i]; if (p >= 0) { bones[p].add(b); b.position.copy(b.userData.h).sub(bones[p].userData.h); } else b.position.copy(b.userData.h); b.userData.p = b.position.clone(); });
  const roots = bones.filter((b, i) => D.bones[i][1] < 0), grp = new THREE.Group(), pose = new THREE.Group(); grp.add(pose); roots.forEach((r) => pose.add(r)); pose.updateMatrixWorld(true);
  const skel = new THREE.Skeleton(bones), base = plushMat(false, o), mesh = new THREE.SkinnedMesh(D.g, base); mesh.bind(skel, new THREE.Matrix4()); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; pose.add(mesh);
  const mats = [base]; let fur = null; const layers = o.layers ?? 8;
  if (layers) { // the pile: the same toy drawn a few times, a little larger each time
    const g = new THREE.InstancedBufferGeometry(); g.index = D.g.index; for (const k in D.g.attributes) g.setAttribute(k, D.g.attributes[k]); g.instanceCount = layers; const fm = plushMat(true, { ...o, layers }); fur = new THREE.SkinnedMesh(g, fm); fur.bind(skel, new THREE.Matrix4()); fur.frustumCulled = false; fur.receiveShadow = true; pose.add(fur); mats.push(fm);
  }
  const map = Object.fromEntries(bones.map((b) => [b.name, b]));
  return { name, group: grp, pose, mesh, fur, bones: map, box: D.box, bone: (n) => map[n], set(k, v) { for (const m of mats) { const u = m.userData.u[k]; if (u.value?.isColor || u.value?.isVector3) u.value.copy(v); else u.value = v; } }, layers(n) { if (fur) { fur.visible = n > 0; fur.geometry.instanceCount = Math.min(layers, n); } } };
}
