import type { ImplementationResponse, Level, MapCell, MapResponse, MapTextbookRef, MapVersion, SchoolId } from "@podrecznik/shared";
import { useMemo, useSyncExternalStore } from "react";
import { useImplementation, useProjectMap } from "./api";
import { currentSchoolYear } from "./labels";

/**
 * Wejście do nauki od strony ucznia: klasa → przedmioty tej klasy → zakres (podstawa / rozszerzenie).
 * Podstawę programową wybieramy za ucznia: tę, która w bieżącym roku szkolnym obowiązuje jego klasę. Reformy wchodzą
 * rocznikami, więc sąsiednie klasy mogą uczyć się według różnych podstaw (2026/27: klasa IV – nowa, klasy V–VIII –
 * dotychczasowa). Gdy klasa ma lekcje także do innej podstawy (np. nowej, która obejmie ją za rok), półka pozwala
 * się na nią przełączyć.
 */

export interface ClassRef {
  school: SchoolId;
  grade: number;
}

/** Podstawa programowa, do której klasa ma lekcje. */
export interface ClassVersion {
  versionId: string;
  shortName: string;
  /** obowiązuje tę klasę w bieżącym roku szkolnym */
  inForce: boolean;
  /** rok szkolny, od którego ta podstawa obejmie tę klasę (gdy jeszcze jej nie obowiązuje), np. "2027/2028" */
  since: string | null;
  /** podstawa jest dopiero projektem – nie ma jeszcze rozporządzenia */
  draft: boolean;
  /** przedmioty, które w tej klasie mają lekcje */
  subjects: number;
  lessons: number;
}

export interface ClassInfo extends ClassRef {
  /** podstawy z lekcjami dla tej klasy; pierwsza jest domyślna (obowiązująca w tym roku szkolnym, jeśli ma lekcje) */
  versions: ClassVersion[];
  /** liczby dla podstawy domyślnej */
  subjects: number;
  lessons: number;
}

export interface SchoolClasses {
  school: SchoolId;
  name: string;
  /** bieżący rok szkolny, np. "2026/2027" */
  year: string;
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
const schoolOf = (v: MapVersion, school: SchoolId) => v.schools.find((x) => x.school === school);

/** "2027/2028" → "2027/28" */
export const shortYear = (y: string) => y.replace(/^(\d{4})\/\d{2}(\d{2})$/, "$1/$2");

/** Szkoły i klasy, w których są już lekcje – z podstawą obowiązującą klasę w roku szkolnym `year`. */
export function listClasses(map: MapResponse | undefined, impl: ImplementationResponse | undefined, year = currentSchoolYear()): SchoolClasses[] {
  if (!map) return [];
  const later = (impl?.schoolYears ?? []).filter((y) => y > year).sort();
  const versionFor = (y: string, school: SchoolId, grade: number) => impl?.matrix?.[y]?.[school]?.[String(grade)];
  const out: SchoolClasses[] = [];
  for (const school of ["sp", "lo"] as SchoolId[]) {
    // wersje przychodzą od najstarszej; przy równych szansach wygrywa nowsza
    const sources = [...map.versions].reverse().flatMap((v) => {
      const data = schoolOf(v, school);
      return data ? [{ v, data }] : [];
    });
    const grades = [...new Set(sources.flatMap((s) => s.data.grades))].sort((a, b) => a - b);
    const classes: ClassInfo[] = [];
    for (const grade of grades) {
      const versions: ClassVersion[] = [];
      for (const { v, data } of sources) {
        const cells = data.rows.filter((r) => !r.outOfScope).flatMap((r) => r.cells.filter((c) => c.grade === grade && withLessons(c)));
        if (cells.length === 0) continue;
        const inForce = versionFor(year, school, grade) === v.versionId;
        versions.push({
          versionId: v.versionId,
          shortName: v.shortName,
          inForce,
          since: inForce ? null : (later.find((y) => versionFor(y, school, grade) === v.versionId) ?? null),
          draft: v.status === "projekt",
          subjects: cells.length,
          lessons: cells.reduce((n, c) => n + c.lessonsWithContent, 0),
        });
      }
      if (versions.length === 0) continue;
      // obowiązująca → nadchodzące (od najbliższej) → pozostałe (więcej lekcji wyżej)
      const rank = (x: ClassVersion) => (x.inForce ? 0 : x.since ? 1 : 2);
      versions.sort((a, b) => rank(a) - rank(b) || (a.since ?? "").localeCompare(b.since ?? "") || b.lessons - a.lessons);
      classes.push({ school, grade, versions, subjects: versions[0]!.subjects, lessons: versions[0]!.lessons });
    }
    if (classes.length > 0) out.push({ school, name: sources[0]!.data.name, year, classes });
  }
  return out;
}

/** Klasy z lekcjami i ich podstawy programowe – z mapy projektu i harmonogramu wdrażania podstaw. */
export function useClasses() {
  const map = useProjectMap();
  const impl = useImplementation();
  const schools = useMemo(() => listClasses(map.data, impl.data), [map.data, impl.data]);
  return { schools, map: map.data, loading: map.isLoading || impl.isLoading };
}

/** Klasa z listy (albo nic, gdy nie ma w niej lekcji). */
export const findClass = (schools: SchoolClasses[], ref: ClassRef | null) =>
  ref ? schools.find((s) => s.school === ref.school)?.classes.find((c) => c.grade === ref.grade) : undefined;

/** Krótka nazwa podstawy z punktu widzenia klasy: obecna (obowiązuje w tym roku), nowa (od roku…) albo nazwa z katalogu. */
export function versionWord(v: ClassVersion): string {
  if (v.inForce) return "Obecna";
  if (v.since) return v.draft ? "Nowa (projekt)" : "Nowa";
  return v.shortName;
}

/** Półka klasy w danej podstawie: przedmioty z lekcjami i (osobno) nazwy przedmiotów, które są dopiero w przygotowaniu. */
export function shelfOf(map: MapResponse | undefined, ref: ClassRef, versionId: string | undefined): { ready: ShelfBook[]; upcoming: { subjectId: string; name: string }[] } {
  const version = map?.versions.find((v) => v.versionId === versionId);
  const data = version && schoolOf(version, ref.school);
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

/** Podręcznik tego samego przedmiotu i klasy w innej podstawie (ten sam zakres, a gdy go nie ma – pierwszy z lekcjami). */
export function textbookIn(map: MapResponse | undefined, p: { versionId: string; school: SchoolId; grade: number; subjectId: string; level: Level | null }): MapTextbookRef | null {
  const version = map?.versions.find((v) => v.versionId === p.versionId);
  const cell = version && schoolOf(version, p.school)?.rows.find((r) => r.subjectId === p.subjectId)?.cells.find((c) => c.grade === p.grade);
  const books = (cell?.textbooks ?? []).filter((t) => t.lessonsWithContent > 0).sort((a, b) => byLevel(a.level, b.level));
  return books.find((t) => t.level === p.level) ?? books[0] ?? null;
}

/* ───── mapa pokrycia: co jest gotowe dla uczniów w tym roku szkolnym ───── */

export interface CoverageRow {
  subjectId: string;
  name: string;
  /** szkoła podstawowa: jeden wiersz; liceum: po wierszu na zakres */
  lines: { level: Level | null; cells: ({ cell: MapCell; versionId: string } | null)[] }[];
}

export type CoverageBasis = "current" | "next";

export interface CoverageView {
  school: SchoolId;
  basis: CoverageBasis;
  year: string;
  /** klasy z lekcjami – każda z podstawą, z której pochodzą jej podręczniki */
  grades: { grade: number; versionId: string }[];
  /** przedmioty, które mają lekcje choć w jednej klasie */
  rows: CoverageRow[];
  /** przedmioty z planu projektu, które nie mają jeszcze żadnej lekcji */
  planned: number;
  books: number;
  lessons: number;
  /** lekcje ze sceną interaktywną */
  scenes: number;
  /** klasy pogrupowane według podstawy, od najnowszej – do zdania objaśniającego mapę */
  byVersion: { versionId: string; grades: number[] }[];
  /** któraś klasa ma lekcje także do innej podstawy (np. nowej, która obejmie ją później) */
  hasOther: boolean;
  /** najwcześniejszy rok wejścia nowej podstawy dla tej szkoły (np. "2027/2028"), jeśli jest */
  nextSince: string | null;
  /** czy nowa podstawa dla tej szkoły jest projektem */
  nextDraft: boolean;
}

/** Mapa szkoły złożona z podręczników bieżącej („current”) albo nowej („next”) podstawy programowej. */
export function coverageOf(map: MapResponse | undefined, schools: SchoolClasses[], school: SchoolId, basis: CoverageBasis = "current"): CoverageView | null {
  const sc = schools.find((s) => s.school === school);
  if (!map || !sc) return null;
  const pickVersion = (c: ClassInfo) => {
    if (basis === "next") return c.versions.find((v) => !v.inForce && v.since) ?? c.versions[0]!;
    return c.versions[0]!;
  };
  const grades = sc.classes.map((c) => ({ grade: c.grade, versionId: pickVersion(c).versionId }));
  const nextVersions = sc.classes.map((c) => c.versions.find((v) => !v.inForce && v.since)).filter((v): v is ClassVersion => Boolean(v));
  const nextSince = nextVersions.map((v) => v.since!).sort()[0] ?? null;
  const nextDraft = nextVersions.some((v) => v.draft);
  const subjects = new Map<string, { name: string; ready: boolean; cells: Map<number, { cell: MapCell; versionId: string }> }>();
  let books = 0;
  let lessons = 0;
  let scenes = 0;
  for (const { grade, versionId } of grades) {
    const version = map.versions.find((v) => v.versionId === versionId);
    for (const row of (version && schoolOf(version, school)?.rows) ?? []) {
      if (row.outOfScope) continue;
      const s = subjects.get(row.subjectId) ?? { name: row.name, ready: false, cells: new Map() };
      subjects.set(row.subjectId, s);
      const cell = row.cells.find((c) => c.grade === grade && !c.outOfScope);
      if (!cell) continue;
      s.cells.set(grade, { cell, versionId });
      if (!withLessons(cell)) continue;
      s.ready = true;
      for (const t of cell.textbooks)
        if (t.lessonsWithContent > 0) {
          books++;
          lessons += t.lessonsWithContent;
          scenes += t.lessonsWithScene;
        }
    }
  }
  const ready = [...subjects].filter(([, s]) => s.ready);
  const rows = ready.map(([subjectId, s]): CoverageRow => {
    const offered = (level: Level | null) => [...s.cells.values()].some((x) => x.cell.levels.includes(level));
    const levels: (Level | null)[] = school === "lo" ? (["podstawowy", "rozszerzony"] as Level[]).filter(offered) : [null];
    return {
      subjectId,
      name: s.name,
      lines: levels.map((level) => ({
        level,
        cells: grades.map(({ grade }) => {
          const x = s.cells.get(grade);
          return x && x.cell.levels.includes(level) ? x : null;
        }),
      })),
    };
  });
  const versionIds = [...new Set(grades.map((g) => g.versionId))].sort().reverse();
  return {
    school,
    basis,
    year: sc.year,
    grades,
    rows,
    planned: subjects.size - ready.length,
    books,
    lessons,
    scenes,
    byVersion: versionIds.map((versionId) => ({ versionId, grades: grades.filter((g) => g.versionId === versionId).map((g) => g.grade) })),
    hasOther: sc.classes.some((c) => c.versions.length > 1),
    nextSince,
    nextDraft,
  };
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

/* ───── ostatnio odwiedzona klasa, jawnie przypięta „moja klasa” i tryb katalogu (lokalnie, bez konta) ───── */

const CLASS_KEY = "pxxi:klasa";
const PINNED_CLASS_KEY = "pxxi:moja-klasa";
const CATALOG_MODE_KEY = "pxxi:katalog-widok";

export type CatalogMode = "wszystkie" | "klasa";

function parseClassRef(raw: string | null): ClassRef | null {
  const m = /^(sp|lo)-(\d)$/.exec(raw ?? "");
  return m ? { school: m[1] as SchoolId, grade: Number(m[2]) } : null;
}

/** Ostatnio oglądana klasa (wyłącznie jako podpowiedź, od której klasy zacząć w „Widoku klasy” – nigdy nie udaje „mojej klasy”). */
export function rememberClass(ref: ClassRef) {
  try {
    localStorage.setItem(CLASS_KEY, `${ref.school}-${ref.grade}`);
  } catch {
    /* tryb prywatny – wybór zostaje do końca wizyty */
  }
}

export function rememberedClass(): ClassRef | null {
  try {
    return parseClassRef(localStorage.getItem(CLASS_KEY));
  } catch {
    return null;
  }
}

/** Jawnie przypięta przez użytkownika „moja klasa” (zapisywana wyłącznie po kliknięciu przycisku, zawsze do odłączenia). */
const pinnedListeners = new Set<() => void>();
let pinnedCache: ClassRef | null | undefined;

function readPinnedClass(): ClassRef | null {
  if (pinnedCache !== undefined) return pinnedCache;
  try {
    pinnedCache = parseClassRef(localStorage.getItem(PINNED_CLASS_KEY));
  } catch {
    pinnedCache = null;
  }
  return pinnedCache;
}

export function pinClass(ref: ClassRef) {
  pinnedCache = ref;
  try {
    localStorage.setItem(PINNED_CLASS_KEY, `${ref.school}-${ref.grade}`);
  } catch {
    /* tryb prywatny */
  }
  pinnedListeners.forEach((l) => l());
}

export function unpinClass() {
  pinnedCache = null;
  try {
    localStorage.removeItem(PINNED_CLASS_KEY);
    localStorage.removeItem(CATALOG_MODE_KEY);
  } catch {
    /* tryb prywatny */
  }
  pinnedListeners.forEach((l) => l());
}

function subscribePinned(cb: () => void) {
  pinnedListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PINNED_CLASS_KEY) {
      pinnedCache = undefined;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    pinnedListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function usePinnedClass(): ClassRef | null {
  return useSyncExternalStore(subscribePinned, readPinnedClass, () => null);
}

/**
 * Świadoma preferencja widoku strony /podreczniki: „wszystkie” (siatka) albo „klasa” (widok klasy).
 * Samo otwarcie lekcji lub klasy NIE zmienia tej preferencji – ustawia ją wyłącznie przełącznik trybu.
 */
export function rememberedCatalogMode(): CatalogMode {
  try {
    return localStorage.getItem(CATALOG_MODE_KEY) === "klasa" ? "klasa" : "wszystkie";
  } catch {
    return "wszystkie";
  }
}

export function rememberCatalogMode(mode: CatalogMode) {
  try {
    localStorage.setItem(CATALOG_MODE_KEY, mode);
  } catch {
    /* tryb prywatny */
  }
}

/** Półka, z której pochodzi podręcznik: jeśli jest do innej podstawy niż domyślna dla klasy, adres ją wskazuje. */
export function shelfHref(schools: SchoolClasses[], ref: ClassRef, versionId: string): string {
  const cls = findClass(schools, ref);
  return classHref(ref, cls && cls.versions[0]!.versionId !== versionId && cls.versions.some((v) => v.versionId === versionId) ? versionId : null);
}

/** Adres półki klasy; `versionId` tylko wtedy, gdy ma się otworzyć inna podstawa niż domyślna. */
export const classHref = (ref: ClassRef | null, versionId?: string | null) =>
  ref ? `/podreczniki/${ref.school}/${ref.grade}${versionId ? `?podstawa=${versionId}` : ""}` : "/podreczniki";
