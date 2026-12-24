import type { Metadata } from "next";
import "@fontsource-variable/radio-canada-big";
import "@fontsource-variable/inter";
import "@/styles/tokens.css";
import "@/styles/base.css";
import Cursor from "@/components/site/Cursor";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";

export const metadata: Metadata = {
  title: { default: "Trang Cao — Product Designer", template: "%s — Trang Cao" },
  description: "Product Designer for AI startups, and next-gen brands / Design Content Creator.",
  // The Tc mark on its own: black on light tab bars, white on dark ones.
  icons: {
    icon: [
      { url: "/icons/tc-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/icons/tc-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" }
    ],
    apple: "/apple-icon.png"
  }
};

/** Runs before first paint: saved choice first, then the system setting. */
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Cursor />
      </body>
    </html>
  );
}
