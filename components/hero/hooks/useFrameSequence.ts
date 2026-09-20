import { useEffect, useRef, type RefObject } from "react";
import type { Crop } from "../lib/mesh";

export const FRAMES = {
  url: (n: number) => `/frames/f_${String(n).padStart(3, "0")}.jpg`,
  inflight: 6,         // probes running at once
  // The stills are not framed like portrait.jpg: registering the flat still against
  // it gives a uniform 1.704x scale with the sides and bottom trimmed. This is the
  // part of the photo they show, as a share of its width and height. While frames
  // are in play the mesh draws only this part, so the handover lands on the same pixels.
  crop: { x: 0.0749, y: 0, w: 0.8494, h: 0.9570 } satisfies Crop
};

export type FrameImage = ImageBitmap | HTMLImageElement;
/** "frames" once f_001 answers, "mesh" if it 404s. Null until then: nothing draws yet. */
export type Framing = "frames" | "mesh" | null;

export type FrameSequence = {
  framing: Framing;
  /** Every still, decoded, waiting for a flat moment to take over. */
  loaded: FrameImage[] | null;
  /** The stills in use: seq[0] = f_001 (crumpled) … last = flat. */
  seq: FrameImage[] | null;
};

async function decodeFrame(blob: Blob, height: number): Promise<FrameImage> {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob, height > 64 ? { resizeHeight: height, resizeQuality: "high" } : {});
    } catch {}
  }
  const img = new Image();
  img.src = URL.createObjectURL(blob);
  await img.decode();      // decode now, not on the first drag
  return img;
}

/**
 * Probe f_001, f_002 … a few at a time; the first 404 (or failure) ends the
 * sequence and anything that came back past it is dropped. Every still is decoded
 * before any of them is used, so dragging never waits on the network.
 *
 * `getHeight` gives the sheet height in device pixels, so stills decode at the size
 * they are drawn at rather than at full resolution.
 */
export function useFrameSequence(getHeight: () => number): RefObject<FrameSequence> {
  const state = useRef<FrameSequence>({ framing: null, loaded: null, seq: null });

  useEffect(() => {
    const current = state.current;
    let cancelled = false;
    const got: FrameImage[] = [];

    (async () => {
      let end = Infinity, next = 1;
      const height = Math.round(getHeight());
      const worker = async () => {
        while (next < end && !cancelled) {
          const n = next++;
          let frame: FrameImage | null = null;
          try {
            const res = await fetch(FRAMES.url(n));
            if (n === 1) current.framing = res.ok ? "frames" : "mesh";
            if (res.ok) frame = await decodeFrame(await res.blob(), height);
          } catch {
            if (n === 1) current.framing = "mesh";
          }
          if (frame) got[n - 1] = frame; else end = Math.min(end, n);
        }
      };
      // f_001 goes alone, so a missing folder costs a single 404
      end = 2;
      await worker();
      end = got[0] ? Infinity : 1;
      await Promise.all(Array.from({ length: FRAMES.inflight }, worker));
      if (cancelled) return;
      const frames = got.slice(0, end - 1);
      if (frames.length > 1) current.loaded = frames;
      else current.framing = "mesh";
    })();

    return () => {
      cancelled = true;
      for (const f of [...got, ...(current.seq ?? [])]) {
        if (typeof ImageBitmap !== "undefined" && f instanceof ImageBitmap) f.close();
        else if (f instanceof HTMLImageElement && f.src.startsWith("blob:")) URL.revokeObjectURL(f.src);
      }
      current.loaded = null;
      current.seq = null;
    };
  }, [getHeight]);

  return state;
}
