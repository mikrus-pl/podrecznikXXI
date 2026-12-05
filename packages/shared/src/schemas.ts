/**
 * Schematy treści Podręcznika XXI.
 *
 * Jedno źródło prawdy dla: plików w `content/`, odpowiedzi API i typów frontendu.
 * Format danych o podstawie programowej odpowiada konwencjom z `knowledge/README.md`.
 */
import { z } from "zod";

// ───────────────────────────── identyfikatory ─────────────────────────────

export const SchoolIdSchema = z.enum(["sp", "lo"]);
export type SchoolId = z.infer<typeof SchoolIdSchema>;

export const StageIdSchema = z.enum(["sp-1-3", "sp-4-8", "lo"]);
export type StageId = z.infer<typeof StageIdSchema>;

export const LevelSchema = z.enum(["podstawowy", "rozszerzony"]);
export type Level = z.infer<typeof LevelSchema>;

export const VersionIdSchema = z.string().regex(/^pp\d{4}$/, "versionId w formacie ppRRRR, np. pp2026");
export type VersionId = z.infer<typeof VersionIdSchema>;

export const SubjectIdSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "subjectId w kebab-case bez polskich znaków");

export const VersionStatusSchema = z.enum(["archiwalna", "obowiazujaca", "wdrazana", "projekt"]);
export type VersionStatus = z.infer<typeof VersionStatusSchema>;

// ───────────────────────────── katalog ─────────────────────────────

export const LegalActSchema = z.object({
  title: z.string(),
  dzU: z.string().nullish(),
  date: z.string().nullish(),
  url: z.string().nullish(),
  sourceId: z.string().nullish(),
});
export type LegalAct = z.infer<typeof LegalActSchema>;

export const RolloutSchema = z.object({
  schoolYear: z.string(),
  school: SchoolIdSchema,
  grades: z.array(z.number().int()),
});
export type Rollout = z.infer<typeof RolloutSchema>;

export const CurriculumVersionSchema = z.object({
  versionId: VersionIdSchema,
  name: z.string(),
  shortName: z.string(),
  status: VersionStatusSchema,
  effectiveFrom: z.string(),
  legalActs: z.array(LegalActSchema).default([]),
  summary: z.string().default(""),
  highlights: z.array(z.string()).default([]),
  rollout: z.array(RolloutSchema).default([]),
  /** true = dane wersji pochodzą z oficjalnych źródeł zebranych w knowledge/; false = wpis roboczy */
  verified: z.boolean().default(false),
});
export type CurriculumVersion = z.infer<typeof CurriculumVersionSchema>;

export const StageSchema = z.object({
  id: StageIdSchema,
  name: z.string(),
  grades: z.array(z.number().int()),
});

export const SchoolSchema = z.object({
  id: SchoolIdSchema,
  name: z.string(),
  shortName: z.string(),
  description: z.string(),
  grades: z.array(z.number().int()),
  stages: z.array(StageSchema),
});
export type School = z.infer<typeof SchoolSchema>;

export const SubjectGroupSchema = z.enum([
  "jezykowe",
  "scisle",
  "przyrodnicze",
  "humanistyczne",
  "spoleczne",
  "artystyczne",
  "techniczne",
  "zdrowie-i-ruch",
  "wczesnoszkolne",
]);
export type SubjectGroup = z.infer<typeof SubjectGroupSchema>;

export const SubjectSchema = z.object({
  id: SubjectIdSchema,
  name: z.string(),
  /** 1–3 znaki, wyświetlane jak symbol pierwiastka w „układzie okresowym przedmiotów” */
  symbol: z.string().min(1).max(3),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  group: SubjectGroupSchema,
  /**
   * Jak rozkładać działy podstawy na klasy w automatycznym szkicu spisu treści:
   * - sequential — działy po kolei (historia, biologia…),
   * - spiral — każda klasa wraca do wszystkich obszarów (język polski, języki obce…).
   */
  distribution: z.enum(["sequential", "spiral"]).default("spiral"),
  tagline: z.string().default(""),
  /**
   * Przedmiot poza planem projektu (nie opracowujemy do niego podręczników): na mapie trafia do zwiniętej,
   * wyszarzonej tabeli na dole. Podstawę programową i szkic spisu tematów nadal można obejrzeć.
   */
  outOfScope: z.boolean().optional(),
});
export type Subject = z.infer<typeof SubjectSchema>;

// ───────────────────────────── podstawa programowa ─────────────────────────────

export interface RequirementItem {
  code: string;
  label?: string | null;
  text: string;
  grades?: number[] | null;
  items?: RequirementItem[];
}

export const RequirementItemSchema: z.ZodType<RequirementItem> = z.lazy(() =>
  z.object({
    code: z.string(),
    label: z.string().nullish(),
    text: z.string(),
    grades: z.array(z.number().int()).nullish(),
    items: z.array(RequirementItemSchema).optional(),
  }),
);

export const RequirementSectionSchema = z.object({
  code: z.string(),
  title: z.string(),
  grades: z.array(z.number().int()).nullish(),
  intro: z.string().nullish(),
  items: z.array(RequirementItemSchema).default([]),
});
export type RequirementSection = z.infer<typeof RequirementSectionSchema>;

export const GeneralGoalSchema = z.object({
  code: z.string(),
  title: z.string().nullish(),
  text: z.string(),
});
export type GeneralGoal = z.infer<typeof GeneralGoalSchema>;

export const RequirementSetSchema = z.object({
  versionId: VersionIdSchema,
  school: SchoolIdSchema,
  stage: StageIdSchema,
  subjectId: SubjectIdSchema,
  subjectName: z.string(),
  level: LevelSchema.nullable(),
  variant: z.string().nullable(),
  grades: z.array(z.number().int()),
  /** wstęp do przedmiotu z rozporządzenia (jeśli jest) */
  description: z.string().nullish(),
  source: z
    .object({
      sourceId: z.string().nullish(),
      act: z.string().nullish(),
      textPath: z.string().nullish(),
      pages: z.string().nullish(),
      url: z.string().nullish(),
    })
    .partial()
    .default({}),
  generalGoals: z.array(GeneralGoalSchema).default([]),
  sections: z.array(RequirementSectionSchema).default([]),
  conditions: z.string().nullish(),
  extraction: z
    .object({
      method: z.string().nullish(),
      confidence: z.string().nullish(),
      notes: z.string().nullish(),
    })
    .partial()
    .nullish(),
});
export type RequirementSet = z.infer<typeof RequirementSetSchema>;

/** Wpis w `_index.json` — przedmiot oferowany w danej wersji podstawy w danej szkole. */
export const OfferingSchema = z.object({
  subjectId: SubjectIdSchema,
  name: z.string(),
  stage: StageIdSchema,
  level: LevelSchema.nullable().default(null),
  variant: z.string().nullable().default(null),
  grades: z.array(z.number().int()).default([]),
  file: z.string().nullable().default(null),
  inheritsFrom: VersionIdSchema.nullable().default(null),
  changed: z.boolean().default(false),
  changeNote: z.string().nullish(),
});
export type Offering = z.infer<typeof OfferingSchema>;

export const SchoolIndexSchema = z.object({
  versionId: VersionIdSchema,
  school: SchoolIdSchema,
  effectiveFrom: z.string().nullish(),
  legalBasis: z.array(LegalActSchema).default([]),
  summary: z.string().default(""),
  subjects: z.array(OfferingSchema).default([]),
});
export type SchoolIndex = z.infer<typeof SchoolIndexSchema>;

export const ImplementationMatrixSchema = z.object({
  schoolYears: z.array(z.string()),
  matrix: z.record(z.string(), z.record(z.string(), z.record(z.string(), z.string()))),
  notes: z.string().nullish(),
});
export type ImplementationMatrix = z.infer<typeof ImplementationMatrixSchema>;

// ───────────────────────────── podręczniki ─────────────────────────────

export const LessonStatusSchema = z.enum(["plan", "szkic", "recenzja", "gotowa"]);
export type LessonStatus = z.infer<typeof LessonStatusSchema>;

export const LessonKindSchema = z.enum(["lekcja", "powtorka", "projekt", "sprawdzian", "laboratorium"]);
export type LessonKind = z.infer<typeof LessonKindSchema>;

export const TextbookLessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string(),
  summary: z.string().nullish(),
  kind: LessonKindSchema.default("lekcja"),
  status: LessonStatusSchema.default("plan"),
  minutes: z.number().int().positive().nullish(),
  /** kody wymagań szczegółowych z podstawy (np. "IV.2") realizowanych w lekcji */
  requirements: z.array(z.string()).default([]),
  /** true, jeżeli istnieje plik lekcji `lessons/<id>.md` */
  hasContent: z.boolean().default(false),
  /** true, jeżeli lekcja zawiera interaktywną scenę (blok ```scene) */
  hasScene: z.boolean().optional(),
});
export type TextbookLesson = z.infer<typeof TextbookLessonSchema>;

export const TextbookChapterSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string(),
  summary: z.string().nullish(),
  /** kody działów podstawy, z których wyrasta rozdział */
  sections: z.array(z.string()).default([]),
  lessons: z.array(TextbookLessonSchema),
});
export type TextbookChapter = z.infer<typeof TextbookChapterSchema>;

export const TextbookSchema = z.object({
  id: z.string(),
  versionId: VersionIdSchema,
  school: SchoolIdSchema,
  grade: z.number().int(),
  subjectId: SubjectIdSchema,
  level: LevelSchema.nullable().default(null),
  variant: z.string().nullable().default(null),
  title: z.string(),
  subtitle: z.string().nullish(),
  /** wersja semantyczna podręcznika — podnosimy przy każdej publikacji zmian */
  version: z.string().regex(/^\d+\.\d+\.\d+(-[\w.]+)?$/),
  status: z.enum(["plan", "w-budowie", "recenzja", "opublikowany"]),
  updated: z.string(),
  authors: z.array(z.string()).default([]),
  description: z.string().default(""),
  /**
   * Wymagania etapu, które w tym cyklu podręczników celowo nie mają własnej lekcji – np. materiał klasy, której cykl
   * nie obejmuje, albo umiejętności przekrojowe ćwiczone we wszystkich lekcjach. Nie liczą się jako brak w gotowości
   * materiału. Kod grupy obejmuje jej podpunkty. Wpis w jednym podręczniku działa dla całego cyklu (etap, przedmiot, zakres).
   */
  withoutLesson: z.array(z.object({ codes: z.array(z.string()).min(1), reason: z.string().min(1) })).default([]),
  chapters: z.array(TextbookChapterSchema),
});
export type Textbook = z.infer<typeof TextbookSchema>;

export const LessonFrontmatterSchema = z.object({
  id: z.string(),
  title: z.string(),
  requirements: z.array(z.string()).default([]),
  minutes: z.number().int().positive().nullish(),
  status: LessonStatusSchema.default("szkic"),
  goals: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
});
export type LessonFrontmatter = z.infer<typeof LessonFrontmatterSchema>;

// ───────────────────────────── słownik pojęć od podstaw ─────────────────────────────

export const GlossaryEntrySchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "id pojęcia w kebab-case bez polskich znaków"),
  term: z.string(),
  /** Przedmioty, w których pojęcie jest aktywne (lub "wspolne" dla wszystkich) */
  subjects: z.array(z.string()).min(1),
  /** Odmiany i frazy rozpoznawane w tekście lekcji */
  forms: z.array(z.string().min(2)).min(1),
  /** Proste, nieokrężne wyjaśnienie po ludzku */
  short: z.string(),
  /** Głębsza intuicja dla pojęć elementarnych: „Co to właściwie znaczy?” */
  deep: z.string().nullish(),
  /** Krótki przykład z życia albo z zapisu */
  example: z.string().nullish(),
  /** Ścieżka do lekcji (lub sekcji z #kotwicą), w której pojęcie jest tłumaczone od podstaw */
  lessonHref: z.string().nullish(),
  /** Czytelna nazwa lekcji docelowej */
  lessonTitle: z.string().nullish(),
});
export type GlossaryEntry = z.infer<typeof GlossaryEntrySchema>;
