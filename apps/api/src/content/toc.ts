/**
 * Szkic spisu treści generowany z podstawy programowej.
 *
 * Gdy dla danej klasy nie ma jeszcze ręcznie opracowanego podręcznika, budujemy „szkielet”:
 * rozdział = dział podstawy, temat = wymaganie szczegółowe. To punkt startowy dla zespołów
 * przedmiotowych (agentów), którzy zamienią go w prawdziwy rozkład materiału.
 */
import {
  slugify,
  textbookId,
  type Level,
  type RequirementItem,
  type RequirementSection,
  type RequirementSet,
  type SchoolId,
  type Subject,
  type Textbook,
  type TextbookChapter,
  type TextbookLesson,
} from "@podrecznik/shared";

const MAX_TITLE = 96;

export function lessonTitleFromRequirement(text: string): string {
  let t = text.replace(/\s+/g, " ").trim().replace(/[;:,.]+$/, "");
  t = t.charAt(0).toUpperCase() + t.slice(1);
  if (t.length <= MAX_TITLE) return t;
  const cut = t.slice(0, MAX_TITLE);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : MAX_TITLE).replace(/[;:,.]+$/, "")}…`;
}

const weight = (s: RequirementSection) => Math.max(1, countLeaves(s.items));

function countLeaves(items: RequirementItem[] | undefined): number {
  let n = 0;
  for (const it of items ?? []) n += it.items && it.items.length > 0 ? countLeaves(it.items) : 1;
  return n;
}

function collectCodes(it: RequirementItem): string[] {
  return [it.code, ...(it.items ?? []).flatMap(collectCodes)];
}

/** Czy element jest „nagłówkiem grupy” (np. „1. Czytanie utworów literackich. Uczeń:”), a nie wymaganiem. */
function isGroupHeading(it: RequirementItem): boolean {
  if (!it.items || it.items.length === 0) return false;
  const t = it.text.trim();
  return t.length < 110 || /uczeń:?\s*$/i.test(t);
}

function filterByGrade(items: RequirementItem[], grade: number): RequirementItem[] {
  const out: RequirementItem[] = [];
  for (const it of items) {
    if (it.grades && it.grades.length > 0 && !it.grades.includes(grade)) continue;
    out.push({ ...it, items: it.items ? filterByGrade(it.items, grade) : it.items });
  }
  return out;
}

/**
 * Wybiera działy podstawy dla klasy. Działy grupujemy w „pasma” klas (np. klasa IV oraz klasy V–VIII
 * w historii; brak oznaczenia = cały zakres przedmiotu). W paśmie, które obejmuje daną klasę:
 * - przedmiot spiralny (i edukacja wczesnoszkolna) — wszystkie działy pasma w każdej klasie,
 * - przedmiot sekwencyjny — działy po kolei, proporcjonalnie do liczby wymagań.
 */
export function sectionsForGrade(set: RequirementSet, grade: number, subject: Subject | null): RequirementSection[] {
  const allGrades = [...set.grades].sort((a, b) => a - b);
  const bandOf = (s: RequirementSection) => (s.grades && s.grades.length > 0 ? [...s.grades].sort((a, b) => a - b) : allGrades);
  const spiral = subject?.distribution !== "sequential" || set.stage === "sp-1-3";

  const bands = new Map<string, { grades: number[]; sections: RequirementSection[] }>();
  for (const s of set.sections) {
    const g = bandOf(s);
    const k = g.join(",");
    const band = bands.get(k) ?? { grades: g, sections: [] };
    band.sections.push(s);
    bands.set(k, band);
  }

  const chosen = new Set<RequirementSection>();
  for (const band of bands.values()) {
    if (band.grades.length > 0 && !band.grades.includes(grade)) continue;
    if (spiral || band.grades.length <= 1) {
      band.sections.forEach((s) => chosen.add(s));
      continue;
    }
    // podział sekwencyjny w paśmie: kawałki o zbliżonej „wadze”
    const total = band.sections.reduce((acc, s) => acc + weight(s), 0);
    const per = total / band.grades.length;
    const gi = band.grades.indexOf(grade);
    let acc = 0;
    for (const s of band.sections) {
      const mid = acc + weight(s) / 2;
      if (Math.min(band.grades.length - 1, Math.floor(mid / per)) === gi) chosen.add(s);
      acc += weight(s);
    }
  }
  // zachowujemy kolejność z rozporządzenia
  return set.sections
    .filter((s) => chosen.has(s))
    .map((s) => ({ ...s, items: filterByGrade(s.items, grade) }))
    .filter((s) => s.items.length > 0 || Boolean(s.intro));
}

/** Tytuł działu z PDF bywa zakończony myślnikiem lub kropką — porządkujemy. */
export function cleanTitle(title: string, fallback = "Wprowadzenie"): string {
  const t = title.replace(/\s+/g, " ").replace(/[\s–—\-.:;,]+$/u, "").trim();
  if (!t) return fallback;
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export function generateTextbook(p: {
  set: RequirementSet;
  versionId: string;
  school: SchoolId;
  grade: number;
  subject: Subject | null;
  level: Level | null;
  variant: string | null;
}): Textbook {
  const { set, grade, subject } = p;
  const sections = sectionsForGrade(set, grade, subject);
  const usedIds = new Set<string>();
  const uniq = (base: string) => {
    let id = base || "temat";
    let n = 2;
    while (usedIds.has(id)) id = `${base}-${n++}`;
    usedIds.add(id);
    return id;
  };

  const chapters: TextbookChapter[] = sections.map((s) => {
    const lessons: TextbookLesson[] = [];
    for (const it of s.items) {
      if (isGroupHeading(it)) {
        for (const child of it.items ?? []) {
          lessons.push({
            id: uniq(slugify(`t-${child.code}`)),
            title: lessonTitleFromRequirement(child.text),
            summary: lessonTitleFromRequirement(it.text),
            kind: "lekcja",
            status: "plan",
            requirements: collectCodes(child),
            hasContent: false,
          });
        }
      } else {
        lessons.push({
          id: uniq(slugify(`t-${it.code}`)),
          title: lessonTitleFromRequirement(it.text),
          kind: "lekcja",
          status: "plan",
          requirements: collectCodes(it),
          hasContent: false,
        });
      }
    }
    return {
      id: uniq(slugify(`r-${s.code}-${s.title}`).slice(0, 60)),
      title: cleanTitle(s.title),
      summary: s.intro ?? null,
      sections: [s.code],
      lessons,
    };
  });

  const name = subject?.name ?? set.subjectName;
  return {
    id: textbookId({ versionId: p.versionId, school: p.school, grade, subjectId: set.subjectId, level: p.level, variant: p.variant }),
    versionId: p.versionId,
    school: p.school,
    grade,
    subjectId: set.subjectId,
    level: p.level,
    variant: p.variant,
    title: name,
    subtitle: "Szkic spisu treści wygenerowany z podstawy programowej",
    version: "0.0.0-szkic",
    status: "plan",
    updated: new Date().toISOString().slice(0, 10),
    authors: [],
    description:
      p.school === "sp" && grade <= 3
        ? "Klasy I–III są poza planem projektu – nie przygotowujemy lekcji dla edukacji wczesnoszkolnej. Szkic pokazuje działy podstawy programowej (rozdziały) i wymagania szczegółowe (tematy)."
        : subject?.outOfScope
          ? "Ten przedmiot jest poza planem projektu – nie przygotowujemy do niego lekcji. Szkic pokazuje działy podstawy programowej (rozdziały) i wymagania szczegółowe (tematy)."
          : subject?.distribution === "sequential" && sections.length < set.sections.length
            ? "Działy podstawy rozłożono na klasy proporcjonalnie do liczby wymagań — to propozycja do weryfikacji przez zespół przedmiotowy."
            : "Rozdziały odpowiadają działom podstawy programowej, tematy — wymaganiom szczegółowym. Do weryfikacji przez zespół przedmiotowy.",
    chapters,
  };
}
