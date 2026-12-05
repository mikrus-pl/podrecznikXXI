import { useCallback, useSyncExternalStore } from "react";

/** Postęp ucznia trzymamy lokalnie (localStorage) – bez kont i bez wysyłania danych. */
const KEY = "pxxi:progress:v1";
const LAST_KEY = "pxxi:last-lesson:v1";
type Progress = Record<string, number>; // "<textbookId>/<lessonId>" → timestamp ukończenia

export interface LastLesson {
  textbookId: string;
  lessonId: string;
  title: string;
  bookLabel: string;
  href: string;
  at: number;
}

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
  const totalDone = Object.keys(progress).length;
  return { isDone, toggle, countDone, totalDone };
}

/* ───── ostatnio otwierana lekcja (lokalnie, bez konta) ───── */

const lastListeners = new Set<() => void>();
let lastCache: LastLesson | null | undefined;

function readLast(): LastLesson | null {
  if (lastCache !== undefined) return lastCache;
  try {
    const raw = localStorage.getItem(LAST_KEY);
    lastCache = raw ? (JSON.parse(raw) as LastLesson) : null;
  } catch {
    lastCache = null;
  }
  return lastCache;
}

export function recordLastLesson(entry: Omit<LastLesson, "at">) {
  const next: LastLesson = { ...entry, at: Date.now() };
  lastCache = next;
  try {
    localStorage.setItem(LAST_KEY, JSON.stringify(next));
  } catch {
    /* tryb prywatny / brak miejsca */
  }
  lastListeners.forEach((l) => l());
}

export function clearLastLesson() {
  lastCache = null;
  try {
    localStorage.removeItem(LAST_KEY);
  } catch {
    /* tryb prywatny */
  }
  lastListeners.forEach((l) => l());
}

function subscribeLast(cb: () => void) {
  lastListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === LAST_KEY) {
      lastCache = undefined;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    lastListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLastLesson(): LastLesson | null {
  return useSyncExternalStore(subscribeLast, readLast, () => null);
}
