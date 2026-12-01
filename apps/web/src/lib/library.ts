import type { Level, MapCell, MapResponse, MapTextbookRef, MapVersion, SchoolId } from "@podrecznik/shared";

/**
 * Wejście do nauki od strony ucznia: klasa → przedmioty tej klasy → zakres (podstawa / rozszerzenie).
 * Uczeń nie wybiera wersji podstawy programowej – dla każdej szkoły bierzemy tę, w której projekt ma najwięcej lekcji.
 */

export interface ClassRef {
  school: SchoolId;
  grade: number;
}

export interface ClassInfo extends ClassRef {
  /** przedmioty, które w tej klasie mają lekcje */
  subjects: number;
  lessons: number;
}

export interface SchoolClasses {
  school: SchoolId;
  name: string;
  version: MapVersion;
  classes: ClassInfo[];
}

/** Przedmiot na półce klasy: podręczniki z lekcjami (po jednym na zakres) i zakresy przewidziane w podstawie. */
export interface ShelfBook {
  subjectId: string;
  name: string;
  /** zakresy z podstawy programowej dla tej klasy (np. podstawowy i rozszerzony), w kolejności do pokazania */
  levels: (Level | null)[];
  textbooks: MapTextbookRef[];
}

const LEVEL_ORDER: (Level | null)[] = [null, "podstawowy", "rozszerzony"];
const byLevel = (a: Level | null, b: Level | null) => LEVEL_ORDER.indexOf(a) - LEVEL_ORDER.indexOf(b);
const withLessons = (c: MapCell) => c.status === "lekcje" && !c.outOfScope;

function lessonsIn(version: MapVersion, school: SchoolId): number {
  const s = version.schools.find((x) => x.school === school);
  if (!s) return 0;
  return s.rows.filter((r) => !r.outOfScope).reduce((n, r) => n + r.cells.filter(withLessons).reduce((m, c) => m + c.lessonsWithContent, 0), 0);
}

/** Szkoły i klasy, w których są już lekcje. */
export function listClasses(map: MapResponse | undefined): SchoolClasses[] {
  if (!map) return [];
  const out: SchoolClasses[] = [];
  for (const school of ["sp", "lo"] as SchoolId[]) {
    // przy remisie wygrywa nowsza podstawa (wersje przychodzą od najstarszej)
    const version = [...map.versions].reverse().reduce<MapVersion | null>((best, v) => (!best || lessonsIn(v, school) > lessonsIn(best, school) ? v : best), null);
    const data = version?.schools.find((x) => x.school === school);
    if (!version || !data) continue;
    const rows = data.rows.filter((r) => !r.outOfScope);
    const classes = data.grades
      .map((grade) => {
        const cells = rows.flatMap((r) => r.cells.filter((c) => c.grade === grade && withLessons(c)));
        return { school, grade, subjects: cells.length, lessons: cells.reduce((n, c) => n + c.lessonsWithContent, 0) };
      })
      .filter((c) => c.subjects > 0);
    if (classes.length > 0) out.push({ school, name: data.name, version, classes });
  }
  return out;
}

/** Półka klasy: przedmioty z lekcjami i (osobno) nazwy przedmiotów, które są dopiero w przygotowaniu. */
export function shelfOf(schools: SchoolClasses[], ref: ClassRef): { ready: ShelfBook[]; upcoming: { subjectId: string; name: string }[] } {
  const data = schools.find((s) => s.school === ref.school)?.version.schools.find((x) => x.school === ref.school);
  const ready: ShelfBook[] = [];
  const upcoming: { subjectId: string; name: string }[] = [];
  for (const row of data?.rows ?? []) {
    if (row.outOfScope) continue;
    const cell = row.cells.find((c) => c.grade === ref.grade);
    if (!cell || cell.outOfScope) continue;
    const textbooks = cell.textbooks.filter((t) => t.lessonsWithContent > 0).sort((a, b) => byLevel(a.level, b.level));
    if (textbooks.length === 0) {
      upcoming.push({ subjectId: row.subjectId, name: row.name });
      continue;
    }
    const levels = [...new Set([...cell.levels, ...textbooks.map((t) => t.level)])].sort(byLevel);
    ready.push({ subjectId: row.subjectId, name: row.name, levels, textbooks });
  }
  return { ready, upcoming };
}

/** Zakresy przedmiotu w danej klasie i podstawie – do przełącznika w spisie tematów. */
export function levelsOf(map: MapResponse | undefined, p: { versionId: string; school: SchoolId; grade: number; subjectId: string }) {
  const cell = map?.versions
    .find((v) => v.versionId === p.versionId)
    ?.schools.find((s) => s.school === p.school)
    ?.rows.find((r) => r.subjectId === p.subjectId)
    ?.cells.find((c) => c.grade === p.grade);
  if (!cell) return [];
  const levels = [...new Set([...cell.levels, ...cell.textbooks.map((t) => t.level)])].filter((l): l is Level => l !== null).sort(byLevel);
  return levels.map((level) => ({ level, textbook: cell.textbooks.find((t) => t.level === level && t.lessonsWithContent > 0) ?? null }));
}

export const LEVEL_SHORT: Record<Level, string> = { podstawowy: "Podstawa", rozszerzony: "Rozszerzenie" };

/* ───── zapamiętana klasa ucznia (lokalnie, bez konta) ───── */

const CLASS_KEY = "pxxi:klasa";

export function rememberClass(ref: ClassRef) {
  try {
    localStorage.setItem(CLASS_KEY, `${ref.school}-${ref.grade}`);
  } catch {
    /* tryb prywatny – wybór zostaje do końca wizyty */
  }
}

export function rememberedClass(): ClassRef | null {
  try {
    const m = /^(sp|lo)-(\d)$/.exec(localStorage.getItem(CLASS_KEY) ?? "");
    return m ? { school: m[1] as SchoolId, grade: Number(m[2]) } : null;
  } catch {
    return null;
  }
}

export const classHref = (ref: ClassRef | null) => (ref ? `/podreczniki/${ref.school}/${ref.grade}` : "/podreczniki");
