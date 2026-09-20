import type { HTMLAttributes, ReactNode } from "react";

export type SplitProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** First column; on top once the columns stack. */
  start: ReactNode;
  /** Second column; underneath once the columns stack. */
  end: ReactNode;
};

/**
 * Two equal columns — typically Prose beside a Figure. They stack below 900px,
 * `start` first, so write the pair in reading order.
 *
 * <Split start={<Prose>…</Prose>} end={<Figure caption="…">…</Figure>} />
 */
export default function Split({ start, end, className, ...rest }: SplitProps) {
  return (
    <div className={className ? `fd-split ${className}` : "fd-split"} {...rest}>
      <div className="fd-split__col">{start}</div>
      <div className="fd-split__col">{end}</div>
    </div>
  );
}
