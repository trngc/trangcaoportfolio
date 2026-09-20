/**
 * Wire geometry. A wire leaves the mass along a ray from its centre, turns once,
 * and runs into the side of its callout. Pure: plain numbers in, numbers out.
 */

export type WireBox = { left: number; right: number; top: number; height: number };

export type Wire = {
  /** The `d` attribute for the wire path. */
  d: string;
  /** Where the node square sits — the end that touches the artwork. */
  node: { x: number; y: number };
};

/**
 * How far from the centre the wire starts: outside the measured silhouette, never
 * closer than a floor so a small mass still reads, plus the callout's own clearance.
 */
export function wireRadius(edgeProbePx: number, scale: number, stageWidth: number, gap: number) {
  return Math.max(edgeProbePx * scale, stageWidth * .18) + gap;
}

/** The wire from the mass at `deg` to the near edge of `box`, in layer coordinates. */
export function wire(cx: number, cy: number, deg: number, radius: number, box: WireBox): Wire {
  const th = deg * Math.PI / 180, dx = Math.cos(th), dy = Math.sin(th);
  const ax = cx + dx * radius, ay = cy + dy * radius;
  const toRight = box.left > ax;
  const bx = toRight ? box.left - 8 : box.right + 8;
  const by = box.top + Math.min(box.height / 2, 20);
  const s = toRight ? 1 : -1;
  return {
    d: `M${ax} ${ay} L${ax + dx * 26} ${ay + dy * 26} L${bx - s * 26} ${by} H${bx}`,
    node: { x: ax, y: ay }
  };
}
