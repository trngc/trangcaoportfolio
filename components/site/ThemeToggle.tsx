"use client";

import s from "./ThemeToggle.module.css";

/**
 * The theme lives on <html data-theme>, set before first paint by the script in
 * app/layout.tsx. CSS picks the sun or the moon from that attribute, so there is no
 * React state to fall out of sync during hydration.
 */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* private mode: keep it for this page only */ }
  };

  return (
    <button type="button" className={s.toggle} onClick={toggle} aria-label="Switch between light and dark theme">
      <svg className={s.sun} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.25" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
          <path key={angle} d="M12 2.75v2" transform={`rotate(${angle} 12 12)`} />
        ))}
      </svg>
      <svg className={s.moon} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8.25 8.25 0 0 1 9.5 4a8.25 8.25 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
