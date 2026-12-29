/** The way a case study is led in when it opens inside the gallery (components/exhibition/engine/visit.js). */
export type Led = {
  /** One frame of the way in: where the frame on the wall is now, and how far the room, its screen and its words have come. */
  lead: (frame: { x: number; y: number; w: number; h: number }, shown: number, grown: number, said: number) => void;
  arrive: () => void;
};

type Gallery = {
  home: string;
  open: boolean;
  ready: (win: Window, room: Led) => void;
  at: (path: string, title: string) => void;
  leave: (hash: string) => void;
};

/** The gallery around this page, or null when the page was opened on its own. */
export function around(): Gallery | null {
  if (typeof window === "undefined" || window.parent === window) return null;
  try { return (window.parent as Window & { __gallery?: Gallery }).__gallery ?? null; } catch { return null; }
}
