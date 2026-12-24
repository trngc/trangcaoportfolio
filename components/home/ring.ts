/**
 * The hero ring: a band of curved cards drawn with plain WebGL 2.
 *
 * Every card is the same strip of quads. The vertex shader bends it around the
 * ring, so the curve is real geometry rather than a stack of flat pieces. Far
 * cards are drawn first (their backs, mirrored and dimmed), near cards on top,
 * which is all the depth sorting a convex band needs.
 */

const SEGMENTS = 24;
/** Share of each slot left empty between two cards. */
const GAP = 0.05;
const CARD_RATIO = 780 / 720;
/** Camera distance in ring radii. Smaller is more dramatic. */
const CAMERA = 3.6;
const FOCAL = 2.6;
/** Sideways lean of the ring, in radians. */
const ROLL = -0.13;
/** Phone layout: how far the ring may tip towards the viewer, [flattest, steepest]. */
const PITCH = [0.2, 0.56] as const;
/** Phone layout: how much larger the ring may get on tall screens, where tipping is not enough. */
const GROW = 1.15;
/** Phone layout: how far the ring reaches up into the name, in ems of the name. */
const OVERLAP = 0.3;

const VERTEX = `#version 300 es
layout(location = 0) in vec2 uv;
uniform float uAngle, uWidth, uHalf;
uniform mat3 uTilt;
uniform vec4 uView; // scale x, scale y, offset x, offset y
out vec2 vUv;
out float vFacing;
void main() {
  float a = uAngle + (uv.x - .5) * uWidth;
  vec3 p = uTilt * vec3(sin(a), (.5 - uv.y) * 2. * uHalf, cos(a));
  vFacing = (uTilt * vec3(sin(a), 0., cos(a))).z;
  float w = ${CAMERA.toFixed(1)} - p.z;
  gl_Position = vec4(p.xy * uView.xy + uView.zw * w, 0., w);
  vUv = uv;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform float uBack, uFade, uHover;
uniform vec3 uPaper; // the page behind the ring
uniform vec2 uText; // where far cards start and finish fading, in pixels from the bottom
in vec2 vUv;
in float vFacing;
out vec4 color;
void main() {
  vec2 size = vec2(1., ${CARD_RATIO.toFixed(4)});
  vec2 q = abs(vUv - .5) * size - size * .5 + .07;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .07;
  float mask = 1. - smoothstep(-fwidth(d), 0., d);
  vec3 image = texture(uImage, vUv).rgb;
  // Far cards sink into the page, whichever theme it is in; near cards turn into shade.
  vec3 lit = uBack > .5 ? mix(uPaper, image, .52) : image * (mix(.55, 1., smoothstep(0., .75, vFacing)) + uHover * .06);
  // Far cards dim where they cross the name, so it stays readable.
  float far = mix(.92, .26, smoothstep(uText.x, uText.y, gl_FragCoord.y));
  float alpha = mask * uFade * (uBack > .5 ? far : 1.);
  color = vec4(min(lit, 1.) * alpha, alpha);
}`;

type Mat3 = readonly number[]; // column-major

function tiltMatrix(pitch: number, roll: number): Mat3 {
  const [cp, sp, cr, sr] = [Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
  // Roll after pitch: Rz(roll) * Rx(pitch).
  return [cr, sr, 0, -sr * cp, cr * cp, sp, sr * sp, -cr * sp, cp];
}

export type RingOptions = {
  images: readonly string[];
  /** The headline behind the ring. Far cards fade out over it. */
  headline: HTMLElement | null;
  /** The text under the ring. On phones the ring fills the space between the two. */
  footer: HTMLElement | null;
  /** Radians per second while nobody is touching it. */
  speed: number;
  onHover: (index: number | null) => void;
};

export type Ring = {
  hit: (x: number, y: number) => number | null;
  dragBy: (dx: number) => void;
  setDragging: (on: boolean) => void;
  setPointer: (x: number, y: number) => void;
  clearPointer: () => void;
  bringToFront: (index: number) => void;
  destroy: () => void;
};

/** Returns null when WebGL 2 is not available; the caller keeps its fallback. */
export function createRing(canvas: HTMLCanvasElement, { images, headline, footer, speed, onHover }: RingOptions): Ring | null {
  const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    angle: at("uAngle"), width: at("uWidth"), half: at("uHalf"), tilt: at("uTilt"), view: at("uView"),
    back: at("uBack"), fade: at("uFade"), hover: at("uHover"), text: at("uText"), paper: at("uPaper")
  };

  const strip = new Float32Array((SEGMENTS + 1) * 4);
  for (let i = 0; i <= SEGMENTS; i++) strip.set([i / SEGMENTS, 0, i / SEGMENTS, 1], i * 4);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, strip, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const count = images.length;
  const slot = (Math.PI * 2) / count;
  const cardAngle = slot * (1 - GAP);
  const half = (cardAngle * CARD_RATIO) / 2;

  gl.uniform1f(u.width, cardAngle);
  gl.uniform1f(u.half, half);

  const anisotropy = gl.getExtension("EXT_texture_filter_anisotropic");
  let alive = true;
  const cards = images.map(src => {
    const card = { texture: gl.createTexture(), loadedAt: 0, hover: 0 };
    const image = new Image();
    image.onload = () => {
      if (!alive) return;
      gl.bindTexture(gl.TEXTURE_2D, card.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      card.loadedAt = performance.now();
    };
    image.src = src;
    return card;
  });

  let width = 1;
  let height = 1;
  let scale = 1;
  let centerY = 0;
  let tilt = tiltMatrix(0.38, ROLL);

  let spin = 0;
  let velocity = speed;
  let dragging = false;
  let target: number | null = null;
  let pointer: { x: number; y: number } | null = null;
  let hovered: number | null = null;

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    width = Math.max(1, canvas.clientWidth || box.width);
    height = Math.max(1, canvas.clientHeight || box.height);
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const bottom = headline ? headline.getBoundingClientRect().bottom - box.top : 0;
    // Down to the tail of the g, which hangs about a quarter of the type size below the box.
    const type = headline ? parseFloat(getComputedStyle(headline).fontSize) : 0;
    gl.uniform2f(u.text, (height - bottom - type * 0.24) * dpr, (height - bottom - type * 0.02) * dpr);
    const portrait = width < 810;
    // Ring diameter on screen, in px. On phones it runs past both edges.
    const diameter = portrait ? width * 1.45 : Math.min(width * 0.64, height * 0.98);
    scale = (diameter / 2) * (CAMERA / FOCAL) * 0.96;
    centerY = -0.2;
    tilt = tiltMatrix(0.38, ROLL);
    if (portrait && headline && footer) {
      const word = (headline.lastElementChild ?? headline).getBoundingClientRect();
      const x = (word.left + word.right) / 2 - box.left;
      fit(x, bottom - type * OVERLAP, footer.getBoundingClientRect().top - box.top - 20);
    }
  };

  /**
   * Phone layout: tilt and place the ring so its far edge is at `top` (measured
   * at `x`, under the last word of the name) and its near edge at `bottom`.
   */
  const fit = (x: number, top: number, bottom: number) => {
    const edges = () => {
      let far = { x: Infinity, y: 0 };
      let near = -Infinity;
      for (let k = 0; k < 120; k++) {
        const a = (k / 120) * Math.PI * 2;
        if (Math.cos(a) > 0) near = Math.max(near, project(a, -half).y);
        else {
          const p = project(a, half);
          if (Math.abs(p.x - x) < Math.abs(far.x - x)) far = p;
        }
      }
      return { far: far.y, near };
    };
    centerY = 0;
    // More pitch opens the ring up, so it gets taller: bisect for the height we have.
    let [low, high]: readonly number[] = PITCH;
    for (let i = 0; i < 12; i++) {
      const pitch = (low + high) / 2;
      tilt = tiltMatrix(pitch, ROLL);
      const { far, near } = edges();
      if (near - far < bottom - top) low = pitch;
      else high = pitch;
    }
    const { far, near } = edges();
    const grow = Math.min(GROW, Math.max(1, (bottom - top) / (near - far)));
    scale *= grow;
    // Any height still left over is shared between the two ends.
    const placed = edges();
    centerY = (placed.far + placed.near - top - bottom) / height;
  };

  /** Ring point to canvas pixels, matching the vertex shader. */
  const project = (a: number, y: number) => {
    const p = [Math.sin(a), y, Math.cos(a)];
    const [x, yy, z] = [0, 1, 2].map(r => tilt[r] * p[0] + tilt[3 + r] * p[1] + tilt[6 + r] * p[2]);
    const w = CAMERA - z;
    return { x: width / 2 + (x * scale * FOCAL) / w, y: height / 2 - (centerY * height) / 2 - (yy * scale * FOCAL) / w };
  };

  /** Index of the near card under a point, or null. */
  const hit = (px: number, py: number) => {
    for (let i = 0; i < count; i++) {
      const angle = i * slot + spin;
      if (Math.cos(angle) < 0.15) continue;
      const outline = [];
      for (let k = 0; k <= 6; k++) outline.push(project(angle + (k / 6 - 0.5) * cardAngle, half));
      for (let k = 6; k >= 0; k--) outline.push(project(angle + (k / 6 - 0.5) * cardAngle, -half));
      let inside = false;
      for (let a = 0, b = outline.length - 1; a < outline.length; b = a++) {
        const [p, q] = [outline[a], outline[b]];
        if (p.y > py !== q.y > py && px < ((q.x - p.x) * (py - p.y)) / (q.y - p.y) + p.x) inside = !inside;
      }
      if (inside) return i;
    }
    return null;
  };

  const setHovered = (next: number | null) => {
    if (next === hovered) return;
    hovered = next;
    onHover(next);
  };

  const draw = (now: number) => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix3fv(u.tilt, false, tilt);
    gl.uniform4f(u.view, (2 * scale * FOCAL) / width, (2 * scale * FOCAL) / height, 0, centerY);
    gl.enable(gl.CULL_FACE);
    for (const back of [1, 0]) {
      // The strip winds clockwise seen from outside the ring.
      gl.cullFace(back ? gl.FRONT : gl.BACK);
      gl.uniform1f(u.back, back);
      cards.forEach((card, i) => {
        if (!card.loadedAt) return;
        gl.bindTexture(gl.TEXTURE_2D, card.texture);
        gl.uniform1f(u.angle, i * slot + spin);
        gl.uniform1f(u.fade, Math.min(1, (now - card.loadedAt) / 500));
        gl.uniform1f(u.hover, card.hover);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2);
      });
    }
  };

  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (target !== null) {
      const left = target - spin;
      spin += left * (1 - Math.exp(-dt * 6));
      velocity = 0;
    } else if (!dragging) {
      // A flick keeps its momentum, then settles back to the idle speed. Pointing at a card slows it.
      const rest = hovered === null ? speed : speed * 0.15;
      velocity += (rest - velocity) * (1 - Math.exp(-dt * 1.6));
      spin += velocity * dt;
    }
    if (pointer && !dragging) setHovered(hit(pointer.x, pointer.y));
    cards.forEach((card, i) => { card.hover += ((i === hovered ? 1 : 0) - card.hover) * (1 - Math.exp(-dt * 10)); });
    draw(now);
  };
  const play = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
  const pause = () => { cancelAnimationFrame(frame); frame = 0; };

  const paint = () => {
    const hex = getComputedStyle(canvas).getPropertyValue("--hero-bg").trim();
    const rgb = parseInt(hex.slice(1), 16);
    gl.uniform3f(u.paper, (rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255);
  };
  paint();
  const theme = new MutationObserver(paint);
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  if (headline) sizes.observe(headline);
  resize();
  // Nothing runs while the hero is off screen.
  const visible = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()));
  visible.observe(canvas);

  let movedAt = 0;
  return {
    hit,
    dragBy(dx) {
      const now = performance.now();
      const turn = dx / (width < 810 ? width * 0.42 : width * 0.3);
      spin += turn;
      const dt = Math.max(0.008, (now - movedAt) / 1000);
      movedAt = now;
      velocity = velocity * 0.6 + Math.max(-7, Math.min(7, turn / dt)) * 0.4;
    },
    setDragging(on) {
      dragging = on;
      target = null;
      if (on) { velocity = 0; movedAt = performance.now(); setHovered(null); }
      else if (performance.now() - movedAt > 80) velocity = 0;
    },
    setPointer(x, y) { pointer = { x, y }; },
    clearPointer() { pointer = null; setHovered(null); },
    bringToFront(index) {
      const turns = Math.round((spin + index * slot) / (Math.PI * 2));
      target = turns * Math.PI * 2 - index * slot;
    },
    destroy() {
      alive = false;
      pause();
      sizes.disconnect();
      theme.disconnect();
      visible.disconnect();
      cards.forEach(card => gl.deleteTexture(card.texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    }
  };
}
