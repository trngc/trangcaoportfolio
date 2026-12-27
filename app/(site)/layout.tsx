import "@fontsource-variable/radio-canada-big";
import "@fontsource-variable/inter";
import "@/styles/tokens.css";
import "@/styles/base.css";
import Cursor from "@/components/site/Cursor";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";

export { metadata } from "@/lib/metadata";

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
