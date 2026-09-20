/**
 * The crumple mesh: the fallback that warps the photo live when the rendered
 * stills are missing. Pure geometry and canvas calls — no React, no DOM lookups.
 */

export type Pt = { x: number; y: number };
export type UV = readonly [number, number];
export type Rect = { x: number; y: number; w: number; h: number };
/** A sub-rectangle of the source photo, as a share of its width and height. */
export type Crop = { x: number; y: number; w: number; h: number };
export type Ball = { cx: number; cy: number; r: number };

export const MESH = {
  cols: 11, rows: 13,
  ball: 0.30,          // size of the crumpled mass
  chaos: 0.17,         // how irregular the creases get
  shade: 0.55
};

export const FULL_CROP: Crop = { x: 0, y: 0, w: 1, h: 1 };

/** Deterministic value noise, so a given grid point creases the same way every frame. */
export const hash = (i: number, j: number, s: number) => {
  const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Elliptical square-to-disc map: the sheet loses its corners as it balls up. */
export const squareToDisc = (nx: number, ny: number): Pt => ({
  x: nx * Math.sqrt(1 - ny * ny / 2),
  y: ny * Math.sqrt(1 - nx * nx / 2)
});

export type MeshOptions = {
  /** Canvas size in device pixels — the mass centres on the canvas, not the sheet. */
  cw: number;
  ch: number;
  /** Where the flat sheet sits on the canvas. */
  rect: Rect;
  /** The part of the photo the sheet shows. */
  crop: Crop;
  /** 0 = flat, 1 = fully crumpled. */
  load: number;
};

/**
 * The photo is a sheet of paper. A grid is laid over it, every cell split into two
 * triangles drawn with its own affine transform, so the real image warps live. As
 * pressure rises the grid is remapped square-to-disc: the sheet loses its corners
 * and reads as a lumpy mass rather than a smaller rectangle.
 */
export function drawMesh(
  ctx: CanvasRenderingContext2D,
  src: CanvasImageSource & { width: number; height: number },
  { cw, ch, rect, crop, load }: MeshOptions
) {
  const e = Math.pow(load, 1.25);                  // holds flat a while, then collapses
  const { x: ox, y: oy, w, h } = rect;
  const cx = cw / 2, cy = ch / 2;
  const C = MESH.cols, R = MESH.rows, gw = w / C, gh = h / R;
  const u0 = crop.x * src.width, v0 = crop.y * src.height;
  const su = crop.w * src.width / C, sv = crop.h * src.height / R;
  const bas = gw * gh / 2;
  const bR = Math.min(cw, ch) * (1 - .08) * MESH.ball;
  const ball: Ball = { cx, cy, r: bR };

  const p: Pt[][] = [];
  for (let j = 0; j <= R; j++) {
    p[j] = [];
    for (let i = 0; i <= C; i++) {
      const fx = ox + i * gw, fy = oy + j * gh;
      const nx = (i / C) * 2 - 1, ny = (j / R) * 2 - 1;
      const { x: dx, y: dy } = squareToDisc(nx, ny);
      const ang = Math.atan2(dy, dx);
      const lump = 1 + .17 * Math.sin(ang * 3 + 1.7) + .11 * Math.sin(ang * 5 - .6) + .07 * Math.sin(ang * 8 + 2.2);
      const bx = cx + dx * bR * lump, by = cy + dy * bR * lump * .95;
      const amp = gw * .45 * load * (1 - e) + bR * MESH.chaos * e;
      p[j][i] = {
        x: fx + (bx - fx) * e + (hash(i, j, 1) - .5) * 2 * amp,
        y: fy + (by - fy) * e + (hash(i, j, 2) - .5) * 2 * amp
      };
    }
  }
  for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
    const a = p[j][i], b = p[j][i + 1], c = p[j + 1][i + 1], d = p[j + 1][i];
    const ua: UV = [u0 + i * su, v0 + j * sv], ub: UV = [u0 + (i + 1) * su, v0 + j * sv],
          uc: UV = [u0 + (i + 1) * su, v0 + (j + 1) * sv], ud: UV = [u0 + i * su, v0 + (j + 1) * sv];
    facet(ctx, src, a, b, c, ua, ub, uc, load, bas, ball);
    facet(ctx, src, a, c, d, ua, uc, ud, load, bas, ball);
  }
}

/** One triangle of the mesh: the image under an affine transform, then its shading. */
export function facet(
  ctx: CanvasRenderingContext2D,
  src: CanvasImageSource,
  P0: Pt, P1: Pt, P2: Pt,
  U0: UV, U1: UV, U2: UV,
  load: number, bas: number, ball: Ball
) {
  const gx = (P0.x + P1.x + P2.x) / 3, gy = (P0.y + P1.y + P2.y) / 3;
  const grow = (q: Pt): Pt => ({ x: gx + (q.x - gx) * 1.02, y: gy + (q.y - gy) * 1.02 });   // hide seams
  const A = grow(P0), B = grow(P1), C2 = grow(P2);
  const tri = () => { ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C2.x, C2.y); ctx.closePath(); };

  ctx.save();
  tri(); ctx.clip();
  const den = (U1[0] - U0[0]) * (U2[1] - U0[1]) - (U2[0] - U0[0]) * (U1[1] - U0[1]);
  if (den) {
    const m11 = ((P1.x - P0.x) * (U2[1] - U0[1]) - (P2.x - P0.x) * (U1[1] - U0[1])) / den;
    const m12 = ((P1.y - P0.y) * (U2[1] - U0[1]) - (P2.y - P0.y) * (U1[1] - U0[1])) / den;
    const m21 = ((P2.x - P0.x) * (U1[0] - U0[0]) - (P1.x - P0.x) * (U2[0] - U0[0])) / den;
    const m22 = ((P2.y - P0.y) * (U1[0] - U0[0]) - (P1.y - P0.y) * (U2[0] - U0[0])) / den;
    ctx.transform(m11, m12, m21, m22, P0.x - m11 * U0[0] - m21 * U0[1], P0.y - m12 * U0[0] - m22 * U0[1]);
    ctx.drawImage(src, 0, 0);
  }
  ctx.restore();

  if (load > .01) {
    const area = Math.abs((P1.x - P0.x) * (P2.y - P0.y) - (P2.x - P0.x) * (P1.y - P0.y)) / 2;
    const comp = Math.max(0, 1 - area / bas);
    const nx = (gx - ball.cx) / ball.r, ny = (gy - ball.cy) / ball.r;
    const lit = Math.max(0, Math.min(1, .5 - .55 * (nx * .7 + ny * .7)));     // key from upper left
    const rim = Math.min(1, (nx * nx + ny * ny) * .55);
    tri();
    ctx.fillStyle = `rgba(0,0,0,${Math.min(.7, (comp * .55 + (1 - lit) * .6 + rim * .35) * MESH.shade * load)})`;
    ctx.fill();
    if (lit > .62) { tri(); ctx.fillStyle = `rgba(255,255,255,${Math.min(.4, (lit - .62) * 1.1 * load)})`; ctx.fill(); }
  }
}
