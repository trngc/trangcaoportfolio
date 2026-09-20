import type { HTMLAttributes, ReactNode } from "react";

export type TagProps = HTMLAttributes<HTMLSpanElement> & { children: ReactNode };

/**
 * Small outlined label. Use it for state that is true right now — the mode a
 * page is in, a status — not as a heading above other content.
 *
 * <Tag>Under load</Tag>
 */
export default function Tag({ children, ...rest }: TagProps) {
  return <span className="fd-tag" {...rest}>{children}</span>;
}
