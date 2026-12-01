import { useCallback, useSyncExternalStore } from "react";

/**
 * Motyw jasny / ciemny. Wybór ucznia trzymamy lokalnie (localStorage); dopóki nic nie wybrał, bierzemy ustawienie
 * systemu. Atrybut `data-theme` na <html> ustawia już skrypt w index.html (przed pierwszym malowaniem strony),
 * tutaj tylko go czytamy i zmieniamy.
 */
export type Theme = "light" | "dark";

const KEY = "pxxi:theme";
const listeners = new Set<() => void>();
const system = () => (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") as Theme;

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  listeners.forEach((l) => l());
}

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function subscribe(cb: () => void) {
  listeners.add(cb);
  const media = window.matchMedia("(prefers-color-scheme: light)");
  const onSystem = () => {
    if (!stored()) apply(system());
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) apply(stored() ?? system());
  };
  media.addEventListener("change", onSystem);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    media.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme(): [Theme, (next: Theme) => void] {
  const theme = useSyncExternalStore(subscribe, read, () => "dark" as Theme);
  const set = useCallback((next: Theme) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* tryb prywatny – motyw zostaje do końca wizyty */
    }
    // miękkie przenikanie zamiast błysku – tam, gdzie przeglądarka umie (View Transitions) i ruch nie jest ograniczony
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(() => apply(next));
    else apply(next);
  }, []);
  return [theme, set];
}
