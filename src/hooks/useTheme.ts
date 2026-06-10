import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

/**
 * Theme store backed by the `theme-dark` / `theme-light` class on <html>
 * (set pre-paint by the inline script in index.html). Uses an external store
 * so any number of toggles stay in sync. Persists the choice to localStorage.
 */
const listeners = new Set<() => void>();

function getSnapshot(): Theme {
  return typeof document !== "undefined" &&
    document.documentElement.classList.contains("theme-light")
    ? "light"
    : "dark";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("theme-light", theme === "light");
  root.classList.toggle("theme-dark", theme === "dark");
  root.style.colorScheme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* private mode — ignore */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#EDF1FB" : "#08061C");
  listeners.forEach((l) => l());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "dark" as Theme);
  const toggle = () => setTheme(theme === "light" ? "dark" : "light");
  return { theme, toggle };
}
