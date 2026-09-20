"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type RefObject } from "react";
import { drawMesh, FULL_CROP, MESH, type Rect } from "./lib/mesh";
import { createEdgeBuffer, edgeAt, PROBE_H, PROBE_W, sampleSilhouette } from "./lib/silhouette";
import { FRAMES, useFrameSequence } from "./hooks/useFrameSequence";

const PORTRAIT = "/assets/portrait.jpg";

export type SheetHandle = {
  /** Draw one frame at this pressure, and re-probe the silhouette on the usual cadence. */
  render: (pressure: number) => void;
  /** Painted edge at an angle, in probe pixels. */
  edgeAt: (deg: number) => number;
  /** The readout line: which still is showing, or the mesh's facet count. */
  readout: (pressure: number) => string;
};

export type SheetProps = {
  /** Owned by Hero: the drag hook and the cursor label need it too. */
  stageRef: RefObject<HTMLDivElement | null>;
  handleRef: RefObject<SheetHandle | null>;
};

/**
 * The sheet itself: a canvas that either plays the rendered stills or, without
 * them, warps the photo live. Everything here runs outside React — the only React
 * work is mounting the canvas and wiring the handle Hero drives each frame.
 */
export default function Sheet({ stageRef, handleRef }: SheetProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const srcRef = useRef<HTMLImageElement | null>(null);
  const srcReady = useRef(false);
  const probeRef = useRef<CanvasRenderingContext2D | null>(null);
  const edge = useRef(createEdgeBuffer());
  const frameCount = useRef(0);

  // The padded box the sheet sits in, before the stills' proportions are known.
  // The decode height comes from here, as it did before the sequence existed.
  const paddedBox = useCallback(() => {
    const canvas = canvasRef.current;
    const cw = canvas?.width ?? 0, ch = canvas?.height ?? 0;
    const pad = Math.min(cw, ch) * .04;
    return { cw, ch, pad, w: cw - pad * 2, h: ch - pad * 2 };
  }, []);
  const getHeight = useCallback(() => paddedBox().h, [paddedBox]);
  const frames = useFrameSequence(getHeight);

  // The rectangle the flat sheet fills. The mesh alone stretches the photo across the
  // padded canvas; with stills it takes their proportions, centred.
  const sheetRect = useCallback((): Rect & { pad: number } => {
    const { cw, ch, pad } = paddedBox();
    let { w, h } = paddedBox();
    const { framing, seq } = frames.current;
    if (framing === "frames") {
      const c = FRAMES.crop, src = srcRef.current;
      const a = srcReady.current && src ? (c.w * src.width) / (c.h * src.height)
              : seq ? seq[0].width / seq[0].height : w / h;
      if (w / h > a) w = h * a; else h = w / a;
    }
    return { x: (cw - w) / 2, y: (ch - h) / 2, w, h, pad };
  }, [paddedBox, frames]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    ctxRef.current = canvas.getContext("2d");

    const probe = document.createElement("canvas");
    probe.width = PROBE_W; probe.height = PROBE_H;
    probeRef.current = probe.getContext("2d", { willReadFrequently: true });

    const img = new Image();
    img.onload = () => { srcReady.current = true; };
    img.src = PORTRAIT;
    srcRef.current = img;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => { ro.disconnect(); img.onload = null; };
  }, []);

  useImperativeHandle(handleRef, () => ({
    render(pressure: number) {
      const canvas = canvasRef.current, ctx = ctxRef.current;
      if (!canvas || !ctx) return;
      const state = frames.current;

      // The stills take over only at a flat moment, where they match the mesh exactly.
      if (state.loaded && pressure < .002) { state.seq = state.loaded; state.loaded = null; }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const seq = state.seq;
      if (seq) {
        const r = sheetRect();
        const f = (1 - pressure) * (seq.length - 1);      // 0 = f_001, last = flat
        const i = Math.min(seq.length - 1, Math.floor(f)), t = f - i;
        ctx.drawImage(seq[i], r.x, r.y, r.w, r.h);
        if (t > .002 && i + 1 < seq.length) {             // blend toward the next still
          ctx.globalAlpha = t;
          ctx.drawImage(seq[i + 1], r.x, r.y, r.w, r.h);
          ctx.globalAlpha = 1;
        }
      } else if (srcReady.current && srcRef.current && state.framing) {
        // wait to learn how the sheet is framed before the first mesh frame
        drawMesh(ctx, srcRef.current, {
          cw: canvas.width, ch: canvas.height,
          rect: sheetRect(),
          crop: state.framing === "frames" ? FRAMES.crop : FULL_CROP,
          load: pressure
        });
      }

      if (frameCount.current++ % 3 === 0 && probeRef.current) {
        sampleSilhouette(probeRef.current, canvas, edge.current);
      }
    },
    edgeAt(deg: number) { return edgeAt(edge.current, deg); },
    readout(pressure: number) {
      const seq = frames.current.seq;
      return seq
        ? `${String(Math.round((1 - pressure) * (seq.length - 1)) + 1).padStart(3, "0")}/${seq.length}`
        : String(MESH.cols * MESH.rows * 2);
    }
  }), [frames, sheetRect]);

  return (
    <div className="hero__stage" ref={stageRef}>
      <canvas ref={canvasRef} />
    </div>
  );
}
