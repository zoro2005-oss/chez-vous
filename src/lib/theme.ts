import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "nido:theme";
const listeners = new Set<() => void>();
let cache: Theme | null = null;

const canUseDOM = () => typeof window !== "undefined" && typeof document !== "undefined";

function systemTheme(): Theme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function storedTheme(): Theme | null {
  if (!canUseDOM()) return null;
  try {
    const value = localStorage.getItem(KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function getTheme(): Theme {
  if (cache) return cache;
  cache = storedTheme() ?? systemTheme();
  return cache;
}

export function applyTheme(theme: Theme) {
  if (!canUseDOM()) return;
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

export function setTheme(theme: Theme) {
  cache = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the class still updates.
  }
  applyTheme(theme);
  listeners.forEach((listener) => listener());
}

export function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  if (!canUseDOM()) return () => listeners.delete(callback);

  applyTheme(getTheme());

  if (typeof window.matchMedia !== "function") {
    return () => listeners.delete(callback);
  }

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = () => {
    if (storedTheme()) return;
    cache = null;
    applyTheme(getTheme());
    callback();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    applyTheme(getTheme());
    callback();
  };
  media.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    media.removeEventListener("change", onSystemChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "light");
}
