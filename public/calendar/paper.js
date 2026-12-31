{
const $=i=>document.getElementById(i), N=40; // this copy runs from New Year's Day to Tet; the full calendar has 365 pages
const cv=$('gl'), gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const MON='January February March April May June July August September October November December'.split(' ');
const dayOf=i=>new Date(2027,0,1+i), lab=i=>MON[dayOf(i).getMonth()]+' '+dayOf(i).getDate();
let words=[]; fetch('days.json').then(r=>r.json()).then(j=>{words=j;say()}).catch(()=>{});

/* ---------- shaders ---------- */
const NOISE=`
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
// height of the ragged tear, in page pixels
float tearY(float u,float seed,float base,float amp){
  return base+amp*((n1(u*.018+seed*7.3)-.5)*2.+(n1(u*.09+seed*3.1)-.5)*.9+(n1(u*.42+seed)-.5)*.55+(n1(u*1.3+seed*5.)-.5)*.3);
}`;
const VS=`#version 300 es
precision highp float;
in vec2 a; uniform vec2 V,O,D; uniform float S,R,k,on,zb,rz,rx,bend,F,side,prog; uniform vec2 n,T,pull;
out vec2 q; out float ang; out float lift;
void main(){
  vec2 p=vec2(a.x*D.x,-S+a.y*(D.y+S)); q=p; float z=0.; ang=0.;
  if(on>.5){ float s=dot(p,n)-k;
    if(s>0.){ float t=s/R; if(t<3.14159265){p+=n*(R*sin(t)-s); z=R*(1.-cos(t)); ang=t;} else {p-=n*(2.*s-3.14159265*R); z=2.*R; ang=3.14159265;} } }
  // the freed side of a half-torn page swings with the finger
  float free=side>0.? (q.x-F)/D.x : (F-q.x)/D.x;
  float w=prog>=1.?1.:clamp(free*1.5+q.y/D.y*.45*prog,0.,1.)*step(.001,prog);
  w=w*w*(3.-2.*w); p+=pull*w; z+=length(pull)*.12*w;
  vec2 c=vec2(D.x*.5,D.y*.5); vec2 e=p-c;
  float b=bend*sin(q.y/D.y*3.1416+.6); z+=b*D.y*.12; ang+=bend*cos(q.y/D.y*3.1416+.6)*.3;
  float cx=cos(rx),sx=sin(rx); vec2 m=vec2(e.x,e.y*cx-z*sx); z=e.y*sx+z*cx;
  float cz=cos(rz),sz=sin(rz); m=mat2(cz,sz,-sz,cz)*m;
  vec2 w2=O+c+m+T; lift=z;
  w2=V*.5+(w2-V*.5)*(1.+z*.00055);
  gl_Position=vec4(w2.x/V.x*2.-1.,1.-w2.y/V.y*2.,-(z+zb)/3000.,1.);
}`;
const FS=`#version 300 es
precision highp float;
in vec2 q; in float ang; in float lift; out vec4 o;
uniform sampler2D tx; uniform vec2 D,n; uniform float S,seed,base,amp,F,side,prog,mode,R,k,on,shd,ready,dpr;
${NOISE}
vec3 paper(vec2 p){return vec3(.965,.935,.9)-.035*h2(floor(p*1.6));}
void main(){
  float ty=tearY(q.x,seed,base,amp), d=q.y-ty, al=1.;
  bool torn=prog>=1.||(prog>0.&&(side>0.?q.x>F:q.x<F));
  float px=1./dpr;
  if(mode<.5){ if(torn) al=smoothstep(-px*.7,px*.7,d); }     // sheet
  else al=smoothstep(-px*.7,px*.7,-d);                      // stub left on the block
  if(mode>.5&&prog<1.&&!torn) discard;
  if(al<.01) discard;
  float v=q.y; if(v<0.){float m=.026*D.y; v=abs(mod(-v+m,2.*m)-m);}
  vec3 c=ready>.5?texture(tx,vec2(q.x/D.x,clamp(v/D.y,0.,1.))).rgb:paper(q);
  bool back=!gl_FrontFacing;
  if(back){ vec3 g=c; c=mix(paper(q),g,.13); }
  // split fibres: the white core of the paper shows along the rip
  if(torn||mode>.5){ float rim=(mode>.5?1.8:1.4)+2.6*n1(q.x*.16+seed*9.)+1.2*n1(q.x*.9+seed);
    float f=1.-smoothstep(rim*.55,rim,abs(d)); float fib=.94+.06*h2(floor(q*2.));
    c=mix(c,vec3(1.,.985,.965)*fib,f*.96); }
  if(mode>.5){ c*=mix(.8,1.,smoothstep(-S,base,q.y)); }
  // light
  float li=1.; float t=ang; if(on>.5||abs(ang)>0.) li=back? .8+.2*abs(cos(t)) : .62+.38*abs(cos(min(t,1.5708)*.92));
  if(back) li*=.97; c*=li;
  // flap shadow on the flat part of the same page and on the page below
  if(mode<.5&&shd>0.&&ang<=0.0001){
    float s=dot(q,n)-k;
    if(s>0.) c*=1.-shd*(.04+.4*exp(-s/(R*1.1)));
    else { vec2 m=q-n*(2.*s)+n*3.14159*R; vec2 h=D*.5; vec2 e=abs(m-h)-h; float g=max(e.x,e.y);
      c*=1.-shd*.34*(1.-smoothstep(-8.,26.,g))*smoothstep(0.,R,-s+R*.6); }
  }
  o=vec4(c*al,al);
}`;
const VQ=`#version 300 es
precision highp float;in vec2 a;uniform vec2 V;uniform vec4 r;uniform float zb;out vec2 p;
void main(){p=r.xy+a*r.zw;gl_Position=vec4(p.x/V.x*2.-1.,1.-p.y/V.y*2.,-zb/3000.,1.);}`;
const FQ=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform vec4 col;uniform vec2 c,h;uniform float rot,soft,kind,seed,base,amp;uniform vec2 O;
${NOISE}
void main(){
  if(kind<.5){o=vec4(col.rgb*col.a,col.a);return;}
  if(kind<1.5){vec2 e=p-c;float s=sin(-rot),k=cos(-rot);e=vec2(e.x*k-e.y*s,e.x*s+e.y*k);vec2 d=abs(e)-h;float g=length(max(d,0.))+min(max(d.x,d.y),0.);
    float al=col.a*(1.-smoothstep(-soft,soft,g));o=vec4(col.rgb*al,al);return;}
  float ty=O.y+tearY(p.x-O.x,seed,base,amp);float al=col.a*(1.-smoothstep(0.,soft,p.y-ty));o=vec4(col.rgb*al,al);
}`;
if(!gl){ $('line').textContent='This calendar needs WebGL to tear.'; throw new Error('no webgl2'); }
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const x=gl.getActiveUniform(p,i);u[x.name]=[gl.getUniformLocation(p,x.name),x.type]}return{p,u}}
let P,Q,mesh,quad;
function grid(w,h){const v=[],ix=[];for(let y=0;y<=h;y++)for(let x=0;x<=w;x++)v.push(x/w,y/h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*(w+1)+x;ix.push(i,i+w+1,i+1,i+1,i+w+1,i+w+2)}
  const a=gl.createVertexArray();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return{a,n:ix.length}}
function setup(){P=prog(VS,FS);Q=prog(VQ,FQ);mesh=grid(44,72);quad=grid(1,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0)}
function put(o,m,un){gl.useProgram(o.p);for(const k in un){const u=o.u[k];if(!u)continue;const v=un[k];if(u[1]===gl.FLOAT)gl.uniform1f(u[0],v);else if(u[1]===gl.FLOAT_VEC2)gl.uniform2f(u[0],v[0],v[1]);else if(u[1]===gl.FLOAT_VEC4)gl.uniform4f(u[0],...v);else gl.uniform1i(u[0],v)}
  gl.bindVertexArray(m.a);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}

/* ---------- page images ---------- */
const cache=new Map(), sheets=new Map(); // each file in s/ holds four days side by side
function four(k){let p=sheets.get(k);if(!p){p=fetch(`s/${k}.webp?v=2`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>createImageBitmap(b));p.catch(()=>sheets.delete(k));sheets.set(k,p);if(sheets.size>5){const[o,q]=sheets.entries().next().value;sheets.delete(o);q.then(b=>setTimeout(()=>b.close(),4000)).catch(()=>{})}}return p}
function page(i,peek){
  if(i<0||i>=N) return null;
  let c=cache.get(i); if(c){cache.delete(i);cache.set(i,c);return c}
  if(peek) return null;
  c={ok:0,t:null}; cache.set(i,c);
  four(i>>2).then(b=>createImageBitmap(b,(i%4)*840,0,840,1260)).then(im=>{
    if(cache.get(i)!==c) return im.close();
    c.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,c.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
    im.close();c.ok=1;wake()}).catch(()=>setTimeout(()=>{if(cache.get(i)===c)cache.delete(i);wake()},1500));
  if(cache.size>24){const[k,o]=cache.entries().next().value;if(o.t)gl.deleteTexture(o.t);cache.delete(k)}
  return c;
}

/* ---------- layout ---------- */
let vw,vh,dpr,W,H,S,O=[0,0],bind,R0;
const box=(e,x,y,w,h)=>{e.style.left=x+'px';e.style.top=y+'px';if(w!=null)e.style.width=w+'px';if(h!=null)e.style.height=h+'px'};
function layout(){
  vw=document.documentElement.clientWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,2.5);
  cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);
  const bar=$('bar').offsetHeight, av=vh-bar-18, B=Math.min(vw*.95,av/2.15,620), x=(vw-B)/2;
  let y=Math.max(4,(av-B*2.15)/2);
  const cw=B*.82,ch=cw*760/1200,cx=(vw-cw)/2;
  box($('crown'),cx,y+B*.045,cw,ch); box($('nail'),vw/2-5,y-2);
  box($('cord'),0,0,vw,y+ch);$('cord').firstElementChild.setAttribute('d',`M${vw/2-cw*.13} ${y+B*.045+ch*.2}L${vw/2} ${y+3}L${vw/2+cw*.13} ${y+B*.045+ch*.2}`);
  y+=B*.045+ch; const ls=document.querySelectorAll('.link');box(ls[0],vw/2-B*.2,y-3,null,B*.035+6);box(ls[1],vw/2+B*.2,y-3,null,B*.035+6);
  y+=B*.03; W=B*.86;H=W*1.5;S=H*.088;bind=S*.27;
  O=[(vw-W)/2,y+B*.045+S]; R0=W*.105;
  box($('board'),x,y,B,B*.045+S+H+B*.13);
  box($('line'),x+16,O[1]+H+W*.035,B-32,B*.13-W*.035-8);$('line').style.fontSize=clamp(B*.04,13,20)+'px';
  box($('end'),x+20,O[1],B-40,H);
  block();wake();
}
function block(){const t=clamp((N-cur.i)/N)*W*.035+ (cur.i<N?2:0);const b=$('block');b.hidden=cur.i>=N;box(b,O[0]+1.5,O[1]-S+4,W+t*.45,H+S-4+t)}

/* ---------- state ---------- */
const sheet=(i,x={})=>({i,seed:(i*.6180339)%1*50+1,prog:0,side:1,n:[0,1],k:0,on:0,pull:[0,0],T:[0,0],rz:0,rx:0,bend:0,...x});
let cur=sheet(0) /* every visitor starts on a whole block */,flyers=[],drag=null,ghost=null,enter=0,enterFor=.5,auto=null,rew=null,raf=0,last=0,idle=0,used=false;
const nextOf=i=>{if(!auto)return i+1;const j=auto.L.indexOf(i);return j<0||j+1>=auto.L.length?auto.to:auto.L[j+1]};
const greet=()=>{$('line').textContent=auto?`Tearing to ${lab(auto.to)}. Tap to stop.`:used?'Happy New Year 2027':'Drag up to lift. Keep pulling to tear.'};
const stubLen=(i,age)=>{const r=((i*.7548776)%1);return bind+S*(.27+.34*r)*(1-age*.07)};
const amp=()=>Math.max(3,W*.016);

/* finger to fold: find how much paper must be past the crease so the grabbed point sits under the finger */
function fold(c,p0,f){
  const dx=p0[0]-f[0],dy=p0[1]-f[1],D=Math.hypot(dx,dy); c.on=0;c.pull=[0,0];
  if(D<.6) return 0;
  const n=[dx/D,dy/D],R=R0,base=stubLen(c.i,0); c.n=n;
  let ex0,ex;
  if(n[1]<.12){ ex0=ex=D }
  else{
    let s; const lim=Math.PI*R;
    if(D>=lim) s=(D+lim)/2; else{let a=0,b=lim;for(let i=0;i<24;i++){const m=(a+b)/2;m-R*Math.sin(m/R)<D?a=m:b=m}s=b}
    let k=p0[0]*n[0]+p0[1]*n[1]-s; const y=base*n[1]-S*n[1]+R*.3, l=0, r=W*n[0];
    const F=c.side>0?W*(1-c.prog):W*c.prog;
    const L0=Math.max(l,r)+y, L=c.prog>=1?-1e4:(c.prog>0?(c.side>0?Math.max(0,F*n[0]):Math.max(F*n[0],r)):Math.max(l,r))+y;
    const over=Math.max(0,D-.66*clamp(p0[1],H*.4,H)); // a hard upward pull rips even before the crease reaches the binding
    ex0=Math.max(0,L0-k,over); ex=Math.max(0,L-k,over*.7); c.k=Math.max(k,L); c.on=1; ex*=.8;
  }
  const g=Math.min(ex,W*.5)*.7; c.pull=[-n[0]*g,-n[1]*g];
  return ex0;
}
function finish(c,held){
  c.prog=1; const f=Object.assign(c,{held,v:[0,0],w:0,t:0,anchor:null,pull0:c.pull.slice()});
  flyers.push(f); used=true; cur=sheet(nextOf(c.i)); snap(auto?.55:1); buzz(auto?8:28); greet(); done();
}
function done(){if(auto){page(auto.to);const j=auto.L.indexOf(cur.i);if(j>=0)for(const i of auto.L.slice(j,j+7))page(i)}else if(!rew){page(cur.i+1);page(cur.i+2);page(cur.i+3)}block();label();$('end').hidden=cur.i<N;cv.style.pointerEvents=cur.i<N?'':'none';$('line').hidden=cur.i>=N}
function label(){const e=$('date'),i=cur.i;e.querySelector('b').textContent=i<N?lab(i):'All done';e.setAttribute('aria-label',`Pick a day. Now showing ${i<N?lab(i):'no pages'}`);$('back').disabled=$('reset').disabled=i<1;$('rip').disabled=i>=N;if(!auto&&!rew)say()}
function say(){const i=cur.i;$('say').textContent=i<N?`${lab(i)}, 2027. ${words[i]||''}`:'All the pages are torn off.'}

/* ---------- sound and touch feedback ---------- */
let ac=null,noise,bus,loud=true;
const on=()=>!!ac&&ac.state==='running', AC=window.AudioContext||window.webkitAudioContext;
const icon=()=>$('mute').setAttribute('aria-pressed',loud&&on()); /* shows a cross until the phone really lets sound out */
function audio(then){
  if(!loud||!AC)return;
  try{
    /* iPhone: play like a video does, so the ring/silent switch does not mute the paper */
    if(navigator.audioSession)navigator.audioSession.type='playback';
    if(!ac){
      ac=new AC();ac.onstatechange=icon;
      const d=(noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)).getChannelData(0);let g=1;
      for(let i=0;i<d.length;i++){if(i%90===0)g=Math.random()**2.2;d[i]=(Math.random()*2-1)*g}
      /* louder for phone speakers, with a limiter so fast tearing does not crackle */
      const v=ac.createGain(),c=ac.createDynamicsCompressor();v.gain.value=5;c.threshold.value=-10;c.ratio.value=12;c.attack.value=.002;c.release.value=.08;
      v.connect(c).connect(ac.destination);bus=v;
    }
    if(on())then?.();else ac.resume().then(()=>{icon();then?.()}).catch(()=>{});
  }catch{ac=null}
}
/* Phones refuse sound when a finger lands and allow it when the finger lifts or a button is tapped, so ask on each of those too. */
for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,()=>{if(loud&&!on()){const torn=drag?.c.prog>=1;audio(torn?()=>snap(.8):null)}},{capture:true,passive:true});
function burst(f,q,g,len){if(!loud||!on())return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime;s.buffer=noise;s.playbackRate.value=.8+Math.random()*.5;b.type='bandpass';b.frequency.value=f*(.85+Math.random()*.3);b.Q.value=q;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.006);v.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(b).connect(v).connect(bus);s.start(t,Math.random()*.5,len+.05)}
const snap=k=>{burst(2600,.6,.5*k,.16);burst(5200,.8,.25*k,.1)};
const buzz=m=>{try{navigator.vibrate?.(m)}catch{}};

/* ---------- pointer ---------- */
const loc=e=>[e.clientX-O[0],e.clientY-O[1]];
cv.addEventListener('pointerdown',e=>{
  if(auto||rew){halt();return}
  if(drag||ghost||enter>.05||cur.i>=N) return; const p=loc(e);
  if(p[0]<-14||p[0]>W+14||p[1]<-6||p[1]>H+16) return;
  audio(); const g=[clamp(p[0],2,W-2),clamp(p[1],0,H-2)];
  cv.setPointerCapture(e.pointerId);cv.classList.add('on');
  drag={id:e.pointerId,p0:g,f:g.slice(),to:p,v:[0,0],pt:performance.now(),pp:p,c:cur}; idle=0;wake();
});
cv.addEventListener('pointermove',e=>{const d=drag;if(!d||e.pointerId!==d.id)return;const p=loc(e),t=performance.now(),dt=Math.max(4,t-d.pt);for(const j of[0,1])d.v[j]=mix(d.v[j],(p[j]-d.pp[j])/dt*1000,.45);d.pp=p;d.pt=t;d.to=p;wake()});
function up(e){const d=drag;if(!d||e.pointerId!==d.id)return;drag=null;cv.classList.remove('on');if(performance.now()-d.pt>90)d.v=[0,0];
  const c=d.c;
  if(c.prog>=1){c.held=false;c.v=d.v.map(x=>clamp(x,-1900,1900));c.w=clamp(d.v[0]/900,-2.4,2.4)+(Math.random()-.5);}
  else{const far=Math.hypot(d.f[0]-d.p0[0],d.f[1]-d.p0[1]),sp=Math.hypot(...d.v);
    if(e.type!=='pointercancel'&&(c.prog>.5||(sp>1300&&far>W*.22)))ghost={p0:d.p0,f:d.f,v:d.v,go:1};
    else ghost={p0:d.p0,f:d.f,v:d.v,go:0}}
  wake()}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

/* ---------- actions ---------- */
function rip(){if(auto||rew)return halt();if(drag||ghost||enter>.05||cur.i>=N)return;audio();
  if(calm.matches){cur=sheet(cur.i+1);used=true;snap(.6);done();wake();return}
  const p0=[W*.84,H*.93];ghost={p0,f:p0.slice(),v:[-260,-1500],go:2,t:0};wake()}
function back(){if(auto||rew)return halt();if(drag||ghost||cur.i<1)return;audio();const old=cur.i-1;flyers=flyers.filter(f=>f.i!==old);cur=sheet(old);enterFor=.5;enter=calm.matches?0:1;burst(900,.5,.14,.2);done();wake()}
function go(i){auto=rew=null;flyers=[];ghost=drag=null;cur=sheet(i);enterFor=.5;enter=calm.matches?0:1;greet();done();wake()}
function halt(){if(auto||rew){auto=rew=null;greet();done();wake()}}
/* pick a day: pages rip themselves off until it shows, or fly back if it is an earlier one */
function tearTo(to){
  if(drag||to===cur.i&&!auto&&!rew) return;
  audio(); auto=rew=null; ghost=null; if(enter){enter=0;cur=sheet(cur.i)}
  if(calm.matches) return go(to);
  const a=cur.i; page(to);
  if(to>a){
    let L=[]; for(let i=a;i<to;i++)L.push(i);
    if(L.length>18){ // far away: show whole files of four days from the start, the middle and the end
      const k0=a>>2,k1=to>>2,ks=new Set([k0,k0+1,k1-1,k1]);for(const f of[.35,.68])ks.add(Math.round(k0+(k1-k0)*f));
      L=L.filter(i=>ks.has(i>>2)); }
    used=true; auto={L,to,t:0,late:0,n:0};
  }else{
    const set=new Set([a-1,a-2,a-3,to+2,to+1,to]);
    rew={L:[...set].filter(i=>i>=to&&i<a).sort((x,y)=>y-x),j:0,late:0};
  }
  greet();done();wake();
}
function autoStep(dt){
  if(rew&&!enter){
    if(rew.j>=rew.L.length){rew=null;done();return true}
    const i=rew.L[rew.j],c=page(i); if(!c?.ok&&(rew.late+=dt)<2.5) return true;
    rew.late=0;const under=cur.i;cur=sheet(i,{under});rew.j++;enterFor=rew.j===rew.L.length?.42:.17;enter=1;burst(900,.5,.12,.14);done();return true }
  if(!auto) return !!rew;
  if(cur.i===auto.to||cur.i>=N){auto=null;greet();done();return true}
  if(ghost) return true;
  const n=nextOf(cur.i),c=page(n); if(n<N&&!c?.ok&&(auto.late+=dt)<2.5) return true;
  const j=auto.L.indexOf(cur.i),left=auto.L.length-j;
  if(j<=0||left===1){auto.late=0;const p0=[W*(j%2?.2:.84),H*.93];ghost={p0,f:p0.slice(),v:[j%2?300:-300,-1900],go:2,t:0};return true}
  auto.t+=dt; const gap=Math.max(.085,.26-.05*Math.min(j,left)); if(auto.t<gap) return true;
  auto.t=0;auto.late=0;const p=cur,d=auto.n++%2?1:-1;p.on=0;p.pull=[0,0];finish(p,false);
  p.v=[d*(250+Math.random()*900),-(900+Math.random()*1100)];p.w=d*(1+Math.random()*3);p.quick=1;return true;
}
$('rip').onclick=rip;$('back').onclick=back;$('again').onclick=()=>go(0);
$('reset').onclick=()=>{used=false;idle=0;tearTo(0)}; // pages fly back and the block is whole again
let was=false;$('mute').addEventListener('pointerdown',()=>{was=loud&&on()});
$('mute').onclick=e=>{if(!e.detail)was=$('mute').getAttribute('aria-pressed')==='true';loud=!was;icon();if(loud)audio(()=>{icon();snap(.6)})};icon();
addEventListener('keydown',e=>{if($('pick').open)return;if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();rip()}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();back()}});
let pm=0;
function picker(){$('months').innerHTML=MON.slice(0,2).map((m,i)=>`<button type="button" data-m="${i}" aria-pressed="${i===pm}" aria-label="${m}">${m.slice(0,3)}</button>`).join('');
  const f=(new Date(2027,pm,1).getDay()+6)%7,n=new Date(2027,pm+1,0).getDate();
  $('days').innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<i>${d}</i>`).join('')+'<span></span>'.repeat(f)+Array.from({length:n},(_,j)=>{const i=Math.round((new Date(2027,pm,j+1)-new Date(2027,0,1))/864e5);return`<button type="button" data-i="${i}" class="${(j+f)%7===6?'sun':''}${i<cur.i?' off':''}" ${i>=N?'disabled ':''}${i===cur.i?'aria-current="date"':''}>${j+1}</button>`}).join('')}
$('date').onclick=()=>{pm=dayOf(Math.min(cur.i,N-1)).getMonth();picker();$('pick').showModal()};
$('months').onclick=e=>{const b=e.target.closest('[data-m]');if(b){pm=+b.dataset.m;picker();$('months').children[pm].focus()}};
$('days').onclick=e=>{const b=e.target.closest('[data-i]');if(b){$('pick').close();tearTo(+b.dataset.i)}};
$('pick').addEventListener('close',()=>wake());
$('shut').onclick=()=>$('pick').close();$('pick').onclick=e=>{if(e.target===$('pick'))$('pick').close()};

/* ---------- simulation ---------- */
let grain=0;
function pullOn(p0,f,dt,rate){ // bend, then rip
  const c=cur, before=c.prog, ex=fold(c,p0,f), want=clamp((ex-W*.045)/(W*.36));
  if(want>c.prog){ if(c.prog===0){const s=c.n[0];c.side=Math.abs(s)>.06?Math.sign(s):(p0[0]>W/2?1:-1)} c.prog=Math.min(want,c.prog+rate*dt); fold(c,p0,f) }
  const d=c.prog-before; if(d>0){grain+=d; while(grain>.028){grain-=.028;burst(2300+c.prog*1700,.7,.22+Math.random()*.22,.045+Math.random()*.05);buzz(4)}}
  return c.prog>=.999;
}
function step(dt){
  let live=autoStep(dt);
  if(enter>0){enter=Math.max(0,enter-dt/enterFor);live=true;const e=enter*enter*(3-2*enter);cur.T=[e*W*.5,-e*(O[1]+H*1.15)];cur.rz=e*.35;cur.bend=e*.8;if(!enter){cur.under=null;cur.T=[0,0];cur.rz=cur.bend=0;burst(500,.6,.2,.09)}}
  if(drag){live=true;const d=drag;for(const j of[0,1])d.f[j]+=(d.to[j]-d.f[j])*(1-Math.exp(-dt*26));
    if(d.c===cur){if(pullOn(d.p0,d.f,dt,5))finish(cur,true)}}
  else if(ghost){live=true;const g=ghost;
    if(g.go){ g.t=(g.t||0)+dt; const sp=Math.max(1100,Math.hypot(...g.v)); const l=Math.hypot(...g.v)||1; const dir=g.v[0]||g.v[1]?[g.v[0]/l,g.v[1]/l]:[-cur.n[0],-cur.n[1]];
      const ease=g.go===2?clamp(g.t/.28,.15,1):1; g.f=[g.f[0]+dir[0]*sp*ease*dt,g.f[1]+dir[1]*sp*ease*dt];
      if(pullOn(g.p0,g.f,dt,6)){const c=cur;finish(c,false);c.v=[dir[0]*sp*.55,dir[1]*sp*.55];c.w=dir[0]*1.6-c.side*.5;ghost=null}
      else if(g.t>1.6){cur.prog=1;const c=cur;finish(c,false);c.v=[dir[0]*400,dir[1]*400];ghost=null} }
    else{ for(const j of[0,1]){g.v[j]+=((g.p0[j]-g.f[j])*190-g.v[j]*23)*dt;g.f[j]+=g.v[j]*dt} fold(cur,g.p0,g.f);
      if(Math.hypot(g.f[0]-g.p0[0],g.f[1]-g.p0[1])<.8&&Math.hypot(...g.v)<12){cur.on=0;cur.pull=[0,0];ghost=null} } }
  else if(!used&&cur.i<N&&!enter&&!calm.matches&&!$('pick').open){ // idle corner lift, a silent hint
    live=true;idle+=dt;const t=idle%4.6;if(t>1.1&&t<2.9){const e=Math.sin((t-1.1)/1.8*Math.PI)**2;const p0=[W*.95,H*.98];fold(cur,p0,[p0[0]-W*.2*e,p0[1]-W*.3*e])}else{cur.on=0;cur.pull=[0,0]} }
  for(const f of flyers){live=true;f.t+=dt;const u=1-Math.exp(-dt*5);
    f.pull=f.pull.map(x=>x);
    if(f.on){const end=(f.n[0]>0?W*f.n[0]:0)+H*f.n[1]; f.k+=dt*W*(f.held?.12:1.1); f.sh=clamp((end-f.k)/(W*.5)); if(f.k>end)f.on=0}
    f.bend+=(.75-f.bend)*u;
    if(f.held&&drag&&drag.c===f){const d=drag;f.anchor??=[d.f[0]-f.T[0],d.f[1]-f.T[1]];const nx=[d.f[0]-f.anchor[0],d.f[1]-f.anchor[1]];f.w=mix(f.w,clamp((nx[0]-f.T[0])/dt/2600,-1.2,1.2),.2);f.T=nx;f.rz+=(clamp(f.w*.5,-.5,.5)-f.rz)*u;f.rx+=(-.25-f.rx)*u}
    else{f.held=false;f.v[1]+=1750*dt;f.v[0]*=1-dt*.7;f.v[1]*=1-dt*.55;f.v[0]+=Math.sin(f.t*5+f.seed)*260*dt;f.T=[f.T[0]+f.v[0]*dt,f.T[1]+f.v[1]*dt];f.rz+=f.w*dt;f.rx+=(.9+Math.abs(f.w)*.5)*dt*(f.v[1]>0?-1.3:-.5)}
  }
  flyers=flyers.slice(-11).filter(f=>f.held||(!(f.quick&&O[1]+f.T[1]<-H*1.25)&&f.t<4&&O[1]+f.T[1]<vh+H*.7&&Math.abs(f.T[0])<vw+W));
  return live;
}

/* ---------- drawing ---------- */
function one(c,mode,o={}){
  const t=page(c.i,mode>.5||c.prog>=1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t?.ok?t.t:null);
  put(P,mesh,{tx:0,V:[vw,vh],O,D:[W,H],S,R:R0,k:c.k,on:c.on,n:c.n,T:c.T,rz:c.rz,rx:c.rx,bend:c.bend,pull:c.pull,zb:0,F:c.side>0?W*(1-c.prog):W*c.prog,side:c.side,prog:c.prog,seed:c.seed,base:stubLen(c.i,0)-S,amp:amp(),mode,shd:c.on?(c.sh??1):0,ready:t?.ok?1:0,dpr,...o});
}
const FLAT={k:0,on:0,T:[0,0],rz:0,rx:0,bend:0,pull:[0,0]};
function draw(){
  gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(cur.i<N){
    const u=cur.under??nextOf(cur.i);if(u<N) one(sheet(u),0,{zb:-20,k:cur.k,n:cur.n,on:0,shd:cur.on?1:0});
    if(!enter) one(cur,0);
  }
  // stubs: oldest is nearest to you and shortest
  const a=[];if(cur.i<N&&cur.prog>0)a.push([cur,0]);for(let j=1;j<=5;j++)if(cur.i-j>=0)a.push([sheet(cur.i-j,{prog:1}),j]);
  a.forEach(([c,age],j)=>{const base=stubLen(c.i,age)-S,z=3+j*.5;
    if(c.prog>=1)put(Q,quad,{V:[vw,vh],r:[O[0],O[1]-S,W,S*1.5],zb:z-.2,kind:2,col:[.16,.03,.03,.24],soft:6,seed:c.seed,base,amp:amp(),O});
    one(c,1,{...FLAT,zb:z,base})});
  put(Q,quad,{V:[vw,vh],r:[O[0]-3,O[1]-S-2,W+6,bind+2],zb:8,kind:0,col:[.07,.063,.063,1],c:[0,0],h:[0,0],rot:0,soft:1,seed:0,base:0,amp:0,O});
  gl.depthMask(false);put(Q,quad,{V:[vw,vh],r:[O[0]-3,O[1]-S+bind,W+6,6],zb:8,kind:1,col:[.1,0,.01,.4],c:[vw/2,O[1]-S+bind-4],h:[W/2,3],rot:0,soft:6,seed:0,base:0,amp:0,O});gl.depthMask(true);
  const top=flyers.map(f=>[f,1]);if(enter&&cur.i<N)top.push([cur,enter]);
  for(const[f,al]of top){
    const x=O[0]+W/2+f.T[0]+f.pull[0]+16,y=O[1]+H/2+f.T[1]+f.pull[1]+30,c=Math.abs(Math.cos(f.rx));
    gl.disable(gl.DEPTH_TEST);const rr=Math.hypot(W,H)/2+34;if(!f.quick)put(Q,quad,{V:[vw,vh],r:[x-rr,y-rr,rr*2,rr*2],zb:9,kind:1,col:[.2,.01,.03,.26*(f===cur?1-enter*.6:clamp(1-f.t*.35))],c:[x,y],h:[W/2,Math.max(4,H/2*c)],rot:f.rz,soft:30,seed:0,base:0,amp:0,O});gl.enable(gl.DEPTH_TEST);
    gl.clear(gl.DEPTH_BUFFER_BIT);one(f,0,{zb:0});
  }
}
function frame(t){raf=0;let dt=clamp((t-last)/1000,.004,.1) /* a frame's timestamp can precede wake() */,live=false;last=t;for(let n=Math.ceil(dt/.02),j=0;j<n;j++)live=step(dt/n);draw();if(live)raf=requestAnimationFrame(frame)}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cache.clear()});
cv.addEventListener('webglcontextrestored',()=>{setup();wake()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
new ResizeObserver(()=>layout()).observe(document.documentElement);
setup();
// inside the portfolio the calendar hangs over the table, so the page behind it must not scroll
if(parent!==self){document.documentElement.classList.add('hung');addEventListener('wheel',e=>e.preventDefault(),{passive:false})}
page(cur.i);layout();done();document.fonts?.ready.then(()=>layout());
}
