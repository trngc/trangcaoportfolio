"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { around } from "@/lib/gallery";

/** When a page is open inside the gallery: links back to it close the page, and the address follows the pages inside. */
export default function Embedded() {
  const pathname = usePathname();

  useEffect(() => {
    const gallery = around();
    if (!gallery) return;
    const click = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target || new URL(link.href).pathname.replace(/index\.html$/, "") !== gallery.home.replace(/index\.html$/, "")) return;
      event.preventDefault();
      event.stopPropagation();
      gallery.leave(link.hash);
    };
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") gallery.leave(""); };
    addEventListener("click", click, true);
    addEventListener("keydown", key);
    return () => { removeEventListener("click", click, true); removeEventListener("keydown", key); };
  }, []);

  useEffect(() => {
    // A moment later, when Next has set the title of the new page.
    const timer = setTimeout(() => around()?.at(location.pathname, document.title), 60);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
