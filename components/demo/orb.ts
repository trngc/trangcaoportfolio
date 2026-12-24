/**
 * Zeroleet's sphere: a grid of dots on a folded, noisy shell with loose dust at
 * the rim. Quiet while idle. While it speaks, one to three bumps wander over the
 * face. Ported from the product prototype, in both of its themes.
 */
const NOISE = `vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 m289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 perm(vec4 x){return m289(((x*34.)+1.)*x);}vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
i=m289(i);vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

const VERTEX = `precision highp float;attribute vec3 d;attribute float sd;
uniform float uT,uA,uPx,uRY,uRX,uAsp,uS,uL;uniform vec3 uMs,uP0,uP1,uP2;varying vec4 vc;
${NOISE}
vec3 ramp(float x){x=clamp(x,0.,1.)*5.;
 vec3 c0=vec3(.37,.78,1.),c1=vec3(.31,.49,1.),c2=vec3(.545,.361,1.),c3=vec3(.88,.36,1.),c4=vec3(1.,.47,.5),c5=vec3(.96,.75,.33);
 if(x<1.)return mix(c0,c1,x);if(x<2.)return mix(c1,c2,x-1.);if(x<3.)return mix(c2,c3,x-2.);if(x<4.)return mix(c3,c4,x-3.);return mix(c4,c5,x-4.);}
void main(){
 float t=uT,fl=step(.82,sd);
 float n1=sn(d*1.6+vec3(0.,t*.09,t*.06));
 float n2=sn(d*4.2+vec3(t*.07,0.,-t*.05));
 float fold=n1*.09+n2*.035;
 float R=.6;
 float cy=cos(uRY),sy=sin(uRY),cx=cos(uRX),sx=sin(uRX);
 vec3 q=vec3(d.x*cy+d.z*sy,d.y,-d.x*sy+d.z*cy);q=vec3(q.x,q.y*cx-q.z*sx,q.y*sx+q.z*cx);
 float fres=1.-abs(q.z),edge=fres*fres;
 float r=R*(1.+min(fold,0.)*.06);
 vec3 P=q*r;
 float pe=1./(1.9-P.z*.55);
 vec2 sp=P.xy*pe*1.9;
 vec2 dm=sp-uMs.xy;float d2=dot(dm,dm);
 sp+=dm*(.7*exp(-d2/.06))*uMs.z;
 /* Voice: up to three bumps wander over the face and push the dots out. */
 vec2 e0=sp-uP0.xy;sp+=e0*(.6*exp(-dot(e0,e0)/.06))*uP0.z;
 vec2 e1=sp-uP1.xy;sp+=e1*(.6*exp(-dot(e1,e1)/.06))*uP1.z;
 vec2 e2=sp-uP2.xy;sp+=e2*(.6*exp(-dot(e2,e2)/.06))*uP2.z;
 float ridge=smoothstep(.02,.1,fold);
 vec3 col=ramp((1.-d.y)/2.+.06*n1)*(.75+.5*ridge);
 float back=q.z<0.?.6:1.;
 float a=(.22+.33*edge+.3*ridge)*back;
 float sz=(1.1+1.3*edge+.7*ridge)*(.7+.6*fract(sd*13.7));
 if(fl>.5){a=(.06+.3*edge)*back;sz*=.85;}
 if(fract(sd*731.3)>.9985){col=vec3(1.);a=.8;sz*=1.6;}
 vec2 cp=vec2(sp.x*uS/uAsp,sp.y*uS);
 /* Light theme: frosted white body, colour gathers at the rim. */
 if(uL>.5){float rr=smoothstep(.15,.85,fres);
  col=col/max(1.,max(col.r,max(col.g,col.b)));if(col.r>.9&&col.g>.9&&col.b>.9)col=ramp((1.-d.y)/2.);
  float rc=smoothstep(.0,.55,fres);col=mix(vec3(1.),col,.62+.38*rc)*mix(.96,.86,rc);a=min(1.,a*(1.5+.6*(1.-rr)));}
 gl_Position=vec4(cp,0.,1.);gl_PointSize=sz*uPx;vc=vec4(col,a*uA);}`;

const FRAGMENT = `precision mediump float;varying vec4 vc;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.15,d);gl_FragColor=vec4(vc.rgb*vc.a*a,vc.a*a);}`;

const LATITUDES = 96;
const UNIFORMS = ["uT", "uA", "uPx", "uRY", "uRX", "uMs", "uAsp", "uS", "uL", "uP0", "uP1", "uP2"] as const;

export type Orb = { speak(on: boolean): void; destroy(): void };

/** Dots on rings of latitude, then 15% extra scattered as dust. */
function points() {
  const position: number[] = [];
  const seed: number[] = [];
  for (let i = 0; i < LATITUDES; i++) {
    const theta = Math.PI * (i + .5) / LATITUDES;
    const radius = Math.sin(theta);
    const n = Math.max(3, Math.round(2 * LATITUDES * radius));
    for (let j = 0; j < n; j++) {
      const phi = 2 * Math.PI * (j + (i % 2) * .5) / n;
      position.push(Math.cos(phi) * radius, Math.cos(theta), Math.sin(phi) * radius);
      seed.push(Math.random() * .8);
    }
  }
  for (let left = Math.round(seed.length * .15); left > 0; left--) {
    const y = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(1 - y * y);
    position.push(Math.cos(phi) * radius, y, Math.sin(phi) * radius);
    seed.push(.82 + Math.random() * .18);
  }
  return { position: new Float32Array(position), seed: new Float32Array(seed) };
}

export function createOrb(canvas: HTMLCanvasElement): Orb | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX.replace("${NOISE}", NOISE)], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const { position, seed } = points();
  for (const [name, data, size] of [["d", position, 3], ["sd", seed, 1]] as const) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const slot = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, size, gl.FLOAT, false, 0, 0);
  }
  const at = Object.fromEntries(UNIFORMS.map(name => [name, gl.getUniformLocation(program, name)])) as Record<typeof UNIFORMS[number], WebGLUniformLocation | null>;
  gl.enable(gl.BLEND);
  gl.uniform1f(at.uA, 1);
  gl.uniform1f(at.uS, 1);
  gl.uniform3f(at.uMs, 0, 0, 0);

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const bumps = [0, 1, 2].map(() => ({ x: 0, y: 0, v: 0 }));
  const start = performance.now();
  let speaking = false;
  let visible = true;
  let frame = 0;

  const draw = () => {
    frame = 0;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    const t = still.matches ? 4 : (performance.now() - start) / 1000;
    const level = speaking ? .35 + .3 * Math.abs(Math.sin(t * 3.4) * Math.sin(t * 1.1 + 1)) : 0;
    bumps.forEach((bump, i) => {
      const floor = [0, .25, .45][i];
      const goal = level > floor ? Math.min(1, (level - floor) / (1 - floor) * 1.8) : 0;
      bump.v += (goal - bump.v) * (goal > bump.v ? .15 : .06);
      const angle = t * (.23 + .07 * i) + i * 2.1;
      const radius = .36 + .18 * (.5 + .5 * Math.sin(t * (.31 + .05 * i) + i));
      bump.x = Math.cos(angle) * radius;
      bump.y = Math.sin(angle) * radius;
    });
    const light = document.documentElement.dataset.theme !== "dark";
    gl.blendFunc(gl.ONE, light ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
    gl.uniform1f(at.uL, light ? 1 : 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(at.uT, t);
    gl.uniform1f(at.uPx, 1.9 * dpr * Math.max(.45, Math.min(1.1, canvas.clientWidth / 460)));
    gl.uniform1f(at.uAsp, width / height);
    gl.uniform1f(at.uRY, t * .12);
    gl.uniform1f(at.uRX, -.3 + Math.sin(t * .1) * .08);
    gl.uniform3f(at.uP0, bumps[0].x, bumps[0].y, bumps[0].v);
    gl.uniform3f(at.uP1, bumps[1].x, bumps[1].y, bumps[1].v);
    gl.uniform3f(at.uP2, bumps[2].x, bumps[2].y, bumps[2].v);
    gl.drawArrays(gl.POINTS, 0, seed.length);
    if (visible && !still.matches) frame = requestAnimationFrame(draw);
  };
  const queue = () => { frame ||= requestAnimationFrame(draw); };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) queue();
  });
  observer.observe(canvas);
  const resize = new ResizeObserver(queue);
  resize.observe(canvas);
  const theme = new MutationObserver(queue);
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  return {
    speak(on) { speaking = on; },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      theme.disconnect();
      gl.deleteProgram(program);
    }
  };
}
