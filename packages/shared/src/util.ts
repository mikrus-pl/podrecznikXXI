import type { Level, RequirementItem, RequirementSection, SchoolId, StageId, Textbook } from "./schemas.js";

/** Etap edukacyjny wynikający z klasy. */
export function stageOf(school: SchoolId, grade: number): StageId {
  if (school === "lo") return "lo";
  return grade <= 3 ? "sp-1-3" : "sp-4-8";
}

const ROMAN: [number, string][] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
  [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

/** 4 → "IV" (w polskiej szkole klasy zapisujemy cyframi rzymskimi). */
export function toRoman(n: number): string {
  let out = "";
  let rest = n;
  for (const [value, sym] of ROMAN) {
    while (rest >= value) {
      out += sym;
      rest -= value;
    }
  }
  return out;
}

export function gradeLabel(school: SchoolId, grade: number): string {
  return school === "sp" ? `klasa ${toRoman(grade)}` : `klasa ${grade}`;
}

/** Rok szkolny zaczyna się 1 września: listopad 2026 → "2026/2027". */
export function schoolYearOf(d: Date = new Date()): string {
  const y = d.getFullYear();
  return d.getMonth() >= 8 ? `${y}/${y + 1}` : `${y - 1}/${y}`;
}

export function levelLabel(level: Level | null | undefined): string {
  if (level === "podstawowy") return "zakres podstawowy";
  if (level === "rozszerzony") return "zakres rozszerzony";
  return "";
}

/** Identyfikator podręcznika: pp2026-sp-4-matematyka, pp2027-lo-2-fizyka-rozszerzony */
export function textbookId(p: {
  versionId: string;
  school: SchoolId;
  grade: number;
  subjectId: string;
  level?: Level | null;
  variant?: string | null;
}): string {
  const parts = [p.versionId, p.school, String(p.grade), p.subjectId];
  if (p.level) parts.push(p.level);
  if (p.variant) parts.push(slugify(p.variant));
  return parts.join("-");
}

/** Publiczny adres spisu treści, z rozróżnieniem poziomu i wariantu przedmiotu. */
export function textbookPath(book: Pick<Textbook, "versionId" | "school" | "grade" | "subjectId" | "level" | "variant">): string {
  const query = new URLSearchParams();
  if (book.level) query.set("level", book.level);
  if (book.variant) query.set("variant", book.variant);
  const path = `/podrecznik/${book.versionId}/${book.school}/${book.grade}/${encodeURIComponent(book.subjectId)}`;
  return query.size ? `${path}?${query}` : path;
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

/** Spłaszcza drzewo wymagań do listy (kod → treść), łącznie z podpunktami. */
export function flattenRequirements(sections: RequirementSection[]): { code: string; text: string; sectionCode: string }[] {
  const out: { code: string; text: string; sectionCode: string }[] = [];
  const walk = (items: RequirementItem[] | undefined, sectionCode: string) => {
    for (const it of items ?? []) {
      out.push({ code: it.code, text: it.text, sectionCode });
      walk(it.items, sectionCode);
    }
  };
  for (const s of sections) walk(s.items, s.code);
  return out;
}

export function countRequirements(sections: RequirementSection[]): number {
  let n = 0;
  const walk = (items: RequirementItem[] | undefined) => {
    for (const it of items ?? []) {
      if (it.items && it.items.length > 0) walk(it.items);
      else n++;
    }
  };
  for (const s of sections) walk(s.items);
  return n;
}

/** Polska odmiana liczebników: 1 lekcja, 2 lekcje, 5 lekcji. */
export function plural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  if (abs === 1) return one;
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
  return many;
}
