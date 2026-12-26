/* Pop: the characters, vehicles, enemies and pickups stand clear of the scenery. Produced by Jack Orville Rose Jr.
   Load it before the game's own scripts:  <script src="../shared/pop.js" data-pop='{"line":1.6}'></script>
   It works from outside, so the game itself does not change:
   1. It finds what matters. Anything with a skeleton, and anything that travels, turns or is thrown about, is an actor. Ground, sky, trees and walls are scenery.
   2. Actors get stronger colour, a lift, a bright rim and a thin dark line round the outside. That pair of edges reads on snow and in the dark alike.
   3. Scenery steps back a little: slightly darker, slightly calmer.
   Look: rim, lift, sat (actors), line (pixels at 1080p), back, calm (scenery), actor and scenery (name patterns), motion (0 = only name patterns and skeletons), skin (0 = skeletons do not count).
   localStorage.pop = "off" shows the plain picture. Pop.actor(object) and Pop.scenery(object) say it by hand.
   Pop.lines = 1 or 0 sets the dark line by hand; otherwise it goes away by itself where it slows the game down. */
(function (g) {
  'use strict';
  if (g.Pop) return;
  const me = document.currentScript, L = { rim: 1.7, lift: .3, sat: .4, line: 2.2, ink: .1, back: .24, calm: .3, tone: 1.05, vivid: 1.18, bright: 1.05, plate: 0, actor: '', scenery: '', motion: 1, skin: 1, on: 1 };
  try { Object.assign(L, JSON.parse(me && me.dataset.pop || '{}'), g.PopLook || {}); } catch (e) { console.warn('Pop look:', e); }
  let on = true; try { on = localStorage.getItem('pop') !== 'off'; } catch (e) { /* on */ } if (/[?&]pop=off/.test(location.search)) on = false;
  const Pop = g.Pop = { version: '1.0', look: L, actors: 0, get on() { return on; }, set on(v) { on = !!v; for (const c of document.querySelectorAll('canvas[data-pop]')) if (!on) c.removeAttribute('data-pop'); }, stats: { shaders: 0, renderers: 0 } };
  let back = 0, cur = null;   // cur: the actor being drawn, if any
  const f3 = v => (+v).toFixed(3);

  /* ---------- the shaders: three.js's own, as they are compiled ---------- */
  const OUT = /(?:gl_FragColor|pc_fragColor)\s*=\s*vec4\(\s*outgoingLight\s*,\s*diffuseColor\.a\s*\)\s*;/;
  const body = (s, from) => { let d = 0; for (let i = s.indexOf('{', from); i < s.length; i++) { const c = s[i]; if (c === '{') d++; else if (c === '}' && !--d) return i; } return -1; };
  const MAIN = /void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/;
  function frag(s) {
    if (!OUT.test(s)) return null; const m = s.search(MAIN); if (m < 0) return null;
    const lit = /varying vec3 vViewPosition|in vec3 vViewPosition/.test(s) && /vec3\s+normal\s*=/.test(s), ortho = /uniform bool isOrthographic/.test(s);
    const code = `
{ float popL = dot( outgoingLight, vec3( .2126, .7152, .0722 ) );
if ( popA.y > 0. ) { outgoingLight = diffuseColor.rgb * diffuseColor.rgb * ${f3(L.ink)}; }
else if ( popA.x > 0. ) {
outgoingLight = max( vec3( 0. ), mix( vec3( popL ), outgoingLight, 1. + ${f3(L.sat)} * popA.x ) ) * ( 1. + ${f3(L.lift)} * popA.x );
${lit ? `vec3 popV = ${ortho ? 'isOrthographic ? vec3( 0., 0., 1. ) : ' : ''}normalize( vViewPosition ); float popF = 1. - clamp( dot( normal, popV ), 0., 1. );
outgoingLight += ( diffuseColor.rgb * .75 + .25 ) * popF * popF * popF * ( .55 + .45 * clamp( normal.y + .3, 0., 1. ) ) * popA.w * popA.x;` : ''}
} else outgoingLight = mix( vec3( popL ), outgoingLight, 1. - ${f3(L.calm)} * popA.z ) * ( 1. - ${f3(L.back)} * popA.z ); }
`;
    Pop.stats.shaders++;
    return s.slice(0, m) + 'uniform highp vec4 popA;\n' + s.slice(m).replace(OUT, x => code + x);
  }
  // a painted backdrop fills the screen from its own shader: with "plate" it steps back too
  const FAR = /gl_Position\s*=\s*vec4\(\s*position\.xy\s*,\s*(?:1\.0*|0?\.9+\d*)\s*,\s*1\.0*\s*\)/;
  function plate(s) { if (!L.plate || /popA/.test(s) || !/gl_FragColor\s*=/.test(s)) return null; const m = s.search(MAIN), e = m < 0 ? -1 : body(s, m); if (e < 0) return null; return s.slice(0, m) + 'uniform highp vec4 popA;\n' + s.slice(m, e) + `\nif ( popA.z > 0. ) { float popL = dot( gl_FragColor.rgb, vec3( .2126, .7152, .0722 ) ); gl_FragColor.rgb = mix( vec3( popL ), gl_FragColor.rgb, 1. - ${f3(L.calm)} * popA.z ) * ( 1. - ${f3(L.back)} * popA.z ); }\n` + s.slice(e); }
  function vert(s) {
    if (!/#define (STANDARD|PHONG|LAMBERT|TOON|MATCAP)\b/.test(s) || !/transformedNormal\s*=\s*normalMatrix\s*\*\s*transformedNormal/.test(s) || !/gl_Position\s*=\s*projectionMatrix\s*\*\s*mvPosition/.test(s)) return null;
    const m = s.search(MAIN), e = m < 0 ? -1 : body(s, m); if (e < 0) return null;
    return s.slice(0, m) + 'uniform highp vec4 popA;\nuniform highp vec3 popR;\n' + s.slice(m, e) + '\nif ( popA.y > 0. ) { vec2 popN = ( projectionMatrix * vec4( transformedNormal, 0. ) ).xy * popR.xy; float popK = length( popN ); vec4 popB = projectionMatrix * ( mvPosition - vec4( 0., 0., popR.z, 0. ) ); gl_Position.z = popB.z / popB.w * gl_Position.w; if ( popK > 1e-6 ) gl_Position.xy += popN / popK * popA.y * 2. / popR.xy * gl_Position.w; }\n' + s.slice(e);
  }

  /* ---------- the drawing: one number per object, and a second pass for the line ---------- */
  const KIND = new WeakMap(), PROG = new WeakMap();
  function gl2(P) {
    if (!P || P.__pop) return; P.__pop = 1; const O = {}; for (const k of ['shaderSource', 'attachShader', 'useProgram', 'enable', 'disable', 'cullFace', 'viewport', 'depthMask', 'drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'deleteProgram']) if (P[k]) O[k] = P[k];
    const S = c => c.popS || (Object.defineProperty(c, 'popS', { value: { q: null, cull: false, face: 1029, w: 1, h: 1 } }), c.popS);
    P.shaderSource = function (sh, src) { let s = null; try { s = frag(src); if (s) KIND.set(sh, 1); else if ((s = vert(src))) KIND.set(sh, 2); else if (L.plate) { if (FAR.test(src)) KIND.set(sh, 8); else if ((s = plate(src))) KIND.set(sh, 4); } } catch (e) { s = null; } return O.shaderSource.call(this, sh, s || src); };
    P.attachShader = function (p, sh) { const k = KIND.get(sh); let q = PROG.get(p); if (k) { if (!q) PROG.set(p, q = { k: 0, at: -1, a: undefined, r: null, last: null }); q.k |= k; } return O.attachShader.call(this, p, sh); };
    P.useProgram = function (p) { const s = S(this), q = p && PROG.get(p); s.q = q && ((q.k & 1) || (q.k & 12) === 12) ? q : null; if (s.q && s.q.a === undefined) { s.p = p; } s.p = p; return O.useProgram.call(this, p); };
    P.enable = function (x) { if (x === 2884) S(this).cull = true; return O.enable.call(this, x); };
    P.disable = function (x) { if (x === 2884) S(this).cull = false; return O.disable.call(this, x); };
    P.cullFace = function (x) { S(this).face = x; return O.cullFace.call(this, x); };
    P.viewport = function (x, y, w, h) { const s = S(this); s.w = w; s.h = h; return O.viewport.call(this, x, y, w, h); };
    const say = (c, s, q, y) => { const p = q.k & 8, a = cur && on && !p ? cur.k : 0, z = a ? 0 : on ? (p ? L.plate : back) : 0, w = a ? L.rim * expo : 0, l = q.last; if (l && l[0] === a && l[1] === y && l[2] === z && l[3] === w) return; if (!l) q.last = [a, y, z, w]; else { l[0] = a; l[1] = y; l[2] = z; l[3] = w; } c.uniform4f(q.a, a, y, z, w); };
    for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements']) {
      const f = O[k]; if (!f) continue;
      P[k] = function (mode, b, d, e, h, i) {
        const s = this.popS, q = s && s.q, n = arguments.length, go = () => n === 3 ? f.call(this, mode, b, d) : n === 4 ? f.call(this, mode, b, d, e) : n === 5 ? f.call(this, mode, b, d, e, h) : f.call(this, mode, b, d, e, h, i);
        if (!q) return go();
        if (q.a === undefined) { q.a = this.getUniformLocation(s.p, 'popA'); q.r = this.getUniformLocation(s.p, 'popR'); }
        if (!q.a) return go();
        say(this, s, q, 0); go();
        if (on && lines && cur && cur.line > 0 && q.r && mode === 4 && !(q.k & 8)) {
          const px = cur.line * Math.max(.75, Math.min(s.w, s.h) / 1080);
          this.uniform3f(q.r, s.w, s.h, cur.deep); say(this, s, q, px);
          if (!s.cull) O.enable.call(this, 2884); O.cullFace.call(this, s.face === 1028 ? 1029 : 1028);
          go();
          O.cullFace.call(this, s.face); if (!s.cull) O.disable.call(this, 2884);
        }
      };
    }
  }
  let expo = 1;
  /* the dark edge is a second drawing of every actor. Where the game runs slowly, it is left out for a moment, and stays out if that made the game faster. */
  let lines = 1; const G = { n: 0, sum: 0, last: 0, trial: 0, wait: 0, base: 0, next: 0, tries: 0 };
  function pace(a) {
    const d = a - G.last; if (d < 3) return; G.last = a; if (d > 400 || a < G.next || G.tries > 2 || !Pop.actors) return; if (G.wait > 0) { G.wait--; return; }
    G.n++; G.sum += d; if (G.n < 80) return; const q = G.sum / G.n; G.n = G.sum = 0;
    if (!G.trial) { if (q > 25) { G.base = q; G.trial = 1; G.wait = 12; lines = 0; } else G.next = a + 8000; }
    else { G.trial = 0; if (q < G.base * .87) G.tries = 9; else { lines = 1; G.tries++; G.next = a + 60000; } }
  }
  Object.defineProperty(Pop, 'lines', { get: () => lines, set: v => { lines = v ? 1 : 0; G.tries = 9; } });
  if (L.on) { gl2(g.WebGL2RenderingContext && WebGL2RenderingContext.prototype); gl2(g.WebGLRenderingContext && WebGLRenderingContext.prototype); }

  /* ---------- who is an actor ---------- */
  const rx = s => { try { return s ? new RegExp(s, 'i') : null; } catch (e) { return null; } }, YES = rx(L.actor), NO = rx(L.scenery);
  const NOT = /sky|cloud|water|ocean|sea\b|terrain|ground|floor|grass|foliage|leaves|leaf|tree|cano|rain|snow|smoke|dust|fog|shadow|dome|backdrop|road|track|crowd|audience|glass/i;
  const D = new WeakMap(), HAND = new WeakMap();
  Pop.actor = (o, k = 1) => { HAND.set(o, k); return o; }; Pop.scenery = o => { HAND.set(o, 0); return o; };
  const names = o => { let s = '', p = o, n = 0; while (p && n++ < 6 && !p.isScene) { if (p.name) s += p.name + '/'; p = p.parent; } const m = Array.isArray(o.material) ? o.material[0] : o.material; return s + (m && m.name || ''); };
  const hand = o => { let p = o, n = 0; while (p && n++ < 12) { const h = HAND.get(p); if (h !== undefined) return h; if (p.userData && p.userData.pop !== undefined) return +p.userData.pop; p = p.parent; } };
  const lit = m => m && !m.isShaderMaterial && !m.isMeshDepthMaterial && !m.isMeshNormalMaterial && !(m.transparent && m.opacity < .9) && m.side !== 1 && m.colorWrite !== false;
  const size = e => Math.sqrt(Math.max(e[0] * e[0] + e[1] * e[1] + e[2] * e[2], e[4] * e[4] + e[5] * e[5] + e[6] * e[6], e[8] * e[8] + e[9] * e[9] + e[10] * e[10]));
  function mark(o, k) {   // tells the drawing code whenever this object is up
    const d = D.get(o); if (!d || d.on) { if (d) d.k = k; return; } d.on = true; d.k = k; Pop.actors++;
    const m0 = o.onBeforeRender, m1 = o.onAfterRender, st = { k, line: 0, deep: 0 }, ge = o.geometry; let r = d.r;
    if (!(r < 1e8)) { r = ge && ge.boundingSphere ? ge.boundingSphere.radius : 0; if (ge && !r && ge.attributes && ge.attributes.position && ge.attributes.position.count < 60000) { try { ge.computeBoundingSphere(); r = ge.boundingSphere.radius; } catch (e) { r = 0; } } if (!(r < 1e8)) r = 0; }
    o.onBeforeRender = function (r, s, c, ge, m, gr) { st.k = d.k; st.line = m && !m.transparent && !m.wireframe && !m.alphaTest && d.line !== 0 ? L.line : 0; st.deep = r * .1 * size(o.matrixWorld.elements); cur = d.k > 0 && lit(m) ? st : null; return m0 && m0.apply(this, arguments); };
    o.onAfterRender = function () { cur = null; return m1 && m1.apply(this, arguments); };
  }
  function look(scene, cam) {
    const cx = cam.matrixWorld.elements, X = cx[12], Y = cx[13], Z = cx[14], per = cam.isPerspectiveCamera; let seen = 0, moved = 0; const movers = [];
    const walk = o => {
      if (!o.visible || o === cam) return; if (o.isMesh) {
        let d = D.get(o); if (!d) { d = { x: 0, y: 0, z: 0, n: 0, go: 0, k: 0, on: false, skip: 0, v: -1 }; D.set(o, d); const h = hand(o), nm = names(o); if (h !== undefined) { if (h > 0) mark(o, h); else d.skip = 1; } else if (NO && NO.test(nm)) d.skip = 1; else if (YES && YES.test(nm)) mark(o, 1); else if (NOT.test(nm)) d.skip = 1; else if (o.isSkinnedMesh && L.skin) mark(o, 1); }
        if (!d.on && !d.skip && L.motion) {
          const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!lit(m)) { if (m && m.isShaderMaterial) d.skip = 1; } else {
            seen++; const e = o.matrixWorld.elements;
            if (o.isInstancedMesh) { const v = o.instanceMatrix.version; if (d.v >= 0 && v !== d.v && o.count <= 600) { if (++d.go > 3) mark(o, 1); } else d.go = 0; d.v = v; }
            else {
              if (d.r === undefined) { const ge = o.geometry; let r = 1e9; if (ge && ge.boundingSphere) r = ge.boundingSphere.radius; else if (ge && ge.attributes && ge.attributes.position && ge.attributes.position.count < 60000) { try { ge.computeBoundingSphere(); r = ge.boundingSphere.radius; } catch (x) { r = 1e9; } } d.r = r; }
              const sc = size(e), R = d.r * sc, dist = Math.hypot(e[12] - X, e[13] - Y, e[14] - Z);
              if (R > 1e6 || (per && R > dist * 1.2 && R > 3)) d.go = 0; else if (d.n) {
                const mv = Math.hypot(e[12] - d.x, e[13] - d.y, e[14] - d.z), tn = Math.abs(e[0] - d.a) + Math.abs(e[2] - d.b) + Math.abs(e[5] - d.c), far = mv > .01 * R + 1e-5, turn = tn > .06 * sc;
                if ((far || turn) && mv < 8 * R + dist * .5) { d.go++; d.sum = (d.sum || 0) + mv; moved++; if (d.go > 2 && (d.sum > .25 * R || turn && d.go > 4)) movers.push(o, (e[12] - d.x), (e[13] - d.y), (e[14] - d.z)); } else d.go = Math.max(0, d.go - 1);
              }
              d.x = e[12]; d.y = e[13]; d.z = e[14]; d.a = e[0]; d.b = e[2]; d.c = e[5]; d.n++;
            }
          }
        } }
      const ch = o.children; for (let i = 0; i < ch.length; i++) walk(ch[i]);
    };
    walk(scene);
    // when the whole world slides past a standing hero, the slide is not acting
    if (movers.length > 160 && moved > seen * .5) { const c = new Map(); for (let i = 0; i < movers.length; i += 4) { const k = [1, 2, 3].map(j => Math.round(movers[i + j] * 50)).join(); c.set(k, (c.get(k) || 0) + 1); } let bk = '', bn = 0; for (const [k, n] of c) if (n > bn) { bn = n; bk = k; } if (bn > movers.length / 4 * .4) { for (let i = 0; i < movers.length; i += 4) if ([1, 2, 3].map(j => Math.round(movers[i + j] * 50)).join() !== bk) mark(movers[i], 1); return; } }
    for (let i = 0; i < movers.length; i += 4) mark(movers[i], 1);
  }

  /* ---------- the way in: three.js tells its developer tools about every renderer, and every build of it does ---------- */
  /* the finished picture: a little more contrast and colour. Skipped where the canvas would climb over the game's own screens. */
  const css = document.createElement('style'); const put = () => { const h = document.head || document.documentElement; if (h) h.append(css); else setTimeout(put, 0); }; put(); css.textContent = `canvas[data-pop]{filter:brightness(${f3(L.bright)}) contrast(${f3(L.tone)}) saturate(${f3(L.vivid)})}`;
  const over = c => { for (let e = c; e && e !== document.body; e = e.parentElement) for (let p = e.previousElementSibling; p; p = p.previousElementSibling) { const s = getComputedStyle(p); if (s.position !== 'static' && (s.zIndex === 'auto' || s.zIndex === '0')) { const q = getComputedStyle(e); if (q.position === 'static') return true; } } return false; };
  const grade = c => { if (!c || !c.setAttribute || !c.isConnected) return; const y = on && (L.tone !== 1 || L.vivid !== 1) && !over(c); if (y) c.setAttribute('data-pop', ''); else c.removeAttribute('data-pop'); };
  Pop.grade = grade;
  const seenR = new WeakSet(), T = new WeakMap(); let gradeAt = 0;
  function hook(r) {
    if (!r || seenR.has(r) || typeof r.render !== 'function' || !r.domElement) return; seenR.add(r); Pop.stats.renderers++; Pop.renderer = r;
    const f = r.render; r.render = function (scene, cam) {
      if (on && scene && cam && scene.children && scene.children.length > 2 && !(scene.overrideMaterial)) {
        pace(performance.now()); let t = T.get(scene); if (!t) T.set(scene, t = { at: 0, every: 110 }); const a = performance.now();
        if (a - t.at > t.every) { t.at = a; try { look(scene, cam); } catch (e) { t.every = Infinity; console.warn('Pop:', e); } const c = performance.now() - a; if (c > 3) t.every = Math.min(900, t.every * 1.5); }
        back = Pop.actors > 0 ? Math.min(1, back + .03) : 0;
        const x = r.toneMapping ? r.toneMappingExposure || 1 : 1; expo = Math.max(.35, Math.min(3, 1 / x));
      }
      if (performance.now() - gradeAt > 1500) { gradeAt = performance.now(); if (r.domElement.isConnected) grade(r.domElement); }
      cur = null; return f.apply(this, arguments);
    };
  }
  let tools = g.__THREE_DEVTOOLS__; if (!tools || !tools.addEventListener) { tools = new EventTarget(); try { g.__THREE_DEVTOOLS__ = tools; } catch (e) { return; } }
  tools.addEventListener('observe', e => { const o = e.detail; if (o && !o.isScene) { hook(o); queueMicrotask(() => hook(o)); } });
  Pop.hook = hook;

  /* ---------- flat games: a figure drawn on a 2D canvas gets a bright halo with a dark edge inside it ---------- */
  let inside = false;
  Pop.figure = (c, draw, o) => {
    if (!on || !c || !c.canvas || inside) return draw(); inside = true; o = o || {}; const u = Math.max(.75, Math.min(c.canvas.width, c.canvas.height) / 1080);
    const pass = (col, blur) => { c.save(); c.shadowColor = col; c.shadowBlur = blur * u; c.shadowOffsetX = c.shadowOffsetY = 0; try { draw(); } finally { c.restore(); } };
    try { if (o.light !== 0) pass(o.light || 'rgba(255,248,224,.8)', o.wide || 18); if (o.dark !== 0) pass(o.dark || 'rgba(6,4,14,.95)', o.edge || 6); } finally { inside = false; }
    return draw();
  };

  /* ---------- games drawn another way: the picture is graded on the biggest canvas ---------- */
  const main = () => { const fx = g.GlowFX; if (fx && fx.on && fx.canvas && fx.canvas.isConnected && fx.canvas.clientWidth > 200) return fx.canvas; let b = null, n = 0; for (const c of document.querySelectorAll('canvas')) { const r = c.getBoundingClientRect(), a = r.width * r.height; if (a > n && a > innerWidth * innerHeight * .3) { const s = getComputedStyle(c); if (s.display !== 'none' && s.visibility !== 'hidden' && s.pointerEvents !== 'none' || !b) { b = c; n = a; } } } return b; };
  setInterval(() => { if (Pop.stats.renderers || document.hidden) return; const c = main(); for (const x of document.querySelectorAll('canvas[data-pop]')) if (x !== c) x.removeAttribute('data-pop'); if (c) grade(c); }, 1500);
})(window);
