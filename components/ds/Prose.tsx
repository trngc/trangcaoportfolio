import type { HTMLAttributes, ReactNode } from "react";

export type ProseProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode };

/**
 * A column of running text for case studies. Capped at `--measure`, because mono
 * at body size gets hard to track past about 58 characters a line.
 *
 * <Prose><p>…</p><p>…</p></Prose>
 */
export default function Prose({ children, className, ...rest }: ProseProps) {
  return <div className={className ? `fd-prose ${className}` : "fd-prose"} {...rest}>{children}</div>;
}
