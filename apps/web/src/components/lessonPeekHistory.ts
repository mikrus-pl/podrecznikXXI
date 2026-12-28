import type { PeekTarget } from "./LessonPeekContext";

// Router przechowuje tylko opis jednej wizyty. Pola formularzy, quizy i sceny
// pozostają w React i nie są serializowane w historii przeglądarki.
export interface PeekEntry {
  rootKey: string;
  depth: number;
  target: PeekTarget;
}

export interface PeekVisit extends PeekEntry {
  key: string;
}

export function nextPeekEntry(current: PeekEntry | null, locationKey: string, target: PeekTarget): PeekEntry {
  return {
    rootKey: current?.rootKey ?? locationKey,
    depth: (current?.depth ?? 0) + 1,
    target,
  };
}

// Ten sam temat można otworzyć kilka razy. Tożsamość ma wpis historii,
// nie adres lekcji. Po cofnięciu zachowujemy też stan dla „Dalej”.
export function visitedPages(pages: PeekVisit[], visit: PeekVisit): PeekVisit[] {
  if (pages.some((page) => page.key === visit.key)) return pages;
  const parents = pages.filter((page) => page.rootKey === visit.rootKey && page.depth < visit.depth);
  return [...parents, visit];
}
