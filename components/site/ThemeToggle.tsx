"use client";

import s from "./ThemeToggle.module.css";

/**
 * The theme lives on <html data-theme>, set before first paint by the script in
 * app/layout.tsx. The knob is drawn from that attribute in CSS, so there is no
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
      <span className={s.knob}>
        <svg className={s.sun} width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <circle cx="14" cy="14" r="7" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="2">
            {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
              <path key={angle} d="M14 2.5v3" transform={`rotate(${angle} 14 14)`} />
            ))}
          </g>
        </svg>
        <svg className={s.moon} width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M19.5 16.5A7 7 0 0 1 11.5 8.5a7 7 0 1 0 8 8Z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}
