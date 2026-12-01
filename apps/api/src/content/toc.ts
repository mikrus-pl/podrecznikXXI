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

/** Wymagania-liście (bez nagłówków grup) z kodami nadrzędnych grup – lekcja wskazująca grupę obejmuje jej podpunkty. */
function leavesOf(sections: RequirementSection[]): { code: string; sectionCode: string; path: string[] }[] {
  const out: { code: string; sectionCode: string; path: string[] }[] = [];
  const walk = (items: RequirementItem[] | undefined, sectionCode: string, above: string[]) => {
    for (const it of items ?? []) {
      const path = [...above, it.code];
      if (it.items && it.items.length > 0) walk(it.items, sectionCode, path);
      else out.push({ code: it.code, sectionCode, path });
    }
  };
  for (const s of sections) walk(s.items, s.code, []);
  return out;
}

/**
 * Pokrycie wymagań klasy przez gotowe lekcje (ile materiału klasy jest gotowe).
 *
 * Podstawa programowa opisuje wymagania dla całego etapu (np. klasy VII–VIII albo całe liceum), nie dla klasy.
 * Podział proporcjonalny z `sectionsForGrade` wystarcza do szkicu spisu treści, ale opracowane podręczniki układają
 * działy po swojemu (fizyka w liceum: kl. 1 – działy I–VI, kl. 2 – VII–IX), więc liczone nim pokrycie bywało zerowe
 * mimo kompletu lekcji. Dlatego w przedmiocie sekwencyjnym zakres klasy wynika z planu podręczników:
 * - wymaganie, które obejmuje lekcja tej klasy, należy do tej klasy i jest pokryte;
 * - wymaganie, którego nie obejmuje żadna lekcja, jest brakiem klasy realizującej najwięcej z jego najbliższego
 *   otoczenia: najpierw patrzymy na grupę, w której stoi (np. II.6 „świat zwierząt”), potem na coraz szersze, na końcu
 *   na cały dział – tak brakująca zoologia obciąża klasę, która uczy o zwierzętach, a nie tę, która ma resztę działu II;
 * - gdy działu nie tknął żaden podręcznik – jest brakiem klasy, której przypada z podziału proporcjonalnego.
 * W przedmiocie spiralnym każda klasa realizuje wszystkie działy, więc zakres zostaje taki jak w szkicu.
 *
 * `lessonCodes`: kody wymagań z lekcji z treścią – osobno dla każdej klasy etapu, która ma opracowany podręcznik.
 * `withoutLesson`: kody, które w tym cyklu celowo nie mają własnej lekcji (`withoutLesson` w `textbook.json`) –
 * nie są brakiem żadnej klasy.
 */
export function gradeCoverage(
  set: RequirementSet,
  grade: number,
  subject: Subject | null,
  lessonCodes: Map<number, Set<string>>,
  withoutLesson: ReadonlySet<string> = new Set(),
): { total: number; covered: number } {
  const cites = (g: number, path: string[]) => {
    const codes = lessonCodes.get(g);
    return codes ? path.some((c) => codes.has(c)) : false;
  };
  const exempt = (path: string[]) => path.some((c) => withoutLesson.has(c));
  const sketch = leavesOf(sectionsForGrade(set, grade, subject));

  const spiral = subject?.distribution !== "sequential" || set.stage === "sp-1-3";
  if (spiral) {
    const scope = sketch.filter((l) => cites(grade, l.path) || !exempt(l.path));
    return { total: scope.length, covered: scope.filter((l) => cites(grade, l.path)).length };
  }

  const all = leavesOf(set.sections);
  const grades = [...lessonCodes.keys()].sort((a, b) => a - b);
  // otoczenie wymagania od najbliższego: grupy, w których stoi (od najgłębszej), na końcu cały dział
  const around = (l: { sectionCode: string; path: string[] }) => [...l.path.slice(0, -1).reverse(), `§${l.sectionCode}`];
  // ile wymagań każdej grupy i każdego działu obejmują lekcje poszczególnych klas
  const share = new Map<string, Map<number, number>>();
  for (const l of all)
    for (const g of grades)
      if (cites(g, l.path))
        for (const key of around(l)) {
          const m = share.get(key) ?? new Map<number, number>();
          m.set(g, (m.get(g) ?? 0) + 1);
          share.set(key, m);
        }
  const inSketch = new Set(sketch.map((l) => l.code));

  let covered = 0;
  let missing = 0;
  for (const l of all) {
    if (cites(grade, l.path)) {
      covered++;
      continue;
    }
    if (grades.some((g) => cites(g, l.path))) continue; // obejmuje je inna klasa
    if (exempt(l.path)) continue; // celowo bez własnej lekcji
    const owners = around(l)
      .map((key) => share.get(key))
      .find(Boolean);
    if (owners) {
      // przy remisie brak przypada młodszej klasie
      let best = grades[0]!;
      for (const g of grades) if ((owners.get(g) ?? 0) > (owners.get(best) ?? 0)) best = g;
      if (best === grade) missing++;
    } else if (inSketch.has(l.code)) missing++;
  }
  return { total: covered + missing, covered };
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
    withoutLesson: [],
    chapters,
  };
}
