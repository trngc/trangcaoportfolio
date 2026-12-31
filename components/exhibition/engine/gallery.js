// Exhibition. The rooms are flat surfaces with light worked out in advance (img/light.png), so the page only has to show them.
import * as THREE from 'three';
import {
  works,
  more,
  articles,
  banners,
  links,
  mail,
  LEGAL,
  rooms as doors,
  folders,
  things,
  about,
  story,
  jobs,
  schools
} from '@/content/exhibition';
import { $, clamp, mix, ease, still, touch, mouse, isDark, STAND, FILES } from './util';
const canvas = $('#gallery'),
  V = (x, y, z) => new THREE.Vector3(x, y, z);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
THREE.ColorManagement.enabled = false;
const scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(46, 1, 0.08, 220),
  load = new THREE.TextureLoader(watch(new THREE.LoadingManager())),
  night = { value: 0 };
/* How far the loading is, from 0 to 1: every picture and file counts as it arrives, then every texture as it goes to the graphics card. */
let arrived = 0,
  tell = () => {};
const PIECES = 116;
export const onProgress = f => {
  tell = f;
};
function came() {
  arrived++;
  tell(Math.min(1, arrived / PIECES) * 0.8);
}
function watch(m) {
  m.onProgress = came;
  return m;
}
const file = async url => {
  const r = await (await fetch(url)).json();
  came();
  return r;
};
const tex = (u, mip = true) => {
  const t = load.load(u);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  if (!mip) {
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
  }
  return t;
};
const HASH =
  'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}';
// One wall for the whole building: trowelled plaster in a pale, barely warm cream (CREAM), with a dark shadow gap at the foot. The case study
// rooms use the same picture and colour in components/story/Room.module.css. The floor is slate tile. Light comes from the baked map.
const CREAM = 'vec3(1.007,1.,.983)';
let plaster;
const wall = (o = {}) =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: !!o.floor,
    depthWrite: true,
    uniforms: { map: { value: light }, rock: { value: o.floor ? polished : plaster }, night },
    vertexShader:
      'attribute vec3 paint; varying vec3 vP; attribute vec2 uv2x; attribute vec3 metre; varying vec2 vU,vR; varying vec3 vW,vM; void main(){ vP=paint; vU=uv;vR=uv2x;vM=metre;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:
      HASH +
      `uniform sampler2D map,rock; uniform float night; varying vec2 vU,vR; varying vec3 vW,vM,vP;
  float line(float d,float w,float px){ return 1.-smoothstep(w,w+px*1.5,d); }
  void main(){ if(vR.x>-.5&&distance(vR,vec2(.5))>.5) discard; float l=texture2D(map,vU).r; l=mix(l,pow(l,2.6)*.42,night); vec2 m=vM.xy, px=fwidth(m); float t=1.; vec2 gx=dFdx(m),gy=dFdy(m);
  ${
    o.floor
      ? `t=.5*(textureGrad(rock,m/4.2,gx/4.2,gy/4.2).r+textureGrad(rock,m.yx/9.7+.3,gy.yx/9.7,gx.yx/9.7).r)/.588; t=1.+(t-1.)*.8; vec2 T=vM.z>2.5?vec2(4.,3.):vec2(1.8,.9), j=abs(fract(m/T+.5)-.5)*T; t*=.95+.1*hash(floor(m/T+.5)); t*=1.-.3*max(line(j.x,.003,px.x),line(j.y,.003,px.y)); if(vM.z>2.5) t=1.02+(t-1.)*.42; else if(vM.z>.5) t=1.;`
      : `if(vM.z<.5){ t=mix(.16,1.,smoothstep(.05,.05+px.y,m.y)); t*=1.+.02*(noise(m*.8)-.5)+.2*(textureGrad(rock,m/3.1,gx/3.1,gy/3.1).r-.5); }
      if(vM.z>1.5){ t=1.+.03*(noise(m*.5+3.)-.5)+.028*(noise(m*vec2(1.1,2.6)+9.)-.5)+.24*(textureGrad(rock,m/3.1,gx/3.1,gy/3.1).r-.5); }`
  }
  ${o.floor ? '' : '/* the wall with the three doors is in soft shade around the lit names, so that they glow */ if(abs(vW.z+131.5)<.02) { float y=abs(vW.y); t*=1.-.36*smoothstep(.6,5.,y)*(1.-.6*smoothstep(5.4,8.,y)); }'}
  vec3 c=min(vec3(l*t)*vP,vec3(1.))*mix(vec3(1.,.997,.99)*${o.floor ? 'vec3(1.004,1.,.99)' : CREAM},vec3(.99,.99,1.),night); float al=1.; ${o.floor ? 'vec3 e=normalize(cameraPosition-vW); al=mix(.95,.6,pow(1.-abs(e.y),3.)); if(vM.z>2.5) al=mix(.99,.8,pow(1.-abs(e.y),4.));' : ''} gl_FragColor=vec4(c+(hash(gl_FragCoord.xy)-.5)/200.,al); }`
  });
let light,
  polished,
  data,
  ready = false,
  W,
  H,
  pos = 0,
  tracks = { main: [], playground: [], writing: [], about: [] },
  keys = tracks.main,
  art = [],
  fig,
  figGlow,
  frameNo = STAND,
  lastFig = V(0, 0, 0),
  captionAt = -2,
  stopsAt = [];

const raw = hex => new THREE.Color(...[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)); // colours straight to the screen, as the shaders do
const solid = [],
  vinyl = []; // vinyl: lettering on concrete, dark by day and light by night
function rooms(quads, size, floor, skip = () => false) {
  const p = [],
    uv = [],
    r = [],
    ix = [],
    me = [],
    co = [];
  const plain = [1, 1, 1],
    glowing = [1.35, 1.35, 1.35], // the openings of the three doors are lit
    painted = [...works, ...doors].map(w => [1, 3, 5].map(i => (parseInt(w.paint.slice(i, i + 2), 16) / 255) * 1.12));
  let n = 0;
  for (const q of quads) {
    if ((q.k === 'floor') !== floor || (q.c >= 0 && q.c < 4) || skip(q)) continue; // 0 to 3 are the blocks behind the four screens; the rounded cases stand in their place
    const [x, y, w, h] = q.m,
      dy = q.r ? -0.02 : 0,
      flat = Math.abs(q.v[1]) < 0.01,
      L = Math.hypot(...q.u),
      kind = q.k === 'light' || q.k === 'plain' || (floor && q.c === 7) ? 1 : floor && q.c === 9 ? 3 : q.k === 'plaster' ? 2 : flat ? 1 : 0,
      sx = Math.sign(q.u[0] + q.u[2]) || 1;
    for (const [a, b] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ]) {
      const P = [0, 1, 2].map(k => q.o[k] + q.u[k] * a + q.v[k] * b);
      p.push(P[0], P[1] + dy, P[2]);
      me.push(...(flat ? [P[0], P[2]] : [((P[0] * q.u[0] + P[2] * q.u[2]) / L) * sx, P[1]]), kind);
      co.push(
        ...(P[2] > -133 && q.c >= 4 && q.c < 7
          ? glowing
          : q.c >= 0
            ? q.c === 8
              ? [1.12, 1.12, 1.12]
              : q.c === 7 && P[1] > 6.5 && flat
                ? [1.4, 1.4, 1.4]
                : q.c === 6 && P[2] < -180
                  ? painted[6].map(v => v * 1.22) // the side walls of the About room, as light as every other wall
                  : painted[q.c] || plain
            : plain)
      );
      uv.push((x + 0.5 + a * (w - 1)) / size[0], 1 - (y + 0.5 + b * (h - 1)) / size[1]);
      r.push(...(q.r ? [a, b] : [-1, -1]));
    }
    ix.push(n, n + 1, n + 2, n, n + 2, n + 3);
    n += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('metre', new THREE.Float32BufferAttribute(me, 3));
  g.setAttribute('uv2x', new THREE.Float32BufferAttribute(r, 2));
  g.setAttribute('paint', new THREE.Float32BufferAttribute(co, 3));
  g.setIndex(ix);
  return g;
}
const both = m => {
  const g = m.clone();
  g.scale.y *= -1;
  g.position.y *= -1;
  const w = new THREE.Group();
  w.add(m, g);
  scene.add(w);
  return [m, g];
}; // everything also hangs upside down under the see-through floor: the reflection
// Works are always in colour and always fully lit. The one under the cursor comes forward and turns to it (`lift`),
// and a soft light follows the cursor over it. Nothing else in the room changes.
const GLEAM = 'uniform float held; uniform vec2 at; vec3 gleam(vec3 c, vec2 u){ vec2 d=u-at; return c*(1.+held*.14*exp(-dot(d,d)*7.)); } ';
const touched = () => ({ held: { value: 0 }, at: { value: new THREE.Vector2(0.5, 0.5) } });
const picture = (url, w, h, at, yaw, item) => {
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { map: { value: url && tex(url) }, ...touched() },
    vertexShader: 'varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D map; varying vec2 vU; ${GLEAM}void main(){ gl_FragColor=vec4(gleam(texture2D(map,vU).rgb,vU),1.); }`
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.copy(at);
  m.rotation.y = yaw;
  const [a] = both(m);
  a.userData = { item, w, h };
  art.push({ m: a, mat, on: 0 });
  hits.push(a);
  return a;
};
const lettering = (text, w, size, at, yaw = 0, o = {}) => {
  const c = document.createElement('canvas'),
    x = c.getContext('2d'),
    lines = [].concat(text),
    px = 200,
    f = `${o.weight || 500} ${px}px Satoshi`;
  x.font = f;
  x.letterSpacing = o.track || '-9px';
  const cw = Math.max(...lines.map(l => x.measureText(l).width)) + 60;
  c.width = cw;
  c.height = px * 1.12 * lines.length + 70;
  x.font = f;
  x.letterSpacing = o.track || '-9px';
  x.fillStyle = o.wall ? '#fff' : '#0b0b0c';
  x.textBaseline = 'top';
  if (o.center) x.textAlign = 'center';
  lines.forEach((l, i) => x.fillText(l, o.center ? cw / 2 : 20, 20 + i * px * 1.12));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  const s = size || (w / cw) * px,
    m = new THREE.Mesh(
      new THREE.PlaneGeometry((cw / px) * s, (c.height / px) * s),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })
    );
  m.position.copy(at);
  m.rotation.y = yaw;
  if (o.wall) vinyl.push(m.material);
  both(m);
  return m;
};

/* ---------- The magazine wall ---------- */
const picked = url =>
  new Promise(ok => {
    const i = new Image();
    i.onload = () => {
      came();
      ok(i);
    };
    i.onerror = () => {
      came();
      ok(null);
    };
    i.src = url;
  });
const sheet2d = (w, h, bg) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  x.textBaseline = 'alphabetic';
  return [c, x];
};
const cover = (x, img, X, Y, W, H, top = 0.5) => {
  const s = Math.max(W / img.width, H / img.height),
    w = W / s,
    h = H / s;
  x.drawImage(img, (img.width - w) / 2, (img.height - h) * top, w, h, X, Y, W, H);
};
const fitText = (x, t, w, weight = 700, max = 999) => {
  x.font = `${weight} 100px Satoshi`;
  x.letterSpacing = '-5px';
  const s = Math.min(max, (100 * w) / (x.measureText(t).width - 5));
  x.font = `${weight} ${s}px Satoshi`;
  x.letterSpacing = -s * 0.05 + 'px';
  return s;
};
/** On a phone the drawings go to the graphics card at 60% of their size: all of them at full size would take 500 MB, and Safari closes pages for less. */
const small = touch && Math.min(screen.width, screen.height) < 700;
const shrink = c => {
  if (!small || c.width * c.height < 3e5) return c;
  const o = document.createElement('canvas');
  o.width = Math.round(c.width * 0.6);
  o.height = Math.round(c.height * 0.6);
  const x = o.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.drawImage(c, 0, 0, o.width, o.height);
  c.width = c.height = 1;
  return o;
};
/** A flat work on a wall: a step forward, and a turn to the cursor. */
const forward = (m, out, turn) => {
  const p = m.position.clone(),
    q = m.quaternion.clone(),
    n = V(0, 0, 1).applyQuaternion(q),
    t = new THREE.Quaternion(),
    o = new THREE.Euler();
  return (e, tx, ty) => {
    m.position.copy(p).addScaledVector(n, out * e);
    m.quaternion.copy(q).multiply(t.setFromEuler(o.set(-ty * turn * e, tx * turn * e, 0)));
    m.scale.setScalar(1 + 0.03 * e);
  };
};
const print = d => {
  const c = shrink(d),
    t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  return t;
};
/** `vS` is how much light the curved paper catches. */
const paper = map =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { map: { value: map }, night, ...touched() },
    vertexShader:
      'attribute float shade; varying float vS; varying vec2 vU; void main(){vU=uv;vS=shade;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D map; uniform float night; varying vec2 vU; varying float vS; ${GLEAM}void main(){ gl_FragColor=vec4(gleam(texture2D(map,vU).rgb*mix(vS,vS*.82,night),vU),1.); }`
  });
const steel = new THREE.MeshBasicMaterial({ color: 0x8d8d92 }),
  clear = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }),
  rim = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
/** A magazine cover: the name across the top, then the role in type you can read from across the room. */
async function drawCover(it) {
  const W = 880,
    H = 1172,
    [c, x] = sheet2d(W, H, it.bg || '#fafafa');
  if (it.img) {
    const im = await picked(`${FILES}img/m-${it.img}.webp`); // the picture of the project again, lower, so the name has room
    if (im) cover(x, im, 0, 0, W, H, 1);
  }
  x.fillStyle = it.ink;
  const s = fitText(x, it.cover, W - 84),
    low = /[gjpqy]/.test(it.cover) ? s * 0.2 : 0,
    top = 36 + s * 0.78;
  x.fillText(it.cover, 38, top);
  x.font = '500 62px Satoshi';
  x.letterSpacing = '-1.9px';
  const rows = it.role
    .split(' ')
    .reduce(
      (o, w) => (
        x.measureText((o.at(-1) + ' ' + w).trim()).width > W - 90 ? o.push(w) : (o[o.length - 1] = (o.at(-1) + ' ' + w).trim()),
        o
      ),
      ['']
    );
  if (it.when) rows.push(it.when);
  rows.forEach((t, i) => x.fillText(t, 44, top + low + 88 + i * 68));
  if (it.mark) {
    const room = H - (top + low + 88 + rows.length * 68) - 40;
    x.font = '700 700px Satoshi';
    x.letterSpacing = '-50px';
    const k = Math.min(1, (W - 70) / x.measureText(it.mark).width, room / 540);
    x.font = `700 ${700 * k}px Satoshi`;
    x.letterSpacing = -50 * k + 'px';
    x.fillText(it.mark, 30, H - 52 - (/[gjpqy]/.test(it.mark) ? 130 * k : 0));
  }
  return c;
}
/** The tiled wall: pictures and words fill whole tiles. [item, what, column, row from the floor, tiles wide, tiles high] */
async function tiles() {
  const TILE = 1,
    X = -9,
    Z = -204,
    [hi, poster, late, curious, build, chat] = story,
    U = 200;
  const lines = sheet(18, 9, 3600, 1800, (x, W, H) => {
    x.fillStyle = '#fff';
    x.fillRect(0, 0, W, H);
    for (let c = 0; c < 18; c++)
      for (let r = 0; r < 9; r++) {
        const v = 250 + Math.round(5 * Math.sin(c * 12.9 + r * 78.2));
        x.fillStyle = `rgb(${v},${v},${v})`;
        x.fillRect(c * U, r * U, U, U);
      }
    x.fillStyle = '#17171a';
    for (let c = 0; c <= 18; c++) x.fillRect(c * U - 4, 0, 8, H);
    for (let r = 0; r <= 9; r++) x.fillRect(0, r * U - 4, W, 8);
  });
  lines.material = new THREE.MeshBasicMaterial({
    map: lines.material.map,
    transparent: true,
    depthWrite: false,
    blending: THREE.MultiplyBlending
  });
  lines.position.set(0, 4.5, Z + 0.008);
  lines.renderOrder = 0.1;
  both(lines);
  const plan = [
    [hi, 'portrait', 1, 4, 3, 4],
    [hi, '=About me', 4, 6, 5, 2],
    [hi, null, 4, 4, 3, 2],
    [poster, 'poster', 10, 5, 2, 3],
    [poster, null, 12, 6, 3, 2],
    [chat, '=Let’s chat', 15, 6, 2, 2],
    [late, 'late', 14, 3, 3, 3],
    [late, null, 11, 3, 3, 2],
    [curious, '*', 7, 2, 3, 3],
    [curious, null, 4, 2, 3, 2],
    [curious, '+thing-6', 1, 2, 2, 2],
    [curious, '+thing-8', 12, 5, 2, 1],
    [curious, '+doll', 8, 0, 2, 2],
    [build, 'build', 11, 1, 2, 2],
    [build, null, 13, 1, 3, 2]
  ];
  for (const [it, what, c, r, w, h] of plan) {
    const W = w * U,
      H = h * U,
      black = what?.[0] === '=',
      [k, x] = sheet2d(W, H, black ? '#0b0b0c' : /^[*+]/.test(what || '') ? '#ececee' : '#fcfcfc');
    if (black) {
      x.fillStyle = '#fdfdfd';
      const words = w > 2 ? [what.slice(1)] : what.slice(1).split(' '),
        s = Math.min(...words.map(t => fitText(x, t, W - (w > 2 ? 190 : 80), 500, 250)));
      x.font = `500 ${s}px Satoshi`;
      x.letterSpacing = -s * 0.045 + 'px';
      words.forEach((t, i) => x.fillText(t, 34, 34 + s * 0.76 + i * s * 0.92));
      if (w > 2) {
        x.font = '500 42px Satoshi';
        x.letterSpacing = '-1px';
        x.fillText('Trang Cao', 40, H - 38);
      }
    } else if (what === '*') {
      const at = [
        [44, 50, 200],
        [356, 40, 170],
        [50, 300, 170],
        [310, 290, 230],
        [215, 425, 130]
      ];
      for (let i = 0; i < it.left.length; i++) {
        const im = await picked(`${FILES}img/about/${it.left[i]}.webp`),
          [px, py, pw] = at[i];
        if (im) x.drawImage(im, px, py, pw, (pw * im.height) / im.width);
      }
    } else if (what?.[0] === '+') {
      // one more thing of hers, alone in its tiles
      const im = await picked(`${FILES}img/play/${what.slice(1)}.webp`),
        k = im && Math.min((W * 0.74) / im.width, (H * 0.8) / im.height);
      if (im) x.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k);
    } else if (what) {
      const im = await picked(`${FILES}img/about/${what}.webp`);
      if (im) cover(x, im, 0, 0, W, H, 0.3);
    } else {
      x.fillStyle = '#0b0b0c';
      const size = 74,
        rows = it.right
          .split(' ')
          .reduce((o, t) => ((o.at(-1) + ' ' + t).length > 14 ? o.push(t) : (o[o.length - 1] = (o.at(-1) + ' ' + t).trim()), o), ['']);
      x.font = `500 ${size}px Satoshi`;
      x.letterSpacing = '-3px';
      rows.forEach((t, i) => x.fillText(t, 30, 34 + size * 0.78 + i * size * 1.02));
      if (it === hi) {
        x.font = '500 29px Satoshi';
        x.letterSpacing = '-.4px';
        it.small.forEach((t, i) => x.fillText(t, 34 + (i % 2) * 270, H - 130 + Math.floor(i / 2) * 44));
      }
    }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.045, h - 0.045), null);
    m.geometry.setAttribute('shade', new THREE.Float32BufferAttribute([1, 1, 0.95, 0.95], 1));
    m.material = paper(print(k));
    m.position.set(X + (c + w / 2) * TILE, (r + h / 2) * TILE, Z + 0.02);
    m.userData = { item: it, w: Math.max(w, 3.4), h: Math.max(h, 2.6), out: 0.05 };
    both(m);
    hits.push(m);
    art.push({ m, mat: m.material, on: 0, lift: forward(m, 0.12, 0.05) });
  }
}
/** Where cover `i` of a set hangs on the right wall: three in a row, two rows. */
const RACK = { work: -199.15, school: -189.6 },
  rackAt = (mid, i) => [mid + ((i % 3) - 1) * 2.75, 5.75 - Math.floor(i / 3) * 3.4];
async function magazines() {
  await lightRoom('about');
  await tiles();
  const w = 2.2,
    h = 2.93,
    k = w / 1.56;
  await Promise.all(
    [...jobs.map((it, i) => [it, rackAt(RACK.work, i)]), ...schools.map((it, i) => [it, rackAt(RACK.school, i)])].map(
      async ([it, [z, y]]) => {
        const g = new THREE.Group();
        g.position.set(9 - 0.2 * k, y, z);
        g.rotation.order = 'YXZ';
        g.rotation.y = -Math.PI / 2;
        g.rotation.x = -0.149;
        scene.add(g);
        const face = new THREE.PlaneGeometry(w, h);
        face.setAttribute('shade', new THREE.Float32BufferAttribute([1, 1, 0.93, 0.93], 1));
        const m = new THREE.Mesh(face, paper(print(await drawCover(it))));
        m.position.z = 0.04;
        m.userData = { item: it, w, h };
        g.add(m);
        const lift = (e, tx, ty) => {
          // drawn up out of its tray, and more upright, as if by hand
          g.position.set(9 - 0.2 * k - 0.16 * e, y + 0.2 * e, z);
          g.rotation.set(-0.149 + (0.1 - ty * 0.05) * e, -Math.PI / 2 + tx * 0.09 * e, 0);
        };
        art.push({ m, mat: m.material, on: 0, lift });
        hits.push(m);
        const block = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, h - 0.02, 0.07), [0.8, 0.62, 0.9, 0.55, 0.8, 0.8].map(tone));
        g.add(block);
        const tray = new THREE.Group();
        tray.position.set(9, y - 1.1 * k, z);
        tray.rotation.y = -Math.PI / 2;
        scene.add(tray);
        const W = 1.84 * k,
          D = 0.5 * k,
          F = 0.5 * k,
          B = k; // clear shelf: base, front lip, two slanted sides
        const pane = pts => {
          const q = new THREE.BufferGeometry().setFromPoints(pts);
          q.setIndex([0, 1, 2, 0, 2, 3]);
          const f = new THREE.Mesh(q, clear),
            e = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), rim);
          f.renderOrder = 3;
          e.renderOrder = 4;
          tray.add(f, e);
        };
        pane([V(-W / 2, 0, 0), V(W / 2, 0, 0), V(W / 2, 0, D), V(-W / 2, 0, D)]);
        pane([V(-W / 2, 0, D), V(W / 2, 0, D), V(W / 2, F, D), V(-W / 2, F, D)]);
        for (const e of [-1, 1]) pane([V((e * W) / 2, 0, 0), V((e * W) / 2, 0, D), V((e * W) / 2, F, D), V((e * W) / 2, B, 0)]);
      }
    )
  );
}

/* ---------- Lit signs: raised letters on the wall in white, with a soft white light behind them ---------- */
const sides = new THREE.MeshBasicMaterial({ color: 0x6e6e70 }),
  front = new THREE.MeshBasicMaterial({ color: 0xffffff }),
  OUT = 0.1,
  DEEP = 0.09;
const ink = [new THREE.MeshBasicMaterial({ color: 0x0b0b0c }), new THREE.MeshBasicMaterial({ color: 0x4a4a4e })];
const litWord = (word, em, at, yaw, plain) => {
  const g = new THREE.Group(),
    flat = new Path2D();
  g.position.copy(at);
  g.rotation.y = yaw;
  scene.add(g);
  for (const l of word.letters) {
    if (!l.d.length) continue;
    const p = new THREE.ShapePath();
    for (const [c, ...a] of l.d)
      c === 'M'
        ? p.moveTo(...a)
        : c === 'L'
          ? p.lineTo(...a)
          : c === 'Q'
            ? p.quadraticCurveTo(...a)
            : c === 'C'
              ? p.bezierCurveTo(...a)
              : 0;
    const m = new THREE.Mesh(
      new THREE.ExtrudeGeometry(p.toShapes(), { depth: DEEP / em, curveSegments: 14, bevelEnabled: false }),
      plain ? ink : [front, sides]
    );
    m.scale.setScalar(em);
    m.position.set(l.x * em, 0, OUT);
    g.add(m);
    flat.addPath(new Path2D(l.d.map(([c, ...a]) => c + a.join(' ')).join('')), new DOMMatrix([1, 0, 0, 1, l.x, 0]));
  }
  if (plain) return;
  const w = word.w * em + 1.4,
    h = em + 1.2,
    W = 1024,
    H = Math.round((W * h) / w),
    [c, x] = sheet2d(W, H, '#000'),
    k = W / w;
  x.shadowOffsetX = 4000;
  for (const [r, tone] of [
    [0.5, 'rgba(255,255,255,.2)'],
    [0.2, 'rgba(255,255,255,.13)']
  ]) {
    x.shadowColor = tone;
    x.shadowBlur = r * k;
    x.save();
    x.setTransform(k * em, 0, 0, -k * em, 0.7 * k - 4000, H - 0.7 * k);
    x.fill(flat);
    x.restore();
  }
  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: print(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  halo.position.set(w / 2 - 0.7, h / 2 - 0.7, 0.012);
  g.add(halo);
};
let words = null;
const lettersFor = async () => (words ||= await file(FILES + 'data/signs.json'));
async function signs() {
  const [work, school] = await lettersFor();
  for (const [word, mid] of [
    [work, RACK.work],
    [school, RACK.school]
  ])
    litWord(word, 0.72, V(9, 7.52, mid - 2.75 - 1.1), -Math.PI / 2, true);
}

/* ---------- The entrance: a raised name and two linen banners ---------- */
const soft = (w, h, blur, paint) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.shadowColor = '#000';
  x.shadowBlur = blur;
  x.shadowOffsetX = 4000;
  x.translate(-4000, 0);
  paint(x);
  const t = print(c);
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false });
};
const breeze = { value: 0 };
const cloth = map =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { map: { value: map }, time: breeze, push: { value: 0 }, night }, // hangs still from the rod and moves more towards the free edge
    vertexShader:
      'uniform float time,push; varying vec2 vU; varying float vS; float bend(vec2 u){ float d=1.-u.y; return d*(.05+.09*push)*sin(u.x*5.+d*3.-time*1.1)+d*d*(.05+.16*push)*sin(time*.7+u.x*1.7)+.035*d*sin(u.x*19.+d*1.5); } void main(){ vU=uv; float z=bend(uv), s=(bend(uv+vec2(.01,0.))-z)*33.; vS=1.-s*.13; vec3 p=position; p.z+=z; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    fragmentShader:
      'uniform sampler2D map; uniform float night; varying vec2 vU; varying float vS; void main(){ vec3 c=texture2D(map,vU).rgb*vS*mix(.97,.84,night); gl_FragColor=vec4(c*mix(1.,.88,1.-smoothstep(0.,.02,min(vU.y,1.-vU.y))),1.); }'
  });
const flags = [];
async function drawBanner(it) {
  const W = 900,
    H = 2160,
    [c, x] = sheet2d(W, H, it.bg),
    im = await picked(`${FILES}img/cloth-${it.cloth}.webp`);
  if (im) x.drawImage(im, 0, 0, W, H);
  x.fillStyle = x.strokeStyle = it.ink;
  x.globalAlpha = 0.94;
  x.font = '500 196px Satoshi';
  x.letterSpacing = '-9px';
  it.lines.forEach((l, i) => x.fillText(l, 58, 262 + i * 200));
  x.font = '500 61px Satoshi';
  x.letterSpacing = '-1.4px';
  it.foot.forEach((l, i) => x.fillText(l, 66, H - 96 - (it.foot.length - 1 - i) * 74));
  x.lineWidth = 7;
  x.beginPath();
  x.moveTo(W - 122, H - 92);
  x.lineTo(W - 72, H - 142);
  x.moveTo(W - 114, H - 142);
  x.lineTo(W - 72, H - 142);
  x.lineTo(W - 72, H - 100);
  x.stroke();
  return c;
}
/* The name is a sculpture: cast concrete capitals standing on the floor. She waits behind them. */
const NAME = { depth: 0.23, z: -21.2 },
  name = new THREE.Group(),
  mirrored = new THREE.Group();
const cast = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms: { rock: { value: null } },
  vertexShader:
    'varying vec3 vN,vW,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vL=position+vec3(modelMatrix[3][0]*.37,0.,0.); vN=normalize(normal); gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader:
    HASH +
    `uniform sampler2D rock; varying vec3 vN,vW,vL;
  float stone(vec2 p){ return .65*texture2D(rock,p*.9).r+.35*texture2D(rock,p.yx*2.7+.3).r; }
  float pits(vec2 p){ p+=.22*vec2(noise(p*2.3),noise(p*2.3+7.)); vec2 i=floor(p),f=fract(p); float h=hash(i); vec2 c=.3+.4*vec2(hash(i+3.1),hash(i+8.7)); float r=.03+.2*h*h*h, w=fwidth(p.x)+fwidth(p.y); return step(.8,hash(i+5.3))*(1.-smoothstep(r-.03,r+w+.02,length((f-c)*vec2(1.,1.+h))))*clamp(1.3-w*2.4,0.,1.); }
  void main(){ vec3 N=normalize(vN), a=pow(abs(N),vec3(6.)); a/=a.x+a.y+a.z; vec3 q=vL;
  float s=a.z*stone(q.xy)+a.x*stone(q.zy+.4)+a.y*stone(q.xz+.7), h=max(a.z*pits(q.xy*34.),max(a.x*pits(q.zy*34.+9.),a.y*pits(q.xz*34.+4.))); h=max(h,.7*(a.z*pits(q.xy*83.+2.)+a.x*pits(q.zy*83.)));
  float g=noise(q.xy*70.+q.z*50.)-.5; N=normalize(N+vec3(g,noise(q.yz*70.+q.x*50.)-.5,0.)*.16);
  float l=.415+.53*max(N.y,0.)+.36*max(-N.x,0.)+.3*max(N.x,0.)-.2*max(-N.y,0.); l*=1.+(s/.588-1.)*.55; l*=1.-.3*h; l*=mix(.72,1.,smoothstep(0.,.35,abs(vW.y))); if(vW.y<0.) l=mix(l*.72,.3,smoothstep(0.,.8,-vW.y)); l*=.97+.06*hash(gl_FragCoord.xy);
  gl_FragColor=vec4(vec3(1.-exp(-l*1.75))*vec3(1.,.995,.98),1.); }`
});
async function sculpture() {
  cast.uniforms.rock.value = tex(FILES + 'img/concrete.webp');
  cast.uniforms.rock.value.wrapS = cast.uniforms.rock.value.wrapT = THREE.RepeatWrapping;
  const words = await file(FILES + 'data/name.json'),
    W = 1024,
    shade = (paint, blur, w, h, a) => {
      const m = soft(W, Math.round((W * h) / w), blur, x => {
        x.scale(W / w, W / w);
        paint(x);
      });
      m.opacity = a;
      return m;
    };
  for (const [k, word] of words.entries()) {
    const g = new THREE.Group();
    g.userData.w = word.w;
    const flat = new Path2D(),
      feet = [];
    for (const l of word.letters) {
      const p = new THREE.ShapePath();
      for (const [c, ...a] of l.d)
        c === 'M'
          ? p.moveTo(...a)
          : c === 'L'
            ? p.lineTo(...a)
            : c === 'Q'
              ? p.quadraticCurveTo(...a)
              : c === 'C'
                ? p.bezierCurveTo(...a)
                : 0;
      const shapes = p.toShapes(),
        geo = new THREE.ExtrudeGeometry(shapes, {
          depth: NAME.depth,
          curveSegments: 18,
          bevelEnabled: true,
          bevelThickness: 0.012,
          bevelSize: 0.017,
          bevelOffset: 0,
          bevelSegments: 3
        });
      const m = new THREE.Mesh(geo, cast);
      m.position.set(l.x, 0.017, 0);
      g.add(m);
      geo.computeBoundingBox();
      feet.push([l.x + geo.boundingBox.min.x, geo.boundingBox.max.x - geo.boundingBox.min.x]);
      flat.addPath(new Path2D(l.d.map(([c, ...a]) => c + a.join(' ')).join('')), new DOMMatrix([1, 0, 0, 1, l.x, 0]));
    }
    const w = word.w + 0.3,
      fall = 0.36,
      thrown = new THREE.Mesh(
        new THREE.PlaneGeometry(w, fall + 0.3),
        shade(
          x => {
            x.translate(0.15 + 0.02, fall + 0.15);
            x.scale(1, -fall / 0.72);
            x.fill(flat);
          },
          16,
          w,
          fall + 0.3,
          0.5
        )
      );
    thrown.rotation.x = -Math.PI / 2;
    thrown.position.set(word.w / 2, 0.004, -(fall + 0.3) / 2 + 0.15); // thrown towards the wall by the lamps
    const under = new THREE.Mesh(
      new THREE.PlaneGeometry(w, NAME.depth + 0.3),
      shade(x => feet.forEach(([a, b]) => x.fillRect(a + 0.15, 0.15, b, NAME.depth)), 34, w, NAME.depth + 0.3, 0.62)
    );
    under.rotation.x = -Math.PI / 2;
    under.position.set(word.w / 2, 0.003, NAME.depth / 2);
    thrown.renderOrder = under.renderOrder = 1.4;
    thrown.userData.ground = under.userData.ground = true;
    g.add(thrown, under);
    name.add(g);
  }
  mirrored.copy(name.clone(true));
  mirrored.traverse(o => {
    if (o.userData.ground) o.visible = false;
  });
  scene.add(name, mirrored);
}
/** Size the name to the window, centred. Returns the middle of the space between the words, where she stands behind it. */
function stand(em, gap) {
  const [a, b] = name.children.map(g => g.userData.w * em),
    left = -(a + gap + b) / 2;
  for (const [n, s] of [
    [name, 1],
    [mirrored, -1]
  ])
    n.children.forEach((g, k) => {
      g.scale.set(em, em * s, em);
      g.position.set(k ? left + a + gap : left, 0, NAME.z);
    });
  return left + a + gap / 2;
}

/** The morning sky over the building, pale and bright. The rooms have no roof, so it is over all of them. */
let sky = null;
function makeSky() {
  sky = new THREE.Mesh(
    new THREE.SphereGeometry(190, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader:
        HASH +
        'varying vec3 vP; void main(){ float h=abs(vP.y); vec3 c=mix(vec3(.985,.985,.98),vec3(.80,.885,.975),smoothstep(.05,.75,h)); c=mix(c,vec3(1.,.985,.95),.5*smoothstep(.35,-1.,vP.x)*(1.-h)); gl_FragColor=vec4(c+(hash(gl_FragCoord.xy)-.5)/200.,1.); }'
    })
  );
  sky.position.set(0, 0, -20);
  sky.renderOrder = -5;
  scene.add(sky);
}
async function entrance() {
  await sculpture();
  const shade = soft(300, 640, 9, x => x.fillRect(40, 40, 220, 560));
  shade.opacity = 0.4;
  const w1 = 3,
    h1 = 7.2,
    OFF = 1.05; // clear of the panels
  for (const [i, it] of banners.entries()) {
    const g = new THREE.Group(),
      s = new THREE.Mesh(new THREE.PlaneGeometry((w1 * 300) / 220, (h1 * 640) / 560), shade);
    s.position.set(0.42, -h1 / 2 - 0.5, 0.86);
    s.renderOrder = 1.2;
    g.add(s);
    const c = new THREE.Mesh(new THREE.PlaneGeometry(w1, h1, 36, 48), cloth(print(await drawBanner(it))));
    c.position.set(0, -h1 / 2, OFF);
    c.userData = { item: it, w: w1, h: h1 };
    g.add(c);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, w1 + 0.24, 10), steel);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0, 0, OFF);
    g.add(rod);
    for (const e of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, OFF, 8), steel);
      arm.rotation.x = Math.PI / 2;
      arm.position.set(e * (w1 / 2 + 0.05), 0, OFF / 2);
      g.add(arm);
    }
    const down = g.clone();
    down.userData.twin = true;
    scene.add(g, down);
    hits.push(c);
    flags.push({ g, down, c, side: i ? 1 : -1, on: 0 });
  }
}
function hang(small, tight) {
  for (const f of flags) {
    const k = small ? 0.8 : 0.86,
      y = small ? 7.3 : 8.75,
      x = f.side * (small ? 3.62 : tight ? 6.2 : 6.45);
    f.g.position.set(x, y, -26);
    f.down.position.set(x, -y, -26);
    f.g.scale.set(k, k, k);
    f.down.scale.set(k, -k, k);
    f.down.visible = !small;
  }
}

/* ---------- Smaller projects: folded boards, picture on the left, label on the right ---------- */
async function drawBoard(it, n) {
  const W = 1580,
    H = 1000,
    P = W / 2,
    [c, x] = sheet2d(W, H, '#fbfbfb'),
    im = await picked(`${FILES}img/b-${it.img}.webp`);
  if (im) cover(x, im, 44, 60, 706, 880);
  x.strokeStyle = 'rgba(0,0,0,.3)';
  x.lineWidth = 2;
  x.strokeRect(43, 59, 708, 882);
  // Read from across the room, so nothing here is small or grey: the lightest ink is 10:1 on the page.
  const LEFT = P + 64,
    ROOM = P - 64 - 48,
    write = (words, font, space, ink, y, step) => {
      x.font = font;
      x.letterSpacing = space;
      x.fillStyle = ink;
      const lines = [''];
      for (const w of words.split(' ')) {
        const longer = `${lines.at(-1)} ${w}`.trim();
        if (lines.at(-1) && x.measureText(longer).width > ROOM) lines.push(w);
        else lines[lines.length - 1] = longer;
      }
      lines.forEach((l, i) => x.fillText(l, LEFT, y + i * step));
      return y + (lines.length - 1) * step;
    };
  x.textAlign = 'left';
  write(`No. ${n}`, '500 52px Satoshi', '0px', '#2a2a2d', 160, 0);
  const end = write(it.title, '500 104px Satoshi', '-4px', '#0b0b0c', 318, 108);
  write(it.from, '500 66px Satoshi', '-1px', '#2a2a2d', end + 98, 74);
  write(it.soon ? 'Coming soon' : 'Case study →', '500 58px Satoshi', '0px', '#0b0b0c', 876, 0);
  return c;
}
async function boards() {
  const w = 1.36,
    d = 0.43,
    h = 1.8,
    z = -115.97,
    bar = v => new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v) }),
    tops = [bar(0.8), bar(0.98)],
    unders = bar(0.55);
  await Promise.all(
    [...data.small]
      .sort((a, b) => Math.sign(a[0]) - Math.sign(b[0]))
      .map(async ([x, y], i) => {
        // 1 to 4 left of the door, 5 to 8 right of it
        const L = x < 0 ? [1, 0.96] : [0.96, 1],
          g = new THREE.BufferGeometry(),
          H = h / 2;
        g.setAttribute(
          'position',
          new THREE.Float32BufferAttribute([-w, -H, d, 0, -H, 0, 0, H, 0, -w, H, d, 0, -H, 0, w, -H, d, w, H, d, 0, H, 0], 3)
        );
        g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0.5, 0, 0.5, 1, 0, 1, 0.5, 0, 1, 0, 1, 1, 0.5, 1], 2));
        g.setAttribute('shade', new THREE.Float32BufferAttribute([...Array(4).fill(L[0]), ...Array(4).fill(L[1])], 1));
        g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
        const m = new THREE.Mesh(g, paper(print(await drawBoard(more[i], i + 1))));
        m.userData = { item: more[i], w: w * 2, h, out: d };
        const book = new THREE.Group(),
          halves = [],
          len = Math.hypot(w, d),
          rest = Math.atan2(d, w),
          cast = blur(w * 2 + 1.2, h + 1.2, 44, 0.42, q => q.fillRect(0.6, 0.6, w * 2, h));
        book.position.set(x, y, z);
        book.add(m);
        cast.position.set(x, y - 0.16, z - 0.018);
        cast.renderOrder = 1.3;
        cast.material.opacity = 0;
        scene.add(cast, book);
        // It leaves the wall, opens further, and turns its pages to the cursor.
        const lift = (e, tx, ty) => {
          const a = mix(rest, 0.1, e);
          m.scale.set((len * Math.cos(a)) / w, 1, (len * Math.sin(a)) / d);
          halves.forEach(([f, s]) => (f.rotation.y = -s * a));
          book.position.z = z + 0.5 * e;
          book.rotation.set(-ty * 0.07 * e, tx * 0.12 * e, 0);
          cast.material.opacity = 0.42 * e;
          cast.visible = e > 0.004;
        };
        lift(0, 0, 0);
        art.push({ m, mat: m.material, on: 0, lift });
        hits.push(m);
        for (const s of [-1, 1]) {
          const f = new THREE.Group(),
            t = 0.05,
            D = 0.07,
            face = tops[L[s < 0 ? 0 : 1] > 0.9 ? 1 : 0];
          f.rotation.y = -s * rest;
          halves.push([f, s]);
          book.add(f);
          const add = (bw, bh, px, py, mat) => {
            const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, D), mat);
            b.position.set(px, py, 0);
            f.add(b);
          };
          add(len, t, (s * len) / 2, H, [face, face, tops[1], unders, face, face]);
          add(len, t, (s * len) / 2, -H, [face, face, tops[1], unders, face, face]);
          add(t, h + t, s * len, 0, [unders, unders, face, face, face, face]);
        }
      })
  );
}
/* ---------- The last room: a gift shop with an information desk in it ---------- */
const LAST = V(5.9, 0, -149); // the middle of the back wall of the last room
const sheet = (w, h, W, H, paint) => {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  paint(c.getContext('2d'), W, H);
  const g = new THREE.PlaneGeometry(w, h);
  g.setAttribute('shade', new THREE.Float32BufferAttribute([1, 1, 1, 1], 1));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: print(c), transparent: true, side: THREE.DoubleSide }));
};
const blur = (w, h, soften, a, paint) => {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    soft(512, Math.round((512 * h) / w), soften, x => {
      x.scale(512 / w, 512 / w);
      paint(x);
    })
  );
  m.material.opacity = a;
  return m;
};
const onFloor = (m, x, z) => {
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.006, z);
  m.renderOrder = 1.4;
  m.userData.ground = true;
  return m;
};
const tone = v => new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v) });
const settle = g => {
  scene.add(g);
  const down = g.clone();
  down.scale.y = -1;
  down.traverse(o => {
    if (o.userData.ground) o.visible = false;
  });
  scene.add(down);
  return [g, down];
}; // and its reflection
const type = (x, size, weight = 500) => {
  x.font = `${weight} ${size}px Satoshi`;
  x.letterSpacing = -size * 0.045 + 'px';
};
const linkCard = (it, w, h, style, photo) => {
  const W = Math.round((900 * w) / Math.max(w, h)),
    H = Math.round((900 * h) / Math.max(w, h)),
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d'),
    dark = style === 'dark',
    wide = W > H;
  x.fillStyle = dark ? '#101012' : '#fdfdfd';
  x.fillRect(0, 0, W, H);
  if (photo) cover(x, photo, 0, 0, wide ? W * 0.42 : W, wide ? H : H * 0.5, 0.8);
  const X = photo && wide ? W * 0.42 + 44 : 48;
  x.fillStyle = dark ? '#fafafa' : '#0b0b0c';
  let s = wide ? 118 : 150;
  type(x, s);
  while (x.measureText(it.title).width > W - X - 40) type(x, (s -= 4));
  x.fillText(it.title, X, wide ? 150 : photo ? H * 0.5 + 170 : 190);
  type(x, wide ? 60 : 52);
  let k = wide ? 60 : 52;
  while (x.measureText(it.small).width > W - X - 40) type(x, (k -= 2));
  x.fillText(it.small, X, H - 52);
  x.strokeStyle = x.fillStyle;
  x.lineWidth = 7;
  const a = W - 104,
    b = wide ? H - 118 : H - 150;
  x.beginPath();
  x.moveTo(a, b);
  x.lineTo(a + 50, b - 50);
  x.moveTo(a + 8, b - 50);
  x.lineTo(a + 50, b - 50);
  x.lineTo(a + 50, b - 8);
  x.stroke();
  const g = new THREE.PlaneGeometry(w, h);
  g.setAttribute('shade', new THREE.Float32BufferAttribute([1, 1, 0.95, 0.95], 1));
  const m = new THREE.Mesh(g, paper(print(c)));
  m.userData = { item: it, w, h };
  return m;
};
/* ---------- The last room: a bright white shop. Souvenirs on a glowing shelf, and her links on a long bench ---------- */
async function shop() {
  await lightRoom('last');
  const G = LAST.x,
    back = LAST.z,
    bench = 1.2;
  const g = new THREE.Group();
  g.position.set(G, 0, back);
  const [, , , , , title] = await lettersFor();
  // the shelf: two rows of lit boxes with white dividers, and small things in some of them
  const cols = 16,
    w = 14.4,
    x0 = -w / 2,
    y0 = 3.6,
    h = 0.8,
    cell = w / cols,
    glow = sheet(w, h * 2, 2048, 228, (x, W, H) => {
      x.fillStyle = '#fff';
      x.fillRect(0, 0, W, H);
      for (let r = 0; r < 2; r++)
        for (let c = 0; c < cols; c++) {
          const l = x.createLinearGradient(0, (r * H) / 2, 0, ((r + 1) * H) / 2);
          l.addColorStop(0, 'rgba(150,152,158,.3)');
          l.addColorStop(0.35, 'rgba(255,255,255,0)');
          x.fillStyle = l;
          x.fillRect((c * W) / cols, (r * H) / 2, W / cols, H / 2);
        }
    });
  glow.position.set(0, y0 + h, 0.04);
  g.add(glow);
  const fin = (fw, fh, fd, x, y) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, fd), [tone(0.86), tone(0.86), tone(0.93), tone(0.8), tone(0.965), tone(0.9)]);
    m.position.set(x, y, 0.04 + fd / 2);
    g.add(m);
  };
  for (let c = 0; c <= cols; c++) fin(0.05, h * 2 + 0.05, 0.34, x0 + c * cell, y0 + h);
  for (let r = 0; r <= 2; r++) fin(w + 0.05, 0.05, 0.34, 0, y0 + r * h);
  const goods = [
    ['thing-0', 1, 1, 0.5],
    ['gift', 3, 0, 0.6],
    ['thing-1', 4, 1, 0.5],
    ['thing-4', 6, 1, 0.58],
    ['thing-7', 7, 0, 0.32],
    ['thing-6', 9, 0, 0.58],
    ['tc', 10, 1, 0.36],
    ['doll', 12, 0, 0.66],
    ['thing-3', 13, 1, 0.54],
    ['thing-2', 14, 0, 0.5]
  ];
  for (const [name, c, r, size] of goods) {
    const im = await picked(`${FILES}img/play/${name}.webp`),
      gw = Math.min((size * 1.3 * im.width) / im.height, (0.72 * im.width) / im.height, cell * 0.94),
      gh = (gw * im.height) / im.width,
      m = new THREE.Mesh(
        new THREE.PlaneGeometry(gw, gh),
        new THREE.MeshBasicMaterial({ map: tex(`${FILES}img/play/${name}.webp`), transparent: true })
      ),
      sh = blur(gw + 0.2, 0.2, 26, 0.4, x => {
        x.beginPath();
        x.ellipse(gw / 2 + 0.1, 0.1, gw * 0.42, 0.035, 0, 0, 7);
        x.fill();
      }),
      at = [x0 + (c + 0.5) * cell, y0 + r * h + 0.03];
    m.position.set(at[0], at[1] + gh / 2, 0.24);
    sh.position.set(at[0], at[1] + 0.02, 0.22);
    m.renderOrder = 2;
    sh.renderOrder = 1.9;
    g.add(sh, m);
  }
  // under it, on the bench: four large cards, each one a link
  const all = [links[0], links[1], mail, links[2]],
    shots = await Promise.all(['spec-ai', 'chuchube', 'noro', 'serava'].map(n => picked(`${FILES}img/b-${n}.webp`)));
  all.forEach((it, i) => {
    const x = -5.5 + i * 3.3,
      cw = 2.95,
      ch = 1.28;
    const card = linkCard(it, cw, ch, it === mail ? 'dark' : 'light', it === mail ? null : shots[i]),
      z = 1.75 - 0.66,
      y = bench + 0.2 + ch / 2 - 0.01,
      sh = blur(cw + 0.5, 0.6, 22, 0.36, x => x.fillRect(0.25, 0.18, cw, 0.2));
    card.position.set(x, y, z);
    card.rotation.x = -0.12;
    const rest = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, 0.03), tone(it === mail ? 0.1 : 0.8));
    rest.position.set(x, y, z - 0.018);
    rest.rotation.x = -0.12;
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(x + 0.05, bench + 0.203, z - 0.06);
    sh.renderOrder = 1.8;
    g.add(sh, rest, card);
    hits.push(card);
    art.push({ m: card, mat: card.material, on: 0, lift: forward(card, 0.07, 0.03) });
  });
  const vase = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 2.29),
    new THREE.MeshBasicMaterial({ map: tex(FILES + 'img/vase.webp'), transparent: true, side: THREE.DoubleSide })
  );
  vase.position.set(6.72, bench + 1.145, 0.8);
  vase.renderOrder = 2.2;
  g.add(vase);
  // cut into the front of the bench: the light comes from above, so the upper edge of each letter throws a shadow inside it and the lower edge catches the light
  const carve = (text, w, h, size, weight, align, x, y) => {
    const k = 300,
      W = w * k,
      H = h * k,
      layer = () => {
        const c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        const q = c.getContext('2d');
        type(q, size * k, weight);
        q.textAlign = align;
        return [c, q];
      },
      at = [align === 'left' ? 0.02 * k : align === 'right' ? W - 0.02 * k : W / 2, H / 2 + size * k * 0.35],
      u = (size * k) / 100;
    const [c, q] = layer(),
      [hole, a] = layer(),
      [inside, b] = layer();
    a.fillStyle = '#000';
    a.fillRect(0, 0, W, H);
    a.globalCompositeOperation = 'destination-out';
    a.fillText(text, ...at);
    q.fillStyle = 'rgba(255,255,255,.95)';
    q.fillText(text, at[0] + 0.6 * u, at[1] + 2 * u);
    q.globalCompositeOperation = 'destination-out';
    q.fillStyle = '#000';
    q.fillText(text, ...at);
    q.globalCompositeOperation = 'source-over'; // the lit lower lip
    b.fillStyle = 'rgba(52,52,58,.34)';
    b.fillText(text, ...at);
    for (const [dy, soften, dark] of [
      [7, 9, 0.6],
      [2.4, 2.5, 0.6]
    ]) {
      b.save();
      b.shadowColor = `rgba(20,20,26,${dark})`;
      b.shadowBlur = soften * u;
      b.shadowOffsetX = 1.5 * u + 5000;
      b.shadowOffsetY = dy * u;
      b.drawImage(hole, -5000, 0);
      b.restore();
    }
    b.globalCompositeOperation = 'destination-in';
    b.fillStyle = '#000';
    b.fillText(text, ...at);
    q.drawImage(inside, 0, 0);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: print(c), transparent: true, depthWrite: false })
    );
    m.position.set(x, y, 1.753);
    m.renderOrder = 1.8;
    g.add(m);
    return m;
  };
  const hello = carve('SAY HELLO', 6.2, 1, 0.92, 700, 'center', 0, 0.685);
  hello.userData = { item: mail, w: 6.2, h: 1 };
  hits.push(hello);
  carve(LEGAL, 4.2, 0.4, 0.23, 500, 'left', -7.3 + 2.1, 0.5);
  carve('Built with precision', 3.4, 0.4, 0.23, 500, 'right', 7.3 - 1.7, 0.5);
  // a frame of light set into the floor
  const fw = 7.6,
    fd = 3.1,
    frame = sheet(fw + 2, fd + 2, 1536, Math.round((1536 * (fd + 2)) / (fw + 2)), (x, W, H) => {
      const u = W / (fw + 2);
      x.strokeStyle = '#fff';
      x.shadowColor = '#fff';
      for (const [b, l] of [
        [0.7, 0.1],
        [0.35, 0.1],
        [0.12, 0.1],
        [0, 0.11]
      ]) {
        x.shadowBlur = b * u;
        x.lineWidth = l * u;
        x.strokeRect(u, u, fw * u, fd * u);
      }
    });
  frame.material = new THREE.MeshBasicMaterial({ map: frame.material.map, transparent: true, depthWrite: false });
  g.add(onFloor(frame, 0, 6.1));
  settle(g);
  litWord(title, 0.62, V(G - 7.2, 5.55, back), 0, true);
}

/* ---------- The playground: a big table seen from the ceiling, with folders and small things to drag around ---------- */
const PX = 0.0061,
  TOP = V(0, 0.86, -243.3),
  items = [];
let flatBed,
  top,
  tall = null,
  order = 0,
  held = null;
const sticker = map =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { map: { value: map }, lit: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'uniform sampler2D map; uniform float lit; varying vec2 vU; void main(){ vec4 c=texture2D(map,vU); if(c.a<.01) discard; gl_FragColor=vec4(mix(vec3(.95,.935,.91),c.rgb,lit),c.a); }'
  });
const card = (w, h, W, H, paint) => {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  paint(c.getContext('2d'), W, H);
  return new THREE.Mesh(new THREE.PlaneGeometry(w * PX, h * PX), sticker(print(c)));
};
const rounded = (im, w, h, r) =>
  card(w, h, w * 2.4, h * 2.4, (x, W, H) => {
    x.beginPath();
    x.roundRect(0, 0, W, H, r * 2.4);
    x.clip();
    x.fillStyle = '#ddd';
    x.fillRect(0, 0, W, H);
    if (im) cover(x, im, 0, 0, W, H);
  });
function thing(it, w, h, shadow) {
  // a group lying flat: its own soft shadow, then its parts
  const g = new THREE.Group(),
    flat = new THREE.Group();
  flat.rotation.x = -Math.PI / 2;
  g.add(flat);
  shadow.renderOrder = 4;
  flat.add(shadow);
  g.position.copy(TOP);
  flatBed.add(g);
  const o = { it, g, flat, w, h, shadow, parts: [], x: 0, z: 0, turn: 0, up: 0, fan: 0, spread: 0, lit: 1, open: false, order: order++ };
  items.push(o);
  return o;
}
const part = (o, m, at = [0, 0, 0], fan = at, wide = fan, size = 1) => {
  m.userData = { item: o.it, thing: o };
  o.flat.add(m);
  hits.push(m);
  o.parts.push({ m, at, fan, wide, size });
};
/** A project shown as a thing of its own, with a small paper label under it. Its pictures wait underneath until it is clicked. */
async function object(it) {
  const [name, w] = it.look,
    [im, ...p] = await Promise.all([
      picked(`${FILES}img/play/${name}.webp`),
      ...[1, 2, 3].map(k => picked(`${FILES}img/play/${it.img}-${k}.webp`))
    ]),
    h = (w * im.height) / im.width,
    k = 3,
    gap = 10,
    tag = 54,
    full = h + gap + tag,
    m = document.createElement('canvas').getContext('2d');
  type(m, 21 * k);
  const a = m.measureText(it.title).width / k;
  type(m, 16 * k);
  const wide = Math.max(a, m.measureText(it.kind).width / k) + 24,
    W0 = Math.max(w, wide),
    o = thing(
      it,
      W0,
      full,
      blur(W0 + 50, full + 50, 15, 0.42, x => {
        x.drawImage(im, 31 + (W0 - w) / 2, 37, w, h);
        x.fillRect(30 + (W0 - wide) / 2, 36 + h + gap, wide - 4, tag - 4);
      })
    );
  o.own = true;
  o.shadow.scale.setScalar(PX);
  const under = [0, 0, 0];
  part(o, rounded(p[0], 104, 180, 15), under, under, [-196, 0, -3], 1.72);
  part(o, rounded(p[1], 104, 180, 15), under, under, [196, 0, 3], 1.72);
  part(o, rounded(p[2], 104, 180, 15), under, under, [0, 0, 0], 1.72);
  part(
    o,
    card(W0, full, W0 * k, full * k, x => {
      x.drawImage(im, ((W0 - w) / 2) * k, 0, w * k, h * k);
      const l = ((W0 - wide) / 2) * k,
        t = (h + gap) * k;
      x.fillStyle = '#fefefe';
      x.fillRect(l, t, wide * k, tag * k);
      x.textAlign = 'left';
      x.fillStyle = '#0b0b0c';
      type(x, 21 * k);
      x.fillText(it.title, l + 12 * k, t + 24 * k);
      x.fillStyle = '#66666a';
      type(x, 16 * k);
      x.fillText(it.kind, l + 12 * k, t + 43.5 * k);
    })
  );
}
async function playground() {
  top = new THREE.Group();
  top.position.copy(TOP);
  const slab = new THREE.Mesh(new THREE.BufferGeometry(), [
    new THREE.MeshBasicMaterial({
      map: print(
        (() => {
          const [c, x] = sheet2d(1024, 640, '#ffffff'),
            l = x.createRadialGradient(512, 300, 80, 512, 320, 640);
          l.addColorStop(0, 'rgba(255,255,255,.75)');
          l.addColorStop(1, 'rgba(120,120,124,.05)');
          x.fillStyle = l;
          x.fillRect(0, 0, 1024, 640);
          return c;
        })()
      )
    }),
    tone(0.86)
  ]);
  slab.name = 'slab';
  top.add(slab);
  const brushed = print(
    (() => {
      const [c, x] = sheet2d(512, 8, '#8b8986'),
        l = x.createLinearGradient(0, 0, 512, 0);
      [0.42, 0.7, 0.5, 0.86, 0.6, 0.5, 0.72, 0.4, 0.66, 0.9, 0.55, 0.46, 0.42].forEach((v, i, all) => {
        const g = Math.round(v * 235);
        l.addColorStop(i / (all.length - 1), `rgb(${g},${g - 2},${g - 5})`);
      });
      x.fillStyle = l;
      x.fillRect(0, 0, 512, 8);
      return c;
    })()
  );
  const legs = new THREE.Group();
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, TOP.y - THICK, 48, 1, true),
      new THREE.MeshBasicMaterial({ map: brushed })
    );
    leg.userData.side = s;
    leg.position.y = (TOP.y - THICK) / 2;
    legs.add(leg);
  }
  legs.position.set(TOP.x, 0, TOP.z);
  scene.add(legs);
  top.userData.legs = legs;
  flatBed = new THREE.Group();
  scene.add(flatBed);
  flatBed.add(top);
  const ground = onFloor(
    blur(1.16, 1.24, 34, 0.62, x => x.fillRect(0.1, 0.12, 0.96, 1)),
    0,
    0
  );
  ground.name = 'ground';
  ground.position.set(TOP.x, 0.006, TOP.z);
  scene.add(ground);
  top.userData.ground = ground;
  // Around the table the floor is the same plaster as the walls.
  const [pc, px] = sheet2d(1024, 1024, '#e9e7e1');
  px.globalCompositeOperation = 'soft-light';
  px.drawImage(await picked(FILES + 'img/plaster.webp'), 0, 0);
  const around = print(pc);
  around.wrapS = around.wrapT = THREE.RepeatWrapping;
  around.repeat.set(18 / 3.1, 14 / 3.1);
  const bed = onFloor(new THREE.Mesh(new THREE.PlaneGeometry(18, 14), new THREE.MeshBasicMaterial({ map: around })), 0, 0);
  bed.position.set(TOP.x, 0.004, TOP.z);
  bed.renderOrder = 1.1;
  scene.add(bed);
  top.userData.bed = bed;
  const front = await picked(FILES + 'img/play/front.webp');
  for (const it of folders) {
    if (it.look) {
      await object(it);
      continue;
    }
    const [c, ...p] = await Promise.all([0, 1, 2, 3].map(k => picked(`${FILES}img/play/${it.img}-${k}.webp`))),
      o = thing(
        it,
        212,
        201,
        blur(2, 1.9, 26, 0.34, x => {
          x.beginPath();
          x.roundRect(0.25, 0.32, 1.45, 1.38, 0.16);
          x.fill();
        })
      );
    o.shadow.scale.setScalar((212 * PX) / 1.45); // three pictures inside, the cover, then the front with its label
    part(o, rounded(p[0], 104, 180, 15), [-40, 4, 6], [-62, 78, 11], [-196, 0, 3], 1.72);
    part(o, rounded(p[1], 104, 180, 15), [44, 4, -4], [66, 84, -8], [196, 0, -3], 1.72);
    part(o, rounded(p[2], 104, 180, 15), [-4, 6, 3], [-4, 98, 2], [0, 0, 0], 1.72);
    part(o, rounded(c, 212, 201, 28));
    part(
      o,
      card(212, 144, 636, 432, (x, W, H) => {
        x.save();
        x.shadowColor = 'rgba(0,0,0,.18)';
        x.shadowBlur = 14;
        x.drawImage(front, 0, 0, W, H);
        x.restore();
        x.fillStyle = '#0b0b0c';
        type(x, 39);
        x.letterSpacing = '-.6px';
        x.fillText(it.kind, 62, 84);
        x.fillStyle = '#77777b';
        x.fillText(it.date, 62, 130);
        x.fillStyle = '#0b0b0c';
        let s = 54;
        type(x, s);
        while (x.measureText(it.title).width > W - 112) type(x, --s);
        x.fillText(it.title, 60, H - 58);
      }),
      [0, -28.5, 0]
    );
  }
  for (const it of things) {
    if (it.img === 'sheet') {
      const w = it.w,
        h = w * 0.4,
        o = thing(
          it,
          w,
          h,
          blur(w + 60, h + 60, 16, 0.3, x => x.fillRect(36, 40, w - 8, h - 8))
        );
      o.shadow.scale.setScalar(PX);
      o.order = -20;
      part(
        o,
        card(w, h, 1500, 600, (x, W, H) => {
          x.fillStyle = '#fefefe';
          x.fillRect(0, 0, W, H);
          x.fillStyle = '#0b0b0c';
          x.textAlign = 'center';
          type(x, 126);
          x.fillText('My Playground', W / 2, 232);
          x.fillStyle = '#5c5c60';
          type(x, 58, 400);
          x.letterSpacing = '-1px';
          x.fillText('Snapshots, explorations, and side-projects', W / 2, 340);
          x.fillStyle = '#0b0b0c';
          type(x, 50);
          x.letterSpacing = '-.5px';
          x.fillText('Drag to move', W / 2, 480);
        })
      );
      continue;
    }
    const im = await picked(`${FILES}img/play/${it.img}.webp`),
      w = it.w,
      h = (w * im.height) / im.width,
      o = thing(
        it,
        w,
        h,
        blur(w + 50, h + 50, 15, it.img === 'pins' ? 0 : 0.42, x => x.drawImage(im, 31, 37, w, h))
      );
    o.shadow.scale.setScalar(PX);
    part(
      o,
      card(w, h, im.width, im.height, x => x.drawImage(im, 0, 0))
    );
  }
}
let fit = 0;
const THICK = 0.16;
/** A thick top with soft corners. */
function tabletop(w, d) {
  const r = 0.34,
    b = 0.03,
    x = w / 2 - b,
    y = d / 2 - b,
    s = new THREE.Shape();
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: THICK - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 12 }),
    p = g.attributes.position,
    u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / d + 0.5);
  g.translate(0, 0, -(THICK - b));
  g.rotateX(-Math.PI / 2);
  return g;
}
function setTable(narrow, high, size) {
  // lengthwise on a phone; always small enough to be seen whole
  const k = size
    ? size
    : narrow
      ? Math.min(1, (high * W) / H / 5.05, high / 11.3)
      : Math.min(1, (high * W) / H / 9.1, (high * 0.78) / 4.95);
  if (narrow === tall && Math.abs(k - fit) < 0.01) return;
  tall = narrow;
  fit = k;
  const [w, d] = narrow ? [4.75 * k, 8.9 * k] : [8.5 * k, 4.95 * k];
  top.userData.size = [w, d];
  top.children[0].geometry.dispose();
  top.children[0].geometry = tabletop(w, d);
  top.userData.legs.children.forEach(l => {
    const s = l.userData.side;
    l.position.x = narrow ? 0 : s * w * 0.3;
    l.position.z = narrow ? s * d * 0.3 : 0;
  });
  top.userData.ground.scale.set(w, d, 1);
  for (const o of items) {
    const p = narrow ? o.it.tall : o.it.at;
    o.g.visible = !!p;
    o.open = false;
    if (p) {
      o.x = p[0] * PX * k;
      o.z = p[1] * PX * k;
      o.home = (-p[2] * Math.PI) / 180;
      o.scale = narrow ? (o.it.loose ? 1.05 : 1.02) * k : (o.it.loose || o.own ? 1 : 0.92) * k;
      o.g.position.set(TOP.x + o.x, TOP.y, TOP.z + o.z);
    }
  }
  stack();
}
const stack = () => {
  [...items]
    .sort((a, b) => a.order - b.order)
    .forEach((o, i) => {
      o.level = i;
      o.shadow.renderOrder = 4 + i * 0.1;
      o.parts.forEach((p, k) => (p.m.renderOrder = 4 + i * 0.1 + 0.01 * (k + 1)));
    });
};
const onTop = o => {
  o.order = ++order;
  stack();
};
const plane = new THREE.Plane(V(0, 1, 0), -TOP.y),
  spotOn = (x, y) => {
    ray.setFromCamera({ x: (x / W) * 2 - 1, y: 1 - (y / H) * 2 }, camera);
    return ray.ray.intersectPlane(plane, V());
  };
/** Pick up whatever lies under the pointer. True if there is something to move. */
export function lift(x, y) {
  const m = document.body.classList.contains('play') && under(x, y)?.object,
    o = m && m.userData.thing;
  if (!o) return false;
  const p = spotOn(x, y);
  held = { o, dx: o.g.position.x - p.x, dz: o.g.position.z - p.z, moving: false };
  return true;
}
export function drag(x, y) {
  if (!held) return;
  const o = held.o,
    p = spotOn(x, y),
    [w, d] = top.userData.size;
  if (!p) return;
  if (!held.moving) {
    held.moving = true;
    o.open = false;
    onTop(o);
  }
  o.x = clamp(p.x + held.dx, -w / 2, w / 2);
  o.z = clamp(p.z + held.dz - TOP.z, -d / 2, d / 2);
}
export const drop = () => {
  held = null;
};
/** Pull the pictures out of a folder, or put them back. */
export function toggle(it) {
  const o = items.find(o => o.it === it);
  if (!o || it.loose) return;
  const now = !o.open;
  items.forEach(k => (k.open = false));
  o.open = now;
  if (now) onTop(o);
}
export const shut = () => {
  const was = items.some(o => o.open);
  items.forEach(o => (o.open = false));
  return was;
};
function playing(here, hit) {
  if (!here) {
    if (held) held = null;
    items.forEach(o => (o.open = false));
  }
  const now = hit?.object.userData.thing,
    q = still ? 1 : 0.15,
    [w, d] = top.userData.size;
  for (const o of items) {
    const moving = held?.o === o && held.moving;
    o.up = mix(o.up, moving ? 1 : 0, q);
    o.fan = mix(o.fan, now === o && !moving ? 1 : 0, q);
    o.spread = mix(o.spread, o.open ? 1 : 0, still ? 1 : 0.11);
    o.lit = mix(o.lit, moving || o.open || now === o || !items.some(k => k.open) ? 1 : 0.42, q); // the others pale into the table while one is open
    o.turn = mix(o.home || 0, 0, ease(o.spread)) - (o.own ? 0.05 * o.fan * (1 - o.spread) : 0);
    const g = o.g;
    g.position.x = mix(g.position.x, TOP.x + o.x, moving ? 0.45 : q);
    g.position.z = mix(g.position.z, TOP.z + o.z, moving ? 0.45 : q);
    g.position.y = TOP.y + 0.004 + o.level * 0.0015 + o.up * 0.16;
    g.rotation.y = o.turn;
    g.scale.setScalar((o.scale || 1) * (1 + o.up * 0.05 + (o.own ? 0.06 * o.fan : 0)));
    o.shadow.position.set(0.02 + o.up * 0.1, -0.03 - o.up * 0.14, -o.up * 0.15);
    if (o.it.loose) {
      o.parts[0].m.material.uniforms.lit.value = o.lit;
      continue;
    }
    const k = PX * (o.scale || 1),
      roomX = tall ? 1.05 : 0.74,
      cx = clamp(o.x, -w / 2 + 306 * k * roomX + 0.1, w / 2 - 306 * k * roomX - 0.1) - o.x,
      away = o.z < 0 ? -1 : 1; // spread towards the middle of the table
    o.parts.forEach((p, i) => {
      const s = i < 3 ? ease(o.spread) : 0,
        wide = tall ? 0.78 : 1;
      p.m.position.set(
        mix(mix(p.at[0], p.fan[0], o.fan), p.wide[0] * wide + cx / k, s) * PX,
        mix(mix(p.at[1], p.fan[1], o.fan), away * ((o.own ? o.h / 2 : 100) + 90 * p.size * wide + 22), s) * PX,
        i * 0.0002
      );
      p.m.rotation.z = (mix(mix(p.at[2], p.fan[2], o.fan), p.wide[2], s) * Math.PI) / 180;
      p.m.scale.setScalar(mix(o.own && i < 3 ? 0.3 : 1, p.size * wide, s));
      if (o.own && i < 3) p.m.visible = s > 0.02; // a thing has holes and round edges: nothing may show behind it
      p.m.material.uniforms.lit.value = o.lit;
    });
  }
}

/* ---------- Each main work is shown as a Mac desktop: a pale wallpaper, the menu bar, and the work in its window ---------- */
async function desktop(it) {
  const u = 250,
    W = 8.4 * u,
    H = 5.7 * u,
    [c, x] = sheet2d(W, H, it.paint),
    [shot, logo] = await Promise.all([picked(`${FILES}img/${it.img}.webp`), picked(FILES + 'img/logo.png')]);
  const hue = (l, a = 1) => {
    const n = [1, 3, 5].map(i => parseInt(it.paint.slice(i, i + 2), 16)).map(v => Math.round(l > 0 ? v + (255 - v) * l : v * (1 + l)));
    return `rgba(${n},${a})`;
  };
  let g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, hue(0.5));
  g.addColorStop(1, hue(-0.03));
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  // the wallpaper: a few wide, soft folds of the same colour
  [
    [0.3, 0.02, 0.62, 0.5],
    [0.52, 0.24, 0.8, 0.62],
    [0.74, 0.46, 0.98, 0.84],
    [0.95, 0.7, 1.1, 1]
  ].forEach(([l, m, n, r], k) => {
    x.beginPath();
    x.moveTo(0, H * l);
    x.bezierCurveTo(W * 0.3, H * (m - 0.12), W * 0.5, H * (n + 0.16), W, H * (r - 0.42));
    x.lineTo(W, H);
    x.lineTo(0, H);
    x.closePath();
    g = x.createLinearGradient(0, H * (l - 0.2), W * 0.35, H * (l + 0.55));
    g.addColorStop(0, hue(0.6 - k * 0.1, 0.95));
    g.addColorStop(0.5, hue(-0.05 * (k + 1), 0.7));
    g.addColorStop(1, hue(0.2, 0.5));
    x.fillStyle = g;
    x.fill();
  });
  // the menu bar
  const bar = 0.3 * u,
    mid = bar / 2 + 11,
    ink = '#1b1b1e';
  x.fillStyle = 'rgba(255,255,255,.55)';
  x.fillRect(0, 0, W, bar);
  x.fillStyle = ink;
  let at = 62;
  if (logo) {
    const h = 34,
      w = (h * logo.width) / logo.height;
    x.drawImage(logo, at, (bar - h) / 2, w, h);
    at += w + 34;
  }
  x.letterSpacing = '-.4px';
  for (const [i, t] of ['Chrome', 'File', 'Edit', 'View', 'History', 'Bookmarks', 'Profiles', 'Tab', 'Window', 'Help'].entries()) {
    x.font = `${i ? 500 : 700} 31px Satoshi`;
    x.fillText(t, at, mid);
    at += x.measureText(t).width + 34;
  }
  x.font = '500 31px Satoshi';
  x.textAlign = 'right';
  x.fillText('Mon 9:41 AM', W - 62, mid);
  let r = W - 62 - x.measureText('Mon 9:41 AM').width - 34;
  x.textAlign = 'left';
  const y = bar / 2;
  x.strokeStyle = ink;
  x.lineWidth = 3.4;
  x.lineCap = 'round';
  x.beginPath();
  x.arc(r - 16, y - 3, 10, 0, 7);
  x.moveTo(r - 8, y + 5);
  x.lineTo(r, y + 13);
  x.stroke();
  r -= 62; // search
  for (const q of [22, 14, 6]) {
    x.beginPath();
    x.arc(r - 6, y + 12, q, -Math.PI * 0.76, -Math.PI * 0.24);
    x.stroke();
  }
  r -= 62; // wifi
  x.lineWidth = 2.6;
  x.beginPath();
  x.roundRect(r - 38, y - 11, 42, 22, 7);
  x.stroke();
  x.beginPath();
  x.roundRect(r - 33.5, y - 6.5, 27, 13, 3.5);
  x.fill();
  x.beginPath();
  x.roundRect(r + 7, y - 4, 3.5, 8, 2);
  x.fill(); // battery
  // the window; two of the screenshots come without a title bar
  const bare = !['health', 'zeroleet'].includes(it.img),
    w = 6.7 * u,
    h = (w * 995) / 1600,
    cap = bare ? 0.2 * u : 0,
    X = (W - w) / 2,
    Y = bar + (H - bar - h - cap) * 0.42,
    box = () => {
      x.beginPath();
      x.roundRect(X, Y, w, h + cap, 20);
    };
  x.save();
  x.shadowColor = 'rgba(20,20,40,.3)';
  x.shadowBlur = 90;
  x.shadowOffsetY = 36;
  x.fillStyle = '#f6f6f6';
  box();
  x.fill();
  x.restore();
  x.save();
  box();
  x.clip();
  x.drawImage(shot, X, Y + cap, w, h);
  if (bare) {
    ['#ec6a5e', '#f4bf4f', '#61c554'].forEach((f, i) => {
      x.fillStyle = f;
      x.beginPath();
      x.arc(X + 30 + i * 33, Y + cap / 2, 10, 0, 7);
      x.fill();
    });
    x.fillStyle = '#5b5b60';
    x.font = '500 23px Satoshi';
    x.textAlign = 'center';
    x.fillText(it.title, X + w / 2, Y + cap / 2 + 8);
  }
  x.restore();
  x.strokeStyle = 'rgba(0,0,0,.12)';
  x.lineWidth = 1.5;
  box();
  x.stroke();
  // the screen sits inside a thin black border, with corners that follow the case
  const [o, y2] = sheet2d(W, H, '#0b0b0c'),
    rim = 0.11 * u;
  y2.beginPath();
  y2.roundRect(rim, rim, W - rim * 2, H - rim * 2, 0.4 * u - rim);
  y2.clip();
  y2.drawImage(c, rim, rim, W - rim * 2, H - rim * 2);
  return o;
}

/* ---------- The writing room: a typewriter taller than the visitor, with one article coming out of it and two typed pages hanging beside it ---------- */
const sidePages = []; // [object, its x on a wide screen]; on a narrower one they hang closer to the machine
const typed = { n: 0, next: 0, out: 1, page: null, sheet: null, down: new Map(), press: null };
const TYPE = 'Satoshi';
/** What is on a page, line by line, in the order it is typed. */
function pageLines(it, W, start = 200) {
  const [, x] = sheet2d(4, 4),
    lines = [{ s: it.date, size: 34, weight: 500, space: 0, y: 84, ink: '#57575c' }],
    add = (words, size, weight, space, y, gap, ink) => {
      x.font = `${weight} ${size}px ${TYPE}`;
      x.letterSpacing = `${space}px`;
      const rows = [''];
      for (const w of words.split(' ')) {
        const longer = `${rows.at(-1)} ${w}`.trim();
        if (rows.at(-1) && x.measureText(longer).width > W - 148) rows.push(w);
        else rows[rows.length - 1] = longer;
      }
      const made = rows.map((s, i) => ({ s, size, weight, space, y: y + i * gap, ink }));
      lines.push(...made);
      return made;
    },
    title = add(it.title, 94, 500, -3.4, start, 106, '#0b0b0c');
  title.slice(-2).forEach(l => (l.mark = it.paint));
  add(it.more, 42, 400, 0, title.at(-1).y + 128, 58, '#2a2a2d');
  return lines;
}
/** The page itself. `upTo` is how many letters have been typed so far. */
function typePage(lines, W, H, upTo = 1e9) {
  const [c, x] = sheet2d(W, H, '#fbfaf7'),
    X = 74;
  let left = upTo;
  for (const l of lines) {
    const s = l.s.slice(0, Math.max(0, left));
    left -= l.s.length;
    if (!s) break;
    x.font = `${l.weight} ${l.size}px ${TYPE}`;
    x.letterSpacing = `${l.space}px`;
    const w = x.measureText(s).width;
    if (l.mark) {
      x.fillStyle = l.mark;
      x.beginPath();
      x.moveTo(X - 14, l.y - l.size * 0.74);
      x.lineTo(X + w + 12, l.y - l.size * 0.8);
      x.lineTo(X + w + 18, l.y + l.size * 0.2);
      x.lineTo(X - 9, l.y + l.size * 0.26);
      x.fill();
    }
    x.fillStyle = l.ink;
    x.fillText(s, X, l.y);
  }
  return c;
}
/** A sheet of paper bent along its height: `bend(v)` is how far it leans out at height v, from 0 at the bottom to 1 at the top. */
function bent(w, h, bend) {
  const g = new THREE.PlaneGeometry(w, h, 1, 40),
    p = g.attributes.position,
    sh = [];
  for (let i = 0; i < p.count; i++) {
    const v = p.getY(i) / h + 0.5,
      d = (bend(v + 0.01) - bend(v - 0.01)) / (0.02 * h);
    p.setZ(i, bend(v));
    sh.push(clamp(0.97 - d * 0.3, 0.6, 1.02));
  }
  g.setAttribute('shade', new THREE.Float32BufferAttribute(sh, 1));
  return g;
}
async function writing() {
  await Promise.all([400, 500].map(w => document.fonts.load(`${w} 40px ${TYPE}`)));
  const [L, M, R] = data.panels,
    [pink, mid, blue] = articles,
    hangs = (m, it, w, h, out) => {
      m.userData = { item: it, w, h, out };
      hits.push(m);
    };
  for (const [[x, z, yaw], it] of [
    [L, pink],
    [R, blue]
  ]) {
    const w = 3.3,
      h = 4.8,
      m = new THREE.Mesh(
        bent(w, h, v => 0.55 * Math.max(0, 0.3 - v) ** 1.6 * 4 + 0.05 * Math.sin(v * 5)),
        paper(print(typePage(pageLines(it, 900, 220), 900, 1309)))
      );
    m.position.set(x, 3.35, z);
    m.rotation.y = yaw;
    const hung = both(m),
      [a] = hung;
    hung.forEach(o => sidePages.push([o, o.position.x]));
    hangs(a, it, w, h, 0.1);
    // it hangs from two wires, so it can only turn a little
    art.push({ m: a, mat: m.material, on: 0, lift: (e, tx) => hung.forEach(o => (o.rotation.y = yaw + tx * 0.05 * e)) });
    for (const s of [-1, 1]) {
      const at = V(x + Math.cos(yaw) * s * 1.2, 0, z - Math.sin(yaw) * s * 1.2),
        wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.7, 5), steel),
        clip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.1), tone(0.07));
      wire.position.set(at.x, 7.1, at.z);
      clip.position.set(at.x, 5.74, at.z);
      clip.rotation.y = yaw;
      scene.add(wire);
      for (const o of [wire, ...both(clip)]) sidePages.push([o, o.position.x]);
    }
  }
  for (const d of [-0.4, 0.4]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 18, 8), steel);
    rail.rotation.z = Math.PI / 2;
    rail.position.set(0, 8.45, L[1] + d);
    scene.add(rail);
  } // the pages hang from two rails across the open roof
  // the machine is one picture; the paper goes in behind its rod
  const px = 4.9 / 1393,
    z = M[1] + 1.1,
    map = tex(FILES + 'img/typewriter.webp', false),
    skin = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, alphaTest: 0.02 }),
    foot = 1012,
    piece = (x0, y0, x1, y1) => {
      const g = new THREE.PlaneGeometry((x1 - x0) * px, (y1 - y0) * px),
        u = g.attributes.uv;
      for (let i = 0; i < 4; i++) u.setXY(i, mix(x0, x1, u.getX(i)) / 1393, 1 - mix(y1, y0, u.getY(i)) / 1075);
      return g;
    },
    part = (x0, y0, x1, y1, dz) => {
      const g = piece(x0, y0, x1, y1);
      const m = new THREE.Mesh(g, skin);
      m.position.set(M[0] + ((x0 + x1) / 2 - 745) * px, (foot - (y0 + y1) / 2) * px, z + dz);
      m.renderOrder = 1.5;
      const [real, down] = both(m);
      if (y1 > foot) {
        // The picture goes on below the feet, with the shadow. Its reflection stops at them, or the two would lie in one plane and flicker.
        down.geometry = piece(x0, y0, x1, foot);
        down.position.y = -((foot - y0) / 2) * px;
      }
      return real;
    };
  const body = part(0, 0, 1393, 1075, 0);
  for (const r of [
    [290, 98, 1240, 116],
    [422, 88, 486, 132],
    [1010, 88, 1074, 132]
  ])
    part(...r, 0.06);
  const w = 3.05,
    h = 3.35,
    y0 = (foot - 118) * px,
    W = 900,
    H = Math.round((900 * h) / w),
    lines = pageLines(mid, W),
    lean = v => 0.03 - 0.75 * Math.max(0, v - 0.3) ** 2.2,
    sheet = new THREE.Mesh(bent(w, h, lean), paper(print(typePage(lines, W, H))));
  sheet.position.set(M[0], y0 + h / 2, z);
  const [a] = both(sheet);
  hangs(a, mid, w, h, 0.1);
  art.push({ m: a, mat: sheet.material, on: 0 });
  body.userData = a.userData;
  hits.push(body);
  // Every letter of the page, with the line it is on. Between two lines the machine feeds the paper.
  typed.page = lines.flatMap((l, i) => [...l.s].map((c, k) => ({ c, line: l, last: k === l.s.length - 1 && i < lines.length - 1 })));
  typed.draw = n => {
    const u = sheet.material.uniforms.map;
    u.value.image = shrink(typePage(lines, W, H, n));
    u.value.needsUpdate = true;
  };
  /* Only the part of the sheet above the roller is there: its top edge rises as the lines are typed. */
  const g = sheet.geometry,
    { position, uv, shade } = g.attributes,
    rest = Array.from({ length: position.count }, (_, i) => position.getY(i) / h + 0.5);
  typed.rise = out => {
    typed.out = out;
    rest.forEach((v, i) => {
      const at = v * out;
      position.setY(i, at * h - h / 2);
      position.setZ(i, lean(at));
      uv.setY(i, 1 - out + at);
      shade.setX(i, clamp(0.97 - ((lean(at + 0.01) - lean(at - 0.01)) / (0.02 * h)) * 0.3, 0.6, 1.02));
    });
    position.needsUpdate = uv.needsUpdate = shade.needsUpdate = true;
  };
  typed.upTo = line => Math.min(1, (line.y + line.size * 0.42 + 46) / H);
  /* The keys. A second picture has every one of them pushed down; a key that is hit shows its piece of it for a moment. */
  const low = new THREE.MeshBasicMaterial({
      map: tex(FILES + 'img/typewriter-keys.webp', false),
      transparent: true,
      side: THREE.DoubleSide
    }),
    [KX, KY, KW, KH] = [190, 500, 1130, 460],
    made = new Map();
  typed.press = name => {
    const at = KEYS.get(name);
    if (!at) return;
    if (!made.has(name)) {
      const [x, y, kw = 72, kh = 82] = at,
        g = new THREE.PlaneGeometry(kw * px, kh * px),
        u = g.attributes.uv;
      for (let i = 0; i < 4; i++) u.setXY(i, (x - 3 - KX + u.getX(i) * kw) / KW, 1 - (y - 3 - KY + (1 - u.getY(i)) * kh) / KH);
      const m = new THREE.Mesh(g, low);
      m.position.set(M[0] + (x - 3 + kw / 2 - 745) * px, (foot - (y - 3 + kh / 2)) * px, z + 0.012);
      m.renderOrder = 1.55;
      made.set(name, both(m));
    }
    made.get(name).forEach(o => (o.visible = true));
    typed.down.set(name, { until: performance.now() + (name === 'shift' ? 100 : 70), on: made.get(name) });
  };
  const ball = tex(FILES + 'img/paper-ball.webp', false);
  for (const [bx, bz, s, turn] of [
    [-3.55, 2.3, 0.62, 0.4],
    [-2.95, 2.9, 0.44, 2.2],
    [3.5, 2.1, 0.52, 4]
  ]) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(s, s),
      new THREE.MeshBasicMaterial({ map: ball, transparent: true, side: THREE.DoubleSide })
    );
    m.position.set(M[0] + bx, s * 0.46, M[1] + bz);
    m.rotation.z = turn;
    m.renderOrder = 1.6;
    both(m);
    const t = blur(s * 1.7, s * 0.9, 30, 0.5, c => {
      c.beginPath();
      c.ellipse(s * 0.85, s * 0.45, s * 0.42, s * 0.16, 0, 0, 7);
      c.fill();
    });
    t.rotation.x = -Math.PI / 2;
    t.position.set(M[0] + bx, 0.006, M[1] + bz);
    t.renderOrder = 1.4;
    scene.add(t);
  }
}
/** Where the keys are in the picture, by what they type. */
const KEYS = new Map([
  ...[...'1234567890-='].map((c, i) => [c, [252 + i * 83.2, 510]]),
  ...[...'qwertyuiop'].map((c, i) => [c, [289 + i * 84, 593]]),
  ...[..."asdfghjkl;'"].map((c, i) => [c, [302 + i * 85, 677]]),
  ...[...'zxcvbnm,./'].map((c, i) => [c, [340 + i * 86.2, 760]]),
  ['shift', [225, 757, 88, 86]],
  [' ', [346, 857, 810, 90]]
]);
/** The middle page is typed when the visitor walks in: one key, one letter, and a feed of the paper after each line. */
function typing() {
  if (keys !== tracks.writing || still || !typed.page) return;
  const t = performance.now(),
    { page, n } = typed;
  for (const [name, k] of typed.down)
    if (t > k.until) {
      k.on.forEach(o => (o.visible = false));
      typed.down.delete(name);
    }
  const now = page[Math.min(n, page.length - 1)],
    goal = n >= page.length ? 1 : typed.upTo(now.line);
  if (goal - typed.out > 0.0005) typed.rise(goal - typed.out < 0.002 ? goal : mix(typed.out, goal, n >= page.length ? 0.08 : 0.3));
  if (n >= page.length || t < typed.next) return;
  const c = now.c,
    low = c.toLowerCase();
  if (c !== low) typed.press('shift');
  typed.press({ '?': '/', '’': "'" }[low] ?? low);
  typed.draw((typed.n = n + 1));
  typed.next = t + 34 + Math.random() * 26 + (now.last ? 170 : c === ' ' ? 10 : 0);
}

/* ---------- The hall: through each painted door you see the room behind it ---------- */
const doorways = {},
  stands = [];
/** The table you glimpse from the hall: one picture, its feet on the floor in the middle of the room, running on past the edge of the door. */
function standIn(map) {
  const s = 6.2 / 2074,
    w = 2200 * s,
    h = 1320 * s,
    foot = 1201 * s; // 2074 of the picture's 2200 pixels are the table, which stands on pixel 1201
  for (const m of [1, -1]) {
    const o = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    o.scale.y = m;
    o.position.set(TOP.x + 1.55, m * (foot - h / 2), TOP.z);
    o.renderOrder = m > 0 ? 2 : 0.5;
    stands.push(o);
  }
}
/** What you see through a door is the room itself, drawn once from the spot where you stand in the hall. All three share one eye height and one distance, and the rooms are equally deep, so floor lines and wall tops meet. */
function lookThrough() {
  const eye = 2.2,
    back = 12.5,
    start = { playground: -236.7, writing: -211.7, about: -184.7 },
    cam = new THREE.PerspectiveCamera(
      (2 * Math.atan(eye / back) * 180) / Math.PI,
      2.6 / 4.4,
      back + 0.005,
      120
    ) /* starts inside the room, clear of the wall behind you */,
    k = small ? 0.6 : 1;
  playing(false, null);
  fig.forEach(o => (o.visible = false));
  figGlow.visible = false;
  for (const [name, z] of Object.entries(start)) {
    const to = new THREE.WebGLRenderTarget(780 * k, 1320 * k, {
      samples: 4,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter
    });
    to.texture.anisotropy = 8;
    show(name);
    cam.position.set(name === 'about' ? -2.75 : 0, eye, z + back);
    sky.position.set(0, 0, z);
    const real = [flatBed, top.userData.legs, top.userData.ground, top.userData.bed];
    if (name === 'playground') {
      real.forEach(o => (o.visible = false));
      scene.add(...stands);
    }
    renderer.setRenderTarget(to);
    renderer.render(scene, cam);
    if (name === 'playground') {
      scene.remove(...stands);
      real.forEach(o => (o.visible = true));
    }
    doorways[name].uniforms.map.value = to.texture;
  }
  renderer.setRenderTarget(null);
  fig.forEach(o => (o.visible = true));
  figGlow.visible = true;
}
async function hall() {
  const [, , me, play, write] = await lettersFor(),
    names = [play, write, me];
  for (const [i, it] of doors.entries()) {
    const x = [-6.7, -3.1, 0.5][i],
      w = 2.6,
      h = 4.4,
      m = sheet(w, h, 8, 8, (c, W, H) => {
        c.fillStyle = '#eee';
        c.fillRect(0, 0, W, H);
      });
    m.material = paper(m.material.map);
    doorways[it.key] = m.material;
    m.position.set(x, h / 2, -132.1);
    m.userData = { item: it, w, h };
    both(m);
    hits.push(m);
    art.push({ m, mat: m.material, on: 0 });
    const word = names[i],
      em = 0.56;
    litWord(word, em, V(x - (word.w * em) / 2, 4.86, -131.5), 0);
    const touch = new THREE.Mesh(
      new THREE.PlaneGeometry(w, 0.9),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    touch.position.set(x, 5.05, -131.36);
    touch.userData = m.userData;
    hits.push(touch);
    scene.add(touch);
    const spill = sheet(w + 2.4, 3.4, 512, 400, (c, W, H) => {
      c.fillStyle = '#000';
      c.fillRect(0, 0, W, H);
      c.filter = 'blur(34px)';
      const l = c.createLinearGradient(0, 0, 0, H);
      l.addColorStop(0, 'rgba(255,255,255,.5)');
      l.addColorStop(0.75, 'rgba(255,255,255,0)');
      c.fillStyle = l;
      c.beginPath();
      c.moveTo(W * 0.25, -40);
      c.lineTo(W * 0.75, -40);
      c.lineTo(W * 0.86, H);
      c.lineTo(W * 0.14, H);
      c.fill();
    });
    spill.material = new THREE.MeshBasicMaterial({
      map: spill.material.map,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    spill.rotation.x = -Math.PI / 2;
    spill.position.set(x, 0.012, -131.5 + 1.7);
    spill.renderOrder = 1.3;
    scene.add(spill);
  }
}

/** The front of the building, the About room and the last room have light maps of their own. */
const apart = q =>
  (q.o[2] < -132.19 && q.o[2] > -149.1) || (q.o[2] < -184.6 && q.o[2] > -205) || q.o[2] + Math.min(0, q.u[2], q.v[2]) > -26.05;
async function lightRoom(name) {
  const room = await file(`${FILES}data/${name}.json`),
    map = tex(`${FILES}img/${name}.png`, false),
    walls = new THREE.Mesh(rooms(room.quads, room.size, false), wall()),
    ground = new THREE.Mesh(rooms(room.quads, room.size, true), wall({ floor: true }));
  for (const m of [walls, ground]) m.material.uniforms.map.value = map;
  both(walls);
  ground.renderOrder = 1;
  scene.add(ground);
}
async function build() {
  data = await file(FILES + 'data/gallery.json');
  light = tex(FILES + 'img/light.png', false);
  plaster = tex(FILES + 'img/plaster.webp');
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping;
  polished = tex(FILES + 'img/floor.webp');
  polished.wrapS = polished.wrapT = THREE.RepeatWrapping;
  const m = new THREE.Mesh(rooms(data.quads, data.size, false, apart), wall());
  m.renderOrder = 0;
  both(m);
  solid.push(m);
  const f = (floorAll = new THREE.Mesh(rooms(data.quads, data.size, true, apart), wall({ floor: true })));
  f.renderOrder = 1;
  scene.add(f);
  await lightRoom('front');
  standIn(tex(FILES + 'img/table.webp'));
  makeSky();
  await entrance();
  const face = (x, z, yaw, d, y) => V(x + Math.sin(yaw) * d, y, z + Math.cos(yaw) * d);
  // a screen has soft corners: a rounded case, and a face cut to the same outline
  const outline = new THREE.Shape(),
    sw = 4.2,
    sh = 2.85,
    sr = 0.4;
  outline.moveTo(-sw + sr, -sh);
  outline.lineTo(sw - sr, -sh);
  outline.absarc(sw - sr, -sh + sr, sr, -Math.PI / 2, 0);
  outline.lineTo(sw, sh - sr);
  outline.absarc(sw - sr, sh - sr, sr, 0, Math.PI / 2);
  outline.lineTo(-sw + sr, sh);
  outline.absarc(-sw + sr, sh - sr, sr, Math.PI / 2, Math.PI);
  outline.lineTo(-sw, -sh + sr);
  outline.absarc(-sw + sr, -sh + sr, sr, Math.PI, Math.PI * 1.5);
  const glass = new THREE.ShapeGeometry(outline, 24),
    casing = new THREE.ExtrudeGeometry(outline, { depth: 0.7, bevelEnabled: false, curveSegments: 24 });
  {
    const p = glass.attributes.position,
      u = glass.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 8.4 + 0.5, p.getY(i) / 5.7 + 0.5);
  }
  const desks = await Promise.all(works.map(desktop));
  data.slabs.forEach(([x, z, yaw], i) => {
    const m = picture(null, 8.4, 5.7, face(x, z, yaw, 0.358, 2.85), yaw, works[i]);
    m.material.uniforms.map.value = print(desks[i]);
    Object.assign(m.userData, { w: 6.9, h: 4.7 });
    m.parent.children.forEach(o => (o.geometry = glass));
    const shell = new THREE.Mesh(casing, [tone(0.8), tone(0.62)]);
    shell.position.copy(face(x, z, yaw, -0.35, 2.85));
    shell.rotation.y = yaw;
    // a Mac stands on the floor: it only turns a few degrees, like a screen turned towards someone
    const parts = [...m.parent.children, ...both(shell)].map(o => [o, o.position.clone()]),
      mid = face(x, z, yaw, 0, 0),
      up = V(0, 1, 0);
    art.find(a => a.m === m).lift = (e, tx) => {
      const by = tx * 0.05 * e;
      parts.forEach(([o, p]) => {
        o.rotation.y = yaw + by;
        const h = p.y;
        o.position.copy(p).sub(mid).applyAxisAngle(up, by).add(mid).setY(h);
      });
    };
  });
  await boards();
  await writing();
  await magazines();
  await signs();
  await playground();
  await hall();
  await shop();
  // The visitor
  const sheet = tex(FILES + 'img/walk.webp', false);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { map: { value: sheet }, cell: { value: new THREE.Vector2() }, night, seen: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'uniform sampler2D map; uniform vec2 cell; uniform float night,seen; varying vec2 vU; void main(){ vec2 u=(cell+vec2(clamp(vU.x,.01,.99),1.-clamp(vU.y,.004,.996)))/vec2(8.,3.); vec4 c=texture2D(map,vec2(u.x,1.-u.y)); if(c.a<.02) discard; gl_FragColor=vec4(c.rgb*.7,c.a*seen); }'
  });
  const g = new THREE.PlaneGeometry(0.58, 1.76);
  g.translate(0, 0.87, 0);
  fig = both(new THREE.Mesh(g, mat));
  fig.forEach(o => (o.renderOrder = 2));
  fig[1].renderOrder = 0.5;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(0,0,0,.42)');
  r.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = r;
  x.fillRect(0, 0, 64, 64);
  figGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.9),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
  );
  figGlow.rotation.x = -Math.PI / 2;
  figGlow.renderOrder = 1.5;
  scene.add(figGlow);

  // The walk: where the camera is, what it looks at, where she is, and which caption shows.
  // `stop` marks the places the Next button and the arrow keys go to.
  let far = 0;
  const K = (len, cam, look, who, cap = -1, nav, stop) =>
    keys.push({
      len,
      cam: V(cam[0], cam[1], cam[2] + far),
      look: V(look[0], look[1], look[2] + far),
      who: V(who[0], 0, who[1] + far),
      cap,
      nav,
      stop: stop || nav
    });
  K(0, [0, 1.75, -5.6], [0, 4.35, -26], [0, -18.6], -1, 'Start');
  K(0.5, [0, 2.6, -19.2], [0, 2.7, -34], [0.3, -28.4]);
  K(0.35, [0, 1.95, -24.5], [0, 2.6, -42], [0.5, -32]);
  data.slabs.forEach(([x, z, yaw], i) => {
    const s = Math.sign(-x),
      n = (d, k) => [x + Math.sin(yaw) * d + Math.cos(yaw) * k, 0, z + Math.cos(yaw) * d - Math.sin(yaw) * k],
      a = n(10, s),
      b = n(9, s * 0.3),
      w = n(3.6, 3.4),
      v = n(3.2, 2.9),
      nx = data.slabs[i + 1] || [0, -104];
    K(0.6, [a[0], 2.1, a[2]], [x, 2.4, z], [w[0], w[2]], i, i ? '' : 'Work', works[i].title);
    K(0.45, [b[0], 2.15, b[2]], [x, 2.45, z], [v[0], v[2]], i);
    K(0.4, [s * 2.7, 1.9, z + 1], [nx[0] * 0.6, 2.6, nx[1]], s > 0 ? [2, z - 5.5] : [8.05, z - 0.4]);
  });
  K(0.75, [-4.9, 3.6, -108], [-5.05, 3.92, -116], [-1.25, -114.7], 4, '', 'More work');
  // on a phone each of these walls is two stops, one column of two works at a time
  K(0.6, [-3.4, 3.6, -111], [-3.4, 3.9, -116], [-9.6, -112], 13, '', 'Two more');
  keys.at(-1).phone = true;
  K(0.6, [4.9, 3.6, -108], [5.05, 3.92, -116], [1.25, -114.7], 12, '', 'Four more');
  K(0.6, [6.75, 3.6, -111], [6.75, 3.9, -116], [9.8, -112], 14, '', 'Last two');
  keys.at(-1).phone = true;
  K(0.6, [0, 1.75, -110.6], [0, 2.4, -124], [0, -120]);
  // the hall: pick one of three doors, or walk on to the shop
  K(0.7, [-1.6, 2.2, -118.5], [-1.2, 2.75, -131.5], [3.2, -126.6], 10, '', 'Rooms');
  K(0.5, [-0.8, 2.2, -119.6], [-0.6, 2.7, -131.5], [3.6, -127.4], 10);
  K(0.6, [4.6, 1.95, -125.4], [5.9, 2.1, -146], [5.9, -133]);
  far = 22.5;
  K(0.4, [5.9, 1.9, -153.6], [5.9, 2.4, -171.5], [5.4, -159.2]);
  K(0.45, [5.9, 2.3, -157.5], [5.9, 2.75, -171.5], [-2.75, -170.6], 8, 'Contact');
  // the side rooms, each a short walk of its own
  keys = tracks.playground;
  far = -120;
  K(0, [0, 3.86, -118.1], [0, 0.96, -123.3], [6.9, -119.4]);
  K(0.5, [0, 5.4, -119.6], [0, 0.8, -123.6], [6.6, -123.6]);
  K(0.5, [0, 7.95, -123.3], [0, 0.8, -123.3], [6.4, -128], 9, 'Playground');
  K(0.4, [0, 7.95, -123.3], [0, 0.8, -123.3], [2.6, -129.4], 9);
  keys.at(-1).still = keys.at(-2).still = true; // the view rests here, square to the table
  keys = tracks.writing;
  far = -95;
  K(0, [0, 2.5, -117.4], [0, 3.15, -129], [3.6, -124.4], 5, 'Writing');
  K(1, [0, 2.7, -119.4], [0, 3.3, -129], [3.7, -125.2], 5);
  keys = tracks.about;
  far = -50;
  K(0, [0, 4.1, -140.2], [0, 4.25, -154], [6.9, -147.6], 6, 'About', 'About me');
  K(1, [-2.4, 4.75, -149.15], [9, 4.75, -149.15], [-7, -144], 7, '', 'Work experience');
  K(0.8, [-2.4, 4.75, -139.6], [9, 4.75, -139.6], [-7, -144], 11, '', 'Education'); // each view faces its wall straight on
  for (const list of Object.values(tracks)) {
    if (list !== tracks.main) timed(list);
  }
  whole = tracks.main;
  keys = tracks.main;
}
/** Where along the scroll each view sits, 0 to 1. */
function timed(list) {
  let t = 0;
  list.forEach((k, i) => (k.at = i ? (t += k.len) : 0));
  list.forEach(k => (k.at /= t));
}
let whole; // every view of the main walk, the phone-only ones included
/** The small works you see at one stop: a wall of four, or on a phone one column of two. */
const seen = cap =>
  (upright ? { 4: [0, 2], 13: [1, 3], 12: [4, 6], 14: [5, 7] } : { 4: [0, 1, 2, 3], 12: [4, 5, 6, 7] })[cap]?.map(i => more[i]);
/** The stop where a small work hangs. */
export const wallOf = item => [4, 13, 12, 14].find(c => seen(c)?.includes(item));
const captions = [
  ...works,
  { title: 'More work', text: 'Eight smaller projects. Pick one.' },
  { title: 'Writing', text: 'Three things I wrote. Pick one.' },
  { ...about, title: 'About me', text: 'It started with posters, late nights on Photoshop, and a lot of curiosity.', open: about },
  { title: 'Work experience', text: 'A yearly snapshot of my creative growth.' },
  { title: 'Say hello', text: 'Open to full-time roles and select projects. Canada', legal: LEGAL },
  { title: 'Playground', text: 'Drag anything. Click a project to look inside.' },
  { title: 'Learn more about me', text: '' },
  { title: 'Education', text: '' },
  ...Array(3).fill({ title: 'More work', text: 'Eight smaller projects. Pick one.' })
];
let floorAll,
  making,
  base = 46,
  upright = false;
const raised = () => (upright && keys !== tracks.playground ? 0.075 : 0);
const track = $('.walk');
export async function layout() {
  making ||= build();
  await making;
  W = innerWidth;
  H = innerHeight;
  upright = W <= 760 && W / H < 0.8;
  renderer.setPixelRatio(Math.min(small ? 1.75 : 2, devicePixelRatio || 1));
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  base = camera.fov = mix(46, 80, clamp((1.06 - W / H) / 0.5));
  camera.updateProjectionMatrix();
  hang(W < 600, W / H < 1.2);
  setTable(W / H < 0.8, 2 * Math.tan((base * Math.PI) / 360) * 7.05);
  tracks.playground.slice(2).forEach((k, i) => (k.who.x = upright ? 8.4 : [6.4, 2.6][i])); // out of the picture on a phone
  const onMain = keys === tracks.main,
    home = whole.filter(k => upright || !k.phone);
  timed(home);
  tracks.main = home;
  if (onMain) keys = home;
  home[0].cam.z = W < 600 ? -11.4 : -5.6;
  const em = W < 600 ? 1.03 : mix(1.72, 1.9, clamp((W / H - 1) / 0.55));
  home[0].who.set(stand(em, em * 0.27), 0, -23.2);
  for (const k of home)
    if ([4, 12, 13, 14].includes(k.cap)) {
      const x = { 4: -6.75, 13: -3.4, 12: 3.4, 14: 6.75 }[k.cap],
        side = Math.sign(x);
      k.still = upright;
      if (k.cap === 12) k.stop = upright ? 'Two more' : 'Four more';
      if (upright) {
        const half = Math.tan((base * Math.PI) / 360); // both works fit between the menu and the caption, and across the screen
        k.cam.set(x, 4.2, -116 + Math.max((1.75 * H) / (half * W), (2.5 * H) / (half * (H - 275))));
        k.look.set(x, 4.2, -116);
        k.who.x = side * 11;
      } else {
        k.cam.set(side * 4.9, 3.6, -116 + Math.max(7.9, 3.5 / ((Math.tan((base * Math.PI) / 360) * W) / H)));
        k.look.set(side * 5.05, 3.92, -116);
        k.who.x = side * 1.25;
      }
    }
  for (const k of home)
    if (k.cap === 10) {
      const all = clamp((W / H - 1.05) / 0.45);
      k.look.x = mix(-3.1, -0.5, all);
      k.cam.x = mix(-2.9, -0.9, all);
    }
  {
    const near = clamp((1.62 - W / H) / 0.38);
    sidePages.forEach(([o, x]) => (o.position.x = x - Math.sign(x) * near * 1.15));
    tracks.about[0].cam.z = -190.2 + near * 4.9;
    for (const k of tracks.about.slice(1)) k.cam.x = W / H < 0.8 ? -3 : -2.4;
    {
      const k = home.at(-1);
      k.cam.z = -135 + near * 2.7;
    }
    tracks.writing[1].cam.z = -214.4 + near * 2.1;
    tracks.writing[0].cam.z = -212.4 + near * 0.3;
  }
  for (const k of home) k.lens = k.cap === 8 ? 9 : 0;
  tracks.about[0].lens = 5;
  tracks.writing.forEach(k => (k.lens = 4));
  if (!ready) {
    sortZones();
    await warmUp();
    {
      const t = tall;
      lookThrough();
      setTable(t, 2 * Math.tan((base * Math.PI) / 360) * 7.05);
    }
    show('main');
    ready = true;
  }
  return stops();
}
/** The places to stop at in the walk you are on. The playground and the writing room are one view each. */
export function stops() {
  if (single()) {
    const k = keys.findLast(k => k.stop || k.nav);
    return [{ name: k.nav, title: k.stop, y: 0, cap: k.cap }];
  }
  const span = track.offsetHeight - H;
  return keys
    .filter(k => k.stop)
    .map(k => ({
      name: k.nav,
      title: k.stop,
      y: k.stop === 'Contact' ? span : Math.min(k.at + (k.cap >= 0 ? 0.004 : 0), 1) * span,
      cap: k.cap
    }));
}
/* Only the space you are in is drawn: the side rooms lie behind the walls, where nobody sees them. */
const zones = { main: [], playground: [], writing: [], about: [] };
function sortZones() {
  const box = new THREE.Box3(),
    mid = V();
  scene.updateMatrixWorld(true);
  for (const o of scene.children) {
    if (o === sky || o === figGlow || fig.includes(o) || o.children.some(k => fig.includes(k) || solid[0] === k) || o === floorAll)
      continue;
    box.setFromObject(o);
    if (box.isEmpty()) continue;
    const z = box.getCenter(mid).z;
    zones[z > -150 ? 'main' : z > -208 ? 'about' : z > -234 ? 'writing' : 'playground'].push(o);
  }
}
const show = name => {
  for (const [k, list] of Object.entries(zones)) for (const o of list) o.visible = k === name;
};
/** Everything goes to the graphics card while the page loads, so no room stutters the first time it appears. */
async function warmUp() {
  const all = new Set();
  scene.traverse(o => {
    for (const m of [o.material].flat())
      if (m) {
        if (m.map) all.add(m.map);
        for (const u of Object.values(m.uniforms || {})) if (u.value?.isTexture) all.add(u.value);
      }
  });
  await Promise.all(
    [...all].map(t =>
      t.image && 'complete' in t.image && !t.image.complete
        ? new Promise(f => {
            t.image.addEventListener('load', f);
            t.image.addEventListener('error', f);
          })
        : 0
    )
  );
  let n = 0;
  for (const t of all) {
    if (t.image) renderer.initTexture(t);
    if (++n % 6 === 0) {
      tell(0.8 + (0.2 * n) / all.size);
      await new Promise(f => setTimeout(f));
    }
  }
  renderer.compile(scene, camera);
  tell(1);
}
export let over = null,
  current = null;
const A = V(),
  B = V(),
  C = V(),
  ray = new THREE.Raycaster(),
  cat = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
const along = (f, i, t, out) => {
  const g = k => keys[clamp(k, 0, keys.length - 1)][f];
  const p = f !== 'who' && keys[clamp(i, 0, keys.length - 1)].still,
    q = f !== 'who' && keys[clamp(i + 1, 0, keys.length - 1)].still;
  for (const x of ['x', 'y', 'z']) out[x] = cat(g(p ? i + 1 : i - 1)[x], g(i)[x], g(i + 1)[x], g(q ? i : i + 2)[x], t);
  return out;
};
let sway = [0, 0],
  first = true,
  near = null,
  close = 0;
const F = V(),
  G = V(),
  hits = [],
  quat = new THREE.Quaternion();
const shown = o => {
  for (; o; o = o.parent) if (!o.visible) return false;
  return true;
};
const under = (x, y) => {
  ray.setFromCamera({ x: (x / W) * 2 - 1, y: 1 - (y / H) * 2 }, camera);
  const h = ray.intersectObjects([...hits.filter(shown), ...solid]).find(h => shown(h.object));
  return h && h.object.userData.item && h.distance < 26 ? h : null;
};
/** The work under a point on the screen, if there is one and no wall in front of it. */
export const pick = (x, y) => (ready ? under(x, y)?.object || null : null);
export const find = item => hits.find(h => h.userData.item === item);
/** Change to another walk: the main one, or one of the side rooms. */
const single = () => keys === tracks.playground || keys === tracks.writing;
export function enter(name) {
  const out = name === 'main';
  keys = tracks[name];
  first = true;
  near = door = null;
  close = 0;
  yaw = yawTo = 0;
  captionAt = -3;
  if (name === 'writing' && !still) {
    typed.draw((typed.n = 0));
    typed.rise(typed.upTo(typed.page[0].line));
    typed.next = performance.now() + 800;
  }
  $('#caption').classList.add('off');
  if (camera.view?.enabled) camera.clearViewOffset();
  show(name);
  if (!still) {
    glide = { from: out ? -4 : 6, t: performance.now() };
    if (name === 'playground') climb = performance.now();
  }
}
/** Walk up to a door. The picture in it is the room behind it, so the walk can melt into the real room. */
export function toDoor(mesh) {
  mesh.getWorldPosition(G);
  G.y -= 0.1;
  F.copy(G).add(V(0, 0, 1.7));
  door = performance.now();
}
/** The picture on the screen right now, copied to a flat canvas. */
export const snapshot = to =>
  new Promise(f => {
    wanted = [to, f];
  });
let wanted = null;
let door = null,
  glide = null,
  climb = null,
  clock = 0;
const inOut = t => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
export function approach(mesh) {
  near = mesh;
  if (mesh) square = null; // when leaving, the way back keeps the same lens
  if (!mesh) return;
  art.find(a => a.m === mesh)?.lift?.(0, 0, 0); // measured where it hangs, not where the cursor has pulled it
  const { w, h, out = 0 } = mesh.userData,
    wide = W > 760,
    tan = Math.tan((base * Math.PI) / 360),
    asp = W / H;
  const d = Math.max(w / ((wide ? 1.16 : 1.76) * tan * asp), h / ((wide ? 1.44 : 0.84) * tan)),
    turn = mesh.getWorldQuaternion(new THREE.Quaternion()),
    n = V(0, 0, 1).applyQuaternion(turn),
    r = V(1, 0, 0).applyQuaternion(turn);
  mesh.getWorldPosition(G).addScaledVector(n, out);
  G.addScaledVector(r, wide ? 0.33 * d * tan * asp : 0);
  F.copy(G).addScaledVector(n, d); // leave room for the text: on the right, or below on a phone
}
/** Stand straight in front of a work, framed exactly like the opening of its page (components/story/Room.tsx), with her on the right. */
let square = null;
/** Half the width, the height, and how far the front edges stand out. */
const outlineOf = ({ userData: { w, h, out = 0 } }) => (out ? [w / 2, h, out] : [4.2, 5.7, 0]);
export function face(mesh, ms = 1000) {
  approach(mesh);
  const [half, tallness, deep] = outlineOf(mesh),
    board = deep > 0, // a smaller project: seen straight on, without her in the picture
    small = W < 810,
    d = board ? 4.2 : 10,
    page = Math.min(1520, W - 80),
    size = Math.min((0.54 * W) / page, (0.48 * H) / 712), // the page's own sums: its screen is 712 high
    tall = small ? (0.84 * W) / 1.51 / H : Math.min(size * 712, (size * page) / 1.51) / H + 0.03, // the frame, as a part of the screen height; never larger than the page's
    middle = small ? 0.435 : 0.255 + (size * 712) / H / 2,
    [her, feet, right] = small ? [0.36, 0.99, 0.03] : [0.47, 0.97, 0.13],
    unit = tall / tallness; // one metre at the wall
  mesh.getWorldPosition(G);
  // How high the eye is, so that both the frame and her feet land where the page has them.
  const eye = board ? G.y : Math.max(0.6, (feet - middle - unit * G.y) / (her / 1.76 - unit)),
    turn = mesh.getWorldQuaternion(new THREE.Quaternion()),
    n = V(0, 0, 1).applyQuaternion(turn),
    r = V(1, 0, 0).applyQuaternion(turn),
    tan = 0.5 / unit / d,
    dz = 1.76 / (2 * her * tan);
  const horizon = middle + unit * (G.y - eye);
  G.y = eye;
  F.copy(G).addScaledVector(n, d + deep);
  const x = (((0.5 - right) * W) / H - her * 0.165) * 2 * dz * tan;
  square = {
    ms,
    fov: (Math.atan(tan) * 360) / Math.PI,
    shift: 0.5 - horizon,
    turn: Math.atan2(n.x, n.z),
    at: board ? null : F.clone().addScaledVector(n, -dz).addScaledVector(r, x).setY(0)
  };
}
/** How far along the way to the work, from 0 to 1. */
export const progress = () => clamp(close);
/** Where the frame of a work is on the screen now. */
export function frameOf(mesh) {
  const [w2, h2, deep] = outlineOf(mesh);
  const p = [-1, 1].map(k => mesh.localToWorld(V(k * w2, (-k * h2) / 2, deep)).project(camera));
  const [l, r] = p.map(v => ((v.x + 1) / 2) * W),
    [t, b] = [p[0], p[1]].map(v => ((1 - v.y) / 2) * H);
  return { x: l, y: Math.min(t, b), w: r - l, h: Math.abs(b - t) };
}
/* Looking around: sideways movement turns the head on the spot, all the way round if you like. Walking on turns it back to the front. */
const UP = V(0, 1, 0);
let yaw = 0,
  yawTo = 0;
let settled = false; // true only at a viewing spot, close to the works; not at the entrance or on the way between rooms
const REACH = 2.8,
  spot = () => keys.some(k => k.cap >= 0 && k.cap !== 9 && k.stop && k.cam.distanceTo(A) < REACH);
/** On a phone a column of works fills the screen, so there is nothing to look around for. */
export const closeUp = () => upright && [4, 12, 13, 14].includes(captionAt);
export const canLook = () => settled || (keys === tracks.about && Math.abs(pos - clamp(scrollY / (track.offsetHeight - H))) < 0.01);
export const look = rad => {
  if (!settled) return false;
  yawTo += rad;
  return true;
};
/** How far one screen pixel is, as an angle. */
export const perPixel = () => (2 * Math.atan((Math.tan((base * Math.PI) / 360) * W) / H)) / W;
export function frame() {
  if (!ready) return;
  const time = performance.now(),
    dt = Math.min(0.05, (time - clock) / 1000 || 0.016),
    soft = k => 1 - (1 - k) ** (dt * 60);
  clock = time;
  const goal = single() ? 1 : clamp(scrollY / (track.offsetHeight - H));
  pos = still || first ? goal : mix(pos, goal, soft(0.09));
  if (climb) {
    const u = clamp((time - climb) / 1700);
    pos = inOut(u);
    if (u === 1) climb = null;
  }
  if (Math.abs(pos - goal) < 1e-6) pos = goal;
  let i = 0;
  while (i < keys.length - 2 && pos > keys[i + 1].at) i++;
  const raw = clamp((pos - keys[i].at) / (keys[i + 1].at - keys[i].at)),
    t = mix(raw, ease(raw), 0.35);
  along('cam', i, t, A);
  along('look', i, t, B);
  along('who', i, t, C);
  if (!touch && !still) {
    sway[0] = mix(sway[0], (mouse.x / W - 0.5) * 0.5, soft(0.05));
    sway[1] = mix(sway[1], (mouse.y / H - 0.5) * 0.3, soft(0.05));
  }
  camera.position.copy(A);
  const down = keys === tracks.playground ? ease(clamp((A.y - 4.2) / 2.4)) : 0;
  camera.position.x += sway[0] * (1 - down);
  camera.position.y -= sway[1] * (1 - down);
  camera.up.set(0, 1 - down, -down).normalize();
  camera.lookAt(B);
  camera.up.set(0, 1, 0);
  /* looking down, the far side of the table is always the top of the screen */ settled =
    Math.abs(pos - goal) < 0.004 && (spot() || keys === tracks.writing); // the writing room: look around from anywhere

  if ((Math.abs(pos - goal) > 0.0004 || !settled) && yawTo && !near) {
    if (Math.abs(yawTo) > Math.PI) {
      const full = Math.round(yawTo / Math.PI / 2) * Math.PI * 2;
      yawTo -= full;
      yaw -= full;
    }
    yawTo = Math.abs(yawTo) < 0.002 ? 0 : yawTo * 0.93;
  }
  yaw = still ? yawTo : mix(yaw, yawTo, soft(0.16));
  if (yaw) camera.quaternion.premultiply(quat.setFromAxisAngle(UP, -yaw));
  if (square && !still) {
    // An even clock, which `ease` turns into a slow start and a soft landing. The same on every screen, fast or slow.
    if (!near) close = Math.max(0, close - (dt * 1000) / (square.ms * 0.85));
    else if (Math.abs(pos - goal) < 0.03) close = Math.min(1, close + (dt * 1000) / square.ms);
  } else close = still ? +!!near : mix(close, near && Math.abs(pos - goal) < 0.03 ? 1 : 0, soft(0.085));
  if (close > 0.001) {
    const e = ease(clamp(close));
    quat.copy(camera.quaternion);
    camera.position.lerp(F, e);
    camera.lookAt(G);
    quat.slerp(camera.quaternion, e);
    camera.quaternion.copy(quat);
    if (square || W <= 760) camera.setViewOffset(W, H, 0, H * mix(raised(), square ? square.shift : 0.22, e), W, H);
    if (square?.at) C.lerp(square.at, e);
  } else if (raised()) camera.setViewOffset(W, H, 0, H * raised(), W, H);
  else if (camera.view?.enabled) camera.clearViewOffset(); // on a phone the picture slides up, above the text
  let widen = 0;
  if (door) {
    const u = clamp((time - door) / 950),
      e = u * u * (3 - 2 * u);
    quat.copy(camera.quaternion);
    camera.position.lerp(F, e);
    camera.lookAt(G);
    quat.slerp(camera.quaternion, e);
    camera.quaternion.copy(quat);
  }
  if (glide) {
    const u = clamp((time - glide.t) / 1300);
    widen = glide.from * (1 - u) ** 3;
    if (u === 1) glide = null;
  } // arriving: the view settles instead of starting at once
  {
    let f = base + widen + (upright ? mix(keys[i].lens || 0, keys[i + 1].lens || 0, t) * (1 - ease(clamp(close))) : 0);
    if (square) f = mix(f, square.fov, ease(clamp(close)));
    if (Math.abs(f - camera.fov) > 1e-3) {
      camera.fov = f;
      camera.updateProjectionMatrix();
    }
  }
  if (close <= 0.001 && !near) square = null;
  sky.position.set(camera.position.x, 0, camera.position.z);
  if (first) lastFig.copy(C);
  const step = Math.hypot(C.x - lastFig.x, C.z - lastFig.z),
    back = C.z > lastFig.z + 1e-4;
  lastFig.copy(C);
  first = false;
  if (step > 0.0012 && !still) frameNo = (frameNo + (back ? -1 : 1) * Math.min((step / 1.45) * 24, 0.75) + 24) % 24;
  else {
    const d = ((STAND - frameNo + 36) % 24) - 12;
    if (Math.abs(d) > 0.5) frameNo = (frameNo + Math.sign(d) * 0.35 + 24) % 24;
  }
  const turned = Math.atan2(A.x - C.x, A.z - C.z),
    facing = square?.at ? mix(turned, square.turn, ease(clamp(close))) : turned, // at the edge of a wide view she would lean
    fn = Math.floor(frameNo) % 24;
  fig.forEach(o => {
    o.position.set(C.x, 0, C.z);
    o.rotation.y = facing;
  });
  fig[0].material.uniforms.cell.value.set(fn % 8, Math.floor(fn / 8));
  figGlow.position.set(C.x, 0.012, C.z);
  fig[0].material.uniforms.seen.value = figGlow.material.opacity = square?.at ? 1 : 1 - ease(clamp(close * 1.6));
  night.value = mix(night.value, isDark() ? 1 : 0, 0.1);
  vinyl.forEach(m => m.color.setScalar(mix(0.043, 0.97, night.value)));
  if (!still) breeze.value = performance.now() / 1000;
  const cap = raw > 0.5 ? keys[i + 1].cap : keys[i].cap;
  const hit = !touch && mouse.seen && !near && !door && !glide ? under(mouse.x, mouse.y) : null;
  over = hit?.object || null;
  flags.forEach(f => {
    f.on = mix(f.on, over === f.c ? 1 : 0, 0.05);
    f.c.material.uniforms.push.value = f.on;
  });
  art.forEach(a => {
    const h = hit?.object === a.m ? hit : null,
      was = a.on;
    a.on = still ? 0 : mix(a.on, h ? 1 : 0, soft(h ? 0.11 : 0.085));
    if (h?.uv) {
      a.x = mix(a.x ?? 0, h.uv.x * 2 - 1, soft(0.12));
      a.y = mix(a.y ?? 0, h.uv.y * 2 - 1, soft(0.12));
      a.mat.uniforms.at.value.lerp(h.uv, soft(was < 0.02 ? 1 : 0.2));
    }
    if (a.on < 0.001) a.on = 0;
    if (!a.on && !was) return;
    a.mat.uniforms.held.value = a.on;
    a.lift?.(a.on, a.x ?? 0, a.y ?? 0);
  });

  if (cap !== captionAt) {
    const el = $('#caption');
    captionAt = cap;
    el.classList.add('off');
    if (cap >= 0)
      setTimeout(() => {
        if (captionAt === cap) {
          el.classList.remove('off');
          $('h2', el).textContent = captions[cap].title;
          $('p', el).textContent = captions[cap].text;
          $('p', el).hidden = !captions[cap].text;
          $('#open').hidden = !captions[cap].href;
          const set = seen(cap) || { 5: articles, 6: story, 7: jobs, 11: schools, 8: [mail, ...links], 10: doors }[cap] || [];
          $('#picks').replaceChildren(
            ...set.map(w => {
              const b = document.createElement('button');
              b.textContent = w.title;
              b.item = w;
              return b;
            })
          );
          current = captions[cap].open || captions[cap];
        }
      }, 380);
  }
  document.body.dataset.tone = isDark() ? 'dark' : 'light';
  document.body.classList.toggle('night', isDark());
  document.body.classList.toggle('last', cap === 8);
  document.body.classList.toggle('plain', cap === 7 || cap === 11);
  const above = cap === 9 && A.y > 7.4;
  document.body.classList.toggle('play', above);
  document.body.classList.toggle('climb', cap === 9 && !above);
  playing(above, hit);
  typing();
  document.body.classList.toggle('turned', Math.abs(yaw) > 0.45);
  renderer.render(scene, camera);
  if (wanted) {
    const [to, done] = wanted;
    wanted = null;
    to.width = Math.round(canvas.width / 2);
    to.height = Math.round(canvas.height / 2);
    to.getContext('2d').drawImage(canvas, 0, 0, to.width, to.height);
    done();
  } // in the same moment as the drawing, while the picture is still there
}
