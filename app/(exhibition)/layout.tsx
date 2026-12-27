import type { Viewport } from "next";
import "@/styles/exhibition.css";

export { metadata } from "@/lib/metadata";

/** The gallery fills the whole phone screen; its buttons keep clear of the notch and the home bar. */
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#0b0b0c" };

/**
 * A root layout of its own: the exhibition has no header, footer or theme switch, and brings its own styles.
 * Going between this and app/(site) is a full page load, so the 3D scene always starts fresh.
 */
export default function ExhibitionLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
