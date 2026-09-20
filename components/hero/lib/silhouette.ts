/**
 * Silhouette probe. A downsampled copy of the sheet is ray-marched from its centre
 * to find the painted edge, so the callout wires can track the outline instead of
 * guessing at it. Pure: it is handed the contexts it works on.
 */

export const RAYS = 72;
export const PROBE_W = 100;
export const PROBE_H = 118;

export const createEdgeBuffer = () => new Float32Array(RAYS);

/**
 * Walk each ray out from the centre and keep the furthest painted pixel. Anything
 * that is not near-white counts as artwork, so a still's drop shadow counts too.
 */
export function sampleSilhouette(
  pctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
  edge: Float32Array
) {
  if (!source.width || !source.height) return;
  const { width, height } = pctx.canvas;
  pctx.clearRect(0, 0, width, height);
  pctx.drawImage(source, 0, 0, width, height);
  const d = pctx.getImageData(0, 0, width, height).data;
  const cx = width / 2, cy = height / 2, maxR = Math.hypot(cx, cy);
  for (let a = 0; a < RAYS; a++) {
    const th = a / RAYS * Math.PI * 2, dx = Math.cos(th), dy = Math.sin(th);
    let hit = 0;
    for (let r = 2; r < maxR; r += 1) {
      const x = (cx + dx * r) | 0, y = (cy + dy * r) | 0;
      if (x < 0 || y < 0 || x >= width || y >= height) break;
      const i = (y * width + x) * 4;
      if (d[i + 3] > 24 && (d[i] + d[i + 1] + d[i + 2]) / 3 < 246) hit = r;
    }
    edge[a] = hit;
  }
}

/** Furthest edge within a couple of rays of this angle, in probe pixels. */
export function edgeAt(edge: Float32Array, deg: number) {
  const a = ((deg % 360) + 360) % 360 / 360 * RAYS;
  let m = 0;
  for (let k = -2; k <= 2; k++) m = Math.max(m, edge[(Math.round(a) + k + RAYS) % RAYS]);
  return m;
}
