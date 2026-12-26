// Four Islands Flying Club. Produced by Jack Orville Rose Jr. Sky, sea light and cloud maths shared by every shader.
export const SKY = `
uniform vec3 S; uniform float turb; uniform float dusk; uniform vec3 skyTint;
float airm(float y){ y = max(y, -.02); return 1./(y + .15*pow(max(1.6386 + y*57.3*.0 + y*57.3 + 1.5, .5), -1.253) + .012); }
const vec3 bR = vec3(.052,.118,.285);
vec3 sunT(){ float a = airm(S.y); return exp(-(bR*.62 + vec3(.022,.026,.034)*turb)*a) * smoothstep(-.11,.03,S.y); }
vec3 sky(vec3 d){ float mu = dot(d,S); vec3 bM = vec3(.030)*turb; float a = airm(d.y); vec3 ex = exp(-(bR+bM)*min(a,26.)); float g=.76; float pr = .75*(1.+mu*mu), pm = 1.5*(1.-g*g)/(2.+g*g)*(1.+mu*mu)/pow(1.+g*g-2.*g*mu,1.5);
 float low = smoothstep(.34,-.05,S.y); vec3 L = exp(-(bR*.55+bM*.6)*airm(S.y)*mix(.9,.62,smoothstep(0.,.6,d.y)))*smoothstep(-.20,.10,S.y); L *= exp(-vec3(.030,.066,.004)*min(airm(S.y),14.)*low*(.55+.45*smoothstep(0.,.5,d.y))); vec3 c = (bR*pr + bM*pm*.62)/(bR+bM)*(1.-ex)*L*(2.05 + low*.8);
 c += vec3(.030,.062,.135)*(.32+.68*smoothstep(-.12,.35,S.y))*(1.-exp(-a*.30))*(1.15 - .5*max(d.y,0.)); c += (vec3(.34,.125,.13)*exp(-abs(d.y)*6.)+vec3(.10,.035,.12)*exp(-abs(d.y-.16)*7.))*low*smoothstep(-.16,.0,S.y)*(.42+.58*max(0.,mu)); return c*skyTint; }
vec3 sunDisc(vec3 d){ float mu = dot(d,S); return sunT()*(smoothstep(.99988,.99996,mu)*90. + pow(max(mu,0.),900.)*2.2 + pow(max(mu,0.),60.)*.16); }`;
export const CLOUD = `
precision highp sampler3D; uniform sampler3D tN; uniform float cover; uniform float cBase; uniform float cTop; uniform float sea; uniform vec3 cOff; uniform float storm;
float cov2(vec2 p){ p += cOff.xz; float a = texture(tN, vec3(p*.000032,.31)).r, b = texture(tN, vec3(p*.000105,.73)).g; return a*.62+b*.38; }
float shell(vec3 p){ float h = (p.y-cBase)/(cTop-cBase); if (h<=0.||h>=1.) return 0.; float c = cov2(p.xz); float k = mix(.93,.10,cover); if (sea>.5) { float w = texture(tN, vec3((p.xz+cOff.xz)*.00028,.5)).r; float t = .22+.45*smoothstep(.25,.75,c)+.36*w; return smoothstep(0.,.12,h)*smoothstep(t,t-.30,h); } float d = smoothstep(k-.05, k+.20, c); d *= smoothstep(0.,.10,h)*smoothstep(1.,.35+.5*d,h); return d; }
float cloud(vec3 p, float lod){ float s = shell(p); if (s<=0.) return 0.; vec3 q = p + cOff; float n = texture(tN, q*.00052).r; float d = s - (1.-n)*(sea>.5?.50:.80); if (d<=0.) return 0.; if (lod<.5) { float e = texture(tN, q*.0031 + n*.2).g; d -= e*.17*(1.-d); } return clamp(d*2.6,0.,1.)*(sea>.5?.55:1.); }
float cshadow(vec3 p, vec3 S){ if (S.y<.02) return 1.; float m = mix(cBase,cTop,.35); if (p.y>m) return 1.; vec3 q = p + S*((m-p.y)/max(S.y,.12)); float s = shell(q); float n = texture(tN,(q+cOff)*.00052).r; return 1.-.82*smoothstep(.0,.35,s-(1.-n)*.75); }`;
