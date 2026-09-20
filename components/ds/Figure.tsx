import type { HTMLAttributes, ReactNode } from "react";

export type FigureProps = HTMLAttributes<HTMLElement> & {
  /** The media: an image, a video, an embed. It fills the figure's width. */
  children: ReactNode;
  /** Mono caption under the media. Say what the reader is looking at, not what it is. */
  caption?: ReactNode;
};

/**
 * Media with a caption, set like a plate in a technical drawing: the caption is
 * small, muted and sits directly under the frame.
 *
 * <Figure caption="Fig. 2 — the flat state before any pressure">
 *   <img src="…" alt="…" />
 * </Figure>
 */
export default function Figure({ children, caption, className, ...rest }: FigureProps) {
  return (
    <figure className={className ? `fd-figure ${className}` : "fd-figure"} {...rest}>
      <div className="fd-figure__media">{children}</div>
      {caption && <figcaption className="fd-figure__caption">{caption}</figcaption>}
    </figure>
  );
}
