import "@fontsource-variable/radio-canada-big";
import "@fontsource-variable/inter";
import "@/styles/tokens.css";
import "@/styles/base.css";
import Cursor from "@/components/site/Cursor";
import Embedded from "@/components/site/Embedded";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";

export { metadata } from "@/lib/metadata";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Cursor />
        <Embedded />
      </body>
    </html>
  );
}
