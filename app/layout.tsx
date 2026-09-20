import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/system.css";
import "@/styles/additions.css";
import "@/styles/site.css";
import { TopBar } from "@/components/ds";
import StickyHeader from "@/components/site/StickyHeader";

export const metadata: Metadata = {
  title: { default: "Trang Cao — Product Designer", template: "%s — Trang Cao" },
  description: "Product Designer for startups, non-profit organizations and next-gen brands. Design Content Creator."
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <StickyHeader>
          <TopBar brand="TRANG CAO" place="MONTREAL" timeZone="America/Toronto" />
        </StickyHeader>
        <main className="site-main">{children}</main>
      </body>
    </html>
  );
}
