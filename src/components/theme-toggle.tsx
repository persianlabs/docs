"use client";

import { Contrast } from "@/icons/contrast";
import { IconButton } from "@/primitives/IconButton";

function suppressThemeTransitions() {
  const style = document.createElement("style");
  style.textContent =
    "*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important }";
  document.head.appendChild(style);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => style.remove());
  });
}

/** Flips the light/dark color-scheme and persists the choice. */
export function ThemeToggle() {
  const handleToggle = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    suppressThemeTransitions();
    root.classList.toggle("dark", nextDark);
    root.style.colorScheme = nextDark ? "dark" : "light";
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Storage can be unavailable (private mode); the theme still flips for this page.
    }
  };

  return (
    <IconButton aria-label="تغییر تم روشن و تاریک" title="تغییر تم" onClick={handleToggle}>
      <Contrast size={18} />
    </IconButton>
  );
}
