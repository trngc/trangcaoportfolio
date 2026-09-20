"use client";

import { useImperativeHandle, useRef, type RefObject } from "react";
import { PROBE_W } from "./lib/silhouette";
import { wire, wireRadius } from "./lib/wires";
import type { Anchor, CalloutMap } from "./hooks/useCalloutStack";

/** Wires leave the mass along a ray from its centre. deg: 0 = right, 90 = down. */
export type AnchorSpec = { id: Anchor; deg: number; gap: number };

export type WireLayerHandle = {
  /** Redraw from the current silhouette and callout positions. Called every frame. */
  update: (edgeAt: (deg: number) => number) => void;
};

export type WireLayerProps = {
  anchors: readonly AnchorSpec[];
  callouts: CalloutMap;
  stageRef: RefObject<HTMLElement | null>;
  handleRef: RefObject<WireLayerHandle | null>;
};

/**
 * The annotation wires. React owns one path and one node per anchor; the animation
 * loop only sets their attributes, so nothing re-renders at frame rate.
 */
export default function WireLayer({ anchors, callouts, stageRef, handleRef }: WireLayerProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const paths = useRef(new Map<Anchor, SVGPathElement | null>());
  const nodes = useRef(new Map<Anchor, SVGRectElement | null>());

  useImperativeHandle(handleRef, () => ({
    update(edgeAt) {
      const svg = svgRef.current, stage = stageRef.current;
      if (!svg || !stage) return;
      const hideAll = innerWidth < 900;
      const origin = svg.getBoundingClientRect();
      const sb = stage.getBoundingClientRect();
      const cx = sb.left - origin.left + sb.width / 2;
      const cy = sb.top - origin.top + sb.height / 2;
      const scale = sb.width / PROBE_W;

      for (const a of anchors) {
        const path = paths.current.get(a.id), node = nodes.current.get(a.id);
        const el = callouts.current.get(a.id);
        if (!path || !node) continue;
        const shown = !hideAll && !!el && el.offsetParent !== null && getComputedStyle(el).visibility !== "hidden";
        path.setAttribute("visibility", shown ? "visible" : "hidden");
        node.setAttribute("visibility", shown ? "visible" : "hidden");
        if (!shown || !el) continue;

        const b = el.getBoundingClientRect();
        const w = wire(cx, cy, a.deg, wireRadius(edgeAt(a.deg), scale, sb.width, a.gap), {
          left: b.left - origin.left,
          right: b.right - origin.left,
          top: b.top - origin.top,
          height: b.height
        });
        path.setAttribute("d", w.d);
        node.setAttribute("x", String(w.node.x - 3));
        node.setAttribute("y", String(w.node.y - 3));
      }
    }
  }), [anchors, callouts, stageRef]);

  return (
    <svg className="hero__wires" ref={svgRef} aria-hidden="true">
      {anchors.map(a => (
        <g key={a.id}>
          <path ref={el => { paths.current.set(a.id, el); }} visibility="hidden" />
          <rect
            ref={el => { nodes.current.set(a.id, el); }}
            className="hero__node" width="6" height="6" visibility="hidden"
          />
        </g>
      ))}
    </svg>
  );
}
