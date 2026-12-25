// JORJ-DOS 4K: the picture. Draws the text, or a DOS program's own screen, onto a glass tube at up to 3840 x 2160.
// Produced by Jack Orville Rose Jr
export const PALETTE = ['#000000', '#0a2fb0', '#0a9a3c', '#0a9aa0', '#b01c1c', '#a01c9a', '#b0641a', '#c4c3ba', '#9b9a93', '#5a86ff', '#54f07c', '#5cf0f0', '#ff6a5a', '#ff74e8', '#ffe066', '#ffffff'];
const lin = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
const MONO = { amber: '#ffb000', green: '#4cff7a', white: '#f4f6ff', blue: '#7fd0ff' };
const TUBE = { w: .56, h: .74667, y: .04111 }; // where the glass is in the picture of the monitor
const V = `#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
// letters: one cell of the grid at a time, from a stack of 256 drawn characters
const TEXT = `#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;precision highp usampler2D;
in vec2 v;out vec4 o;uniform usampler2D cells;uniform sampler2DArray glyphs;uniform ivec2 grid;uniform vec3 pal[16];uniform vec4 cur;uniform float wide;uniform vec3 mono;
void main(){vec2 g=vec2(v.x,1.-v.y)*vec2(grid);ivec2 c=clamp(ivec2(g),ivec2(0),grid-1);uvec4 q=texelFetch(cells,c,0);vec2 f=fract(g);
 float x=f.x*wide;bool line=q.r>=176u&&q.r<=223u;float a=0.;if(x<1.||line)a=textureGrad(glyphs,vec3(min(x,.995),f.y,float(q.r)),dFdx(vec3(g*vec2(wide,1.),0.)).xy,dFdy(vec3(g*vec2(wide,1.),0.)).xy).r;
 if(dot(pal[(q.g>>4)&15u],vec3(.3,.55,.15))>.3)a=min(1.,a*1.8);a=smoothstep(.28,.72,a);vec3 fg=pal[q.g&15u],bg=pal[(q.g>>4)&15u];uint pn=(q.g>>4)&15u;if(pn!=0u&&!line){float lb=dot(bg,vec3(.3,.55,.15));if((q.g&15u)==8u)fg=mix(bg,vec3(lb>.3?0.:1.),lb>.3?.86:.62);else if(lb>.3&&dot(fg,vec3(.3,.55,.15))>.2)fg*=.06;}if((q.b&1u)==1u){vec3 t=fg;fg=vec3(0.02);bg=t;}
 vec3 col=mix(bg,fg,a);if(c.x==int(cur.x)&&c.y==int(cur.y)&&cur.z>.5&&f.y>cur.w)col=pal[7];
 if(mono.r>=0.){float l=dot(col,vec3(.3,.55,.15));col=mono*pow(l,.72);}o=vec4(pow(col,vec3(1./2.2)),1.);}`;
// the tube, its glass, the monitor round it and the light it throws on them
const TUBEF = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D S,room,glow;uniform vec2 res,src;uniform vec4 rect;uniform float dbl,hi,crt,cab,on,time,levels,over;uniform vec3 edge;uniform vec4 img;
vec3 L(vec3 c){return pow(c,vec3(2.2));}
vec3 blur(vec2 u,float l){vec2 d=exp2(l)/src*.62;return (L(textureLod(S,clamp(u,.002,.998),l).rgb)*2.+L(textureLod(S,clamp(u+d,0.,1.),l).rgb)+L(textureLod(S,clamp(u-d,0.,1.),l).rgb)+L(textureLod(S,clamp(u+vec2(d.x,-d.y),0.,1.),l).rgb)+L(textureLod(S,clamp(u+vec2(-d.x,d.y),0.,1.),l).rgb))/6.;}
vec3 beam(vec2 u,float ppl){float n=src.y*dbl,y=u.y*n-.5,b=floor(y);vec3 c=vec3(0.);float x=u.x*src.x-.5,i=floor(x),f=x-i;
 for(int j=-1;j<=2;j++){float r=b+float(j);int sy=int(clamp(floor((r+.5)/dbl),0.,src.y-1.));vec3 h=vec3(0.);float ws=0.;for(int k=-1;k<=2;k++){float e=float(k)-f,w=exp(-e*e*2.6);ws+=w;h+=w*L(texelFetch(S,ivec2(clamp(int(i)+k,0,int(src.x)-1),int(src.y)-1-sy),0).rgb);}h/=ws;
  float m=max(h.r,max(h.g,h.b)),w=mix(.30,.52,sqrt(m)),d=y-r;c+=h*exp(-d*d/(2.*w*w))*(.40/w);}
 return mix(L(texture(S,vec2(u.x,1.-u.y)).rgb),c*1.12,smoothstep(1.7,2.7,ppl)*crt);}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 px=vec2(v.x,1.-v.y)*res,t=(px-rect.xy)/rect.zw,c=t*2.-1.;float bend=crt*(cab>.5?.020:.010);vec2 w=c*(1.+bend*(c.yx*c.yx));
 vec2 u=w*.5+.5;float asp=rect.z/rect.w,sd=box(c*vec2(asp,1.),vec2(asp,1.),cab>.5?.085:.03*crt)*rect.w*.5,inside=clamp(.5-sd,0.,1.);
 vec3 col=vec3(0.);
 if(inside>0.){vec2 q=u;float s=1.;if(on<1.){float a=smoothstep(0.,.55,on),b=smoothstep(.35,1.,on);q=(u-.5)/vec2(mix(.02,1.,a),mix(.004,1.,b))+.5;s=mix(5.,1.,b)*smoothstep(0.,.1,on);}
  vec2 ed=min(q,1.-q)*rect.zw;float lit=on<1.?clamp(min(ed.x,ed.y)+.5,0.,1.):1.;q=(q-.5)*over+.5;ed=min(q,1.-q)*rect.zw/over;float pic=clamp(min(ed.x,ed.y)+.5,0.,1.);q=clamp(q,0.,1.);if(lit>0.){vec3 k;
   if(hi>.5){k=L(texture(S,vec2(q.x,1.-q.y)).rgb);float n=src.y/64.*16.,ppl=rect.w/n;k*=1.+crt*smoothstep(2.4,4.,ppl)*.20*(cos((q.y*n)*6.28318)*-1.);}
   else k=beam(q,rect.w/(src.y*dbl));k=mix(edge,k,pic);
   vec3 g=blur(vec2(q.x,1.-q.y),max(0.,levels-5.2))*.17+blur(vec2(q.x,1.-q.y),max(0.,levels-3.4))*.13;
   float tr=max(3.,floor(rect.z/640.));float m=mod(px.x-floor(rect.x),tr)/tr;vec3 mk=vec3(smoothstep(.62,.18,abs(m-.17)),smoothstep(.62,.18,abs(m-.5)),smoothstep(.62,.18,abs(m-.83)));mk=mix(vec3(1.),mk*1.42,crt*.34*smoothstep(3.4,5.,tr));
   col=(k*mk+g*crt)*lit*s*mix(1.,1.-.30*dot(c*c,c*c)*.5,crt);}
  if(crt>.5&&cab<.5)col+=vec3(.0035,.004,.005)*(1.2-length(c));}
 if(cab>.5){vec2 q=(px-img.xy)/img.zw;vec2 qc=clamp(q,.001,.999);float far=max(abs(q.x-.5),abs(q.y-.5))-.5;vec3 r=L(texture(room,qc).rgb),e=L(texture(glow,qc).rgb);float f=1.-smoothstep(0.,.5,far);
  vec2 n=clamp(t,.04,.96);float d=length((t-n)*vec2(asp,1.));vec3 near=blur(vec2(n.x,1.-n.y),max(0.,levels-3.0)),all_=blur(vec2(.5),levels-.6);vec3 lamp=mix(near,all_,smoothstep(.0,.45,d))*min(on,1.);
  col=(r*mix(1.,.42,inside)+e*lamp*2.1*(1.-inside))*f+col*inside;}
 else col*=inside;
 col=col/(1.+max(vec3(0.),col-.8)*.35);col=pow(max(col,0.),vec3(1./2.2));float z=fract(sin(dot(px,vec2(12.9898,78.233)))*43758.5453);o=vec4(col+(z-.5)/255.,1.);}`;
export class Screen {
  constructor(canvas, sr) {
    this.c = canvas; this.sr = sr; const g = this.g = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!g) throw new Error('WebGL 2');
    this.cols = 80; this.rows = 30; this.set = { mode: 'auto', look: '4k', crt: 1, cab: 1, color: 'vga' }; this.on = 0; this.scale = 1; this.dirty = this.need = true; this.cur = { x: 0, y: 0, on: true }; this.frame = null; this.ms = 8; this.t0 = performance.now();
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
    const prog = f => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, V)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); g.bindAttribLocation(p, 0, 'p'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const a = g.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = g.getUniformLocation(p, a); } return { p, u }; };
    this.pt = prog(TEXT); this.pf = prog(TUBEF); const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    this.cellT = g.createTexture(); this.S = g.createTexture(); this.F = g.createFramebuffer(); this.sw = this.sh = 0; this.resizeGrid(80, 30);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); setTimeout(() => location.reload(), 600); });
  }
  async load(base) {
    const g = this.g, pic = async f => createImageBitmap(await (await fetch(base + f)).blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    const glyph = async (f, w, h) => { const im = await pic(f), c = document.createElement('canvas'); c.width = w * 16; c.height = h * 16; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data, a = new Uint8Array(w * h * 256); for (let n = 0; n < 256; n++) for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) a[(n * h + y) * w + i] = d[(((n >> 4) * h + y) * c.width + (n & 15) * w + i) * 4]; const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D_ARRAY, t); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage3D(g.TEXTURE_2D_ARRAY, 0, g.R8, w, h, 256, 0, g.RED, g.UNSIGNED_BYTE, a); g.generateMipmap(g.TEXTURE_2D_ARRAY); g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_MIN_FILTER, w > 8 ? g.LINEAR_MIPMAP_LINEAR : g.NEAREST); g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_MAG_FILTER, w > 8 ? g.LINEAR : g.NEAREST); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D_ARRAY, k, g.CLAMP_TO_EDGE); return t; };
    [this.g4, this.g1] = await Promise.all([glyph('font/screen-32x64.png', 32, 64), glyph('font/screen-8x16.png', 8, 16)]);
    const tex = im => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); if (im) g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, g.RGB, g.UNSIGNED_BYTE, im); else g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, 1, 1, 0, g.RGB, g.UNSIGNED_BYTE, new Uint8Array([12, 14, 15])); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); return t; };
    this.room = tex(); this.glow = tex(); this.pics = 0;
    this.want = () => { if (this.pics || !this.cabNow) return; this.pics = 1; Promise.all(['art/room.webp', 'art/glow.webp'].map(pic)).then(([a, b]) => { this.room = tex(a); this.glow = tex(b); this.pics = 2; this.need = true; }).catch(() => { this.pics = 0; }); };
  }
  resizeGrid(c, r) { this.cols = c; this.rows = r; this.cells = new Uint8Array(c * r * 4); this.dirty = true; }
  // where everything goes for this window
  layout() {
    const W0 = innerWidth, H0 = this.vh || innerHeight, dpr = devicePixelRatio || 1; let k = this.set.mode == '4k' ? Math.max(3840 / W0, 1) : dpr * this.scale; k = Math.min(k, 3840 / W0, 2400 / H0); if (this.set.mode == '1080') k = Math.min(k, 1920 / W0);
    const w = Math.max(2, Math.round(W0 * k)), h = Math.max(2, Math.round(H0 * k)); if (this.c.width != w || this.c.height != h) { this.c.width = w; this.c.height = h; } this.c.style.height = H0 + 'px'; this.k = k;
    const wide = W0 / H0 > 1.12 && H0 > 430 && W0 >= 760; this.small = !wide && (W0 < 760 || H0 <= 430); this.cabNow = wide && this.set.cab ? 1 : 0; let r;
    if (this.cabNow) { const s = Math.min(h, w / (.665 * 16 / 9)), iw = s * 16 / 9; this.img = [(w - iw) / 2, (h - s) / 2, iw, s]; const tw = TUBE.w * iw, th = TUBE.h * s; r = [(w - tw) / 2, h / 2 - TUBE.y * s - th / 2, tw, th]; }
    else if (this.small && !this.frame) r = [0, 0, w, h]; else if (this.small) { const fh = Math.min(h, w * .75), fw = Math.min(w, fh * 4 / 3); r = [(w - fw) / 2, H0 > W0 ? h * .06 : 0, fw, fh]; }
    else { const th = Math.min(h, w * .75); r = [(w - th * 4 / 3) / 2, (h - th) / 2, th * 4 / 3, th]; }
    this.rect = r.map(Math.round); this.want?.(); this.need = true;
    if (this.small) { const cw = Math.max(9.2, Math.min(W0 > H0 ? 10.4 : 13, W0 / 40)), c = Math.max(30, Math.min(80, Math.floor(W0 / cw))), rr = Math.max(8, Math.floor(H0 / (W0 / c * 2.02))); return [c, rr]; } return [80, 30];
  }
  get margin() { return this.frame ? (this.cabNow ? 1.03 : 1) : this.cabNow ? 1.06 : this.small ? 1.035 : 1.03; }
  // a window position to a column and row
  at(x, y) { const u = (x * this.k - this.rect[0]) / this.rect[2], v = (y * this.k - this.rect[1]) / this.rect[3]; const c = [u * 2 - 1, v * 2 - 1], b = this.set.crt ? (this.cabNow ? .02 : .01) : 0; const m = this.margin / 2, p = [c[0] * (1 + b * c[1] * c[1]) * m + .5, c[1] * (1 + b * c[0] * c[0]) * m + .5]; return { u: p[0], v: p[1], x: Math.floor(p[0] * this.cols), y: Math.floor(p[1] * this.rows), in: p[0] >= 0 && p[0] < 1 && p[1] >= 0 && p[1] < 1 }; }
  size() { return [this.c.width, this.c.height]; }
  picture(w, h, rgb, rgba) { const first = !this.frame; this.frame = { w, h, d: rgb || rgba, f: rgb ? 3 : 4, up: true }; if (first) this.layout(); this.need = true; }
  text() { if (this.frame) { this.frame = null; this.layout(); this.sw = 0; this.dirty = this.need = true; return true; } }
  target(w, h, fmt, data, f) { const g = this.g; g.bindTexture(g.TEXTURE_2D, this.S); if (this.sw != w || this.sh != h || data) { if (this.sw == w && this.sh == h && data) g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, w, h, f == 3 ? g.RGB : g.RGBA, g.UNSIGNED_BYTE, data); else { g.texImage2D(g.TEXTURE_2D, 0, f == 3 ? g.RGB8 : g.RGBA8, w, h, 0, f == 3 ? g.RGB : g.RGBA, g.UNSIGNED_BYTE, data || null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); } this.sw = w; this.sh = h; } }
  draw(now) {
    const g = this.g, t = (now - this.t0) / 1000; if (this.on < 1 && this.power) { this.on = Math.min(1, this.on + Math.min(120, now - (this.was || now)) / 850); this.need = true; } this.was = now;
    const blink = this.frame || !this.cur.on ? 0 : (t * 1.9 % 1 < .55 ? 1 : 0); if (blink != this.bl) { this.bl = blink; this.dirty = true; } if (!this.need && !this.dirty) return false;
    g.disable(g.BLEND); const hi = !this.frame && this.set.look == '4k';
    if (this.frame) { if (this.frame.up) { const { w, h, d, f } = this.frame; if (this.sf != f) this.sw = 0; this.sf = f; g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); this.target(w, h, 0, d, f); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.generateMipmap(g.TEXTURE_2D); this.frame.up = false; } }
    else if (this.dirty) {
      const w = this.cols * (hi ? 32 : 9), h = this.rows * (hi ? 64 : 16); if (this.sf != 4) this.sw = 0; this.sf = 4; g.activeTexture(g.TEXTURE0); this.target(w, h); g.bindFramebuffer(g.FRAMEBUFFER, this.F); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.S, 0); g.viewport(0, 0, w, h);
      const { p, u } = this.pt; g.useProgram(p); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.cellT); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8UI, this.cols, this.rows, 0, g.RGBA_INTEGER, g.UNSIGNED_BYTE, this.cells); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST);
      g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D_ARRAY, hi ? this.g4 : this.g1); g.uniform1i(u.cells, 1); g.uniform1i(u.glyphs, 2); g.uniform2i(u.grid, this.cols, this.rows); g.uniform3fv(u.pal, PALETTE.flatMap(lin)); g.uniform4f(u.cur, this.cur.x, this.cur.y, blink, this.cur.block ? 0 : .84); g.uniform1f(u.wide, hi ? 1 : 1.125);
      const M = MONO[this.set.color]; g.uniform3fv(u.mono, M ? lin(M) : [-1, -1, -1]); g.drawArrays(g.TRIANGLES, 0, 3); g.bindFramebuffer(g.FRAMEBUFFER, null); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.S); g.generateMipmap(g.TEXTURE_2D);
    }
    this.dirty = this.need = false; const { p, u } = this.pf; g.viewport(0, 0, this.c.width, this.c.height); g.useProgram(p); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.S); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.room); g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D_ARRAY, null); g.bindTexture(g.TEXTURE_2D, this.glow); g.uniform1i(u.S, 0); g.uniform1i(u.room, 1); g.uniform1i(u.glow, 2);
    g.uniform2f(u.res, this.c.width, this.c.height); g.uniform2f(u.src, this.sw, this.sh); g.uniform4f(u.rect, ...this.rect); g.uniform1f(u.dbl, this.frame && this.sh < 300 ? 2 : 1); g.uniform1f(u.hi, hi ? 1 : 0); g.uniform1f(u.crt, this.set.crt); g.uniform1f(u.cab, this.cabNow && this.pics == 2 ? 1 : 0); g.uniform1f(u.on, this.on); g.uniform1f(u.over, this.margin); { let e = this.frame ? [0, 0, 0] : lin(PALETTE[this.cells[(this.rows >> 1) * this.cols * 4 + 1] >> 4]); const M = MONO[this.set.color]; if (M && !this.frame) { const l = Math.pow(e[0] * .3 + e[1] * .55 + e[2] * .15, .72); e = lin(M).map(v => v * l); } g.uniform3f(u.edge, ...e); } g.uniform1f(u.time, t); g.uniform1f(u.levels, Math.log2(Math.max(this.sw, this.sh))); g.uniform4f(u.img, ...(this.img || [0, 0, 1, 1])); g.drawArrays(g.TRIANGLES, 0, 3);
    return true;
  }
  // slow graphics get fewer pixels, unless a size was asked for
  pace(ms) { if (this.set.mode != 'auto') return; this.ms += (ms - this.ms) * .05; if (this.ms > 38 && this.scale > .5) { this.scale *= .8; this.ms = 16; this.layout(); } }
}
