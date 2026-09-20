import type { HTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "default" | "quiet";

export type ButtonProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode;
  /** With an href it renders a link; without one, a `<button type="button">`. */
  href?: string;
  /** Opens in a new tab with a safe rel. Only meaningful with an href. */
  external?: boolean;
  variant?: ButtonVariant;
};

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4 12L12 4 M6 4h6v6" />
  </svg>
);

/**
 * Filled label with an arrow box that opens on hover and on keyboard focus.
 * The arrow box is outlined, never filled — it reads as a frame around the
 * action rather than a second button.
 *
 * <Button href="https://…" external>LinkedIn</Button>
 */
export default function Button({ href, children, external = false, variant = "default", ...rest }: ButtonProps) {
  const className = `fd-btn${variant === "quiet" ? " fd-btn--quiet" : ""}`;
  const inner = (
    <>
      <span className="fd-btn__label">{children}</span>
      <span className="fd-btn__arrow"><Arrow /></span>
    </>
  );

  if (!href) return <button type="button" className={className} {...rest}>{inner}</button>;

  return (
    <a
      className={className}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : null)}
      {...rest}
    >
      {inner}
    </a>
  );
}
