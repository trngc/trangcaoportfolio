import type { HTMLAttributes, ReactNode } from "react";

export type PanelProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  /** Label on the head bar. Leave it out for a plain box. */
  title?: ReactNode;
  children: ReactNode;
  /** Rendered after the box, outside its border — a row of Buttons, say. */
  footer?: ReactNode;
};

/**
 * Titled box for a paragraph that needs a frame — a short bio, a note, a
 * status block. The head is a separate bar so the title reads as a label on
 * the box rather than a heading inside it.
 *
 * <Panel title="Based in Canada">…</Panel>
 */
export default function Panel({ title, children, footer, ...rest }: PanelProps) {
  return (
    <section className="fd-panel" {...rest}>
      {title && <div className="fd-panel__head">{title}</div>}
      <div className="fd-panel__body">{children}</div>
      {footer}
    </section>
  );
}
