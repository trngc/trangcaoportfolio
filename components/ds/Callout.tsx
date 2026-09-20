import type { HTMLAttributes, ReactNode } from "react";

export type CalloutAlign = "start" | "end";

export type CalloutProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  boxed?: boolean;
  align?: CalloutAlign;
};

export type CalloutKeyProps = { children: ReactNode };

/**
 * A short block of annotation text. Two or three lines is the working limit —
 * past that it stops reading as a note on a drawing and starts being a
 * paragraph, which belongs in a Panel instead.
 *
 * <Callout align="end">Every project starts flat.</Callout>
 * <Callout boxed>…</Callout>
 */
export default function Callout({ children, boxed = false, align = "start", ...rest }: CalloutProps) {
  const cls = [
    "fd-callout",
    boxed ? "fd-callout--boxed" : "",
    align === "end" ? "fd-callout--end" : ""
  ].filter(Boolean).join(" ");
  return <div className={cls} {...rest}>{children}</div>;
}

/** Muted lead-in inside a Callout, for key/value readouts. */
export function CalloutKey({ children }: CalloutKeyProps) {
  return <span className="fd-callout__key">{children}</span>;
}
