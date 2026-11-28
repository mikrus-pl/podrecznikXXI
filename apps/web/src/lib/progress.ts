import { useCallback, useSyncExternalStore } from "react";

/** Postęp ucznia trzymamy lokalnie (localStorage) – bez kont i bez wysyłania danych. */
const KEY = "pxxi:progress:v1";
type Progress = Record<string, number>; // "<textbookId>/<lessonId>" → timestamp ukończenia

const listeners = new Set<() => void>();
let cache: Progress | null = null;

function read(): Progress {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Progress;
  } catch {
    cache = {};
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* tryb prywatny / brak miejsca */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => ({}) as Progress);
  const isDone = useCallback((tb: string, lesson: string) => Boolean(progress[`${tb}/${lesson}`]), [progress]);
  const toggle = useCallback((tb: string, lesson: string) => {
    const k = `${tb}/${lesson}`;
    const next = { ...read() };
    if (next[k]) delete next[k];
    else next[k] = Date.now();
    write(next);
  }, []);
  const countDone = useCallback(
    (tb: string) => Object.keys(progress).filter((k) => k.startsWith(`${tb}/`)).length,
    [progress],
  );
  return { isDone, toggle, countDone };
}
