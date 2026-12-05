/**
 * ContentStore — ładuje, waliduje i indeksuje całą treść z katalogu `content/`.
 *
 * Treść jest wersjonowana w Git, więc magazyn jest tylko do odczytu i trzymany w pamięci.
 * W trybie deweloperskim serwer przeładowuje go po każdej zmianie pliku.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import matter from "gray-matter";
import {
  countRequirements,
  CurriculumVersionSchema,
  flattenRequirements,
  GlossaryEntrySchema,
  ImplementationMatrixSchema,
  LessonFrontmatterSchema,
  RequirementSetSchema,
  SchoolIndexSchema,
  SchoolSchema,
  SubjectSchema,
  TextbookSchema,
  type CurriculumVersion,
  type GlossaryEntry,
  type ImplementationMatrix,
  type Level,
  type Offering,
  type RequirementSet,
  type School,
  type SchoolId,
  type SchoolIndex,
  type StageId,
  type Subject,
  type Textbook,
} from "@podrecznik/shared";
import { z } from "zod";

export interface LoadIssue {
  file: string;
  message: string;
}

interface TextbookEntry {
  manifest: Textbook;
  dir: string;
  /** id lekcji, których treść zawiera blok ```scene (scena interaktywna) */
  sceneLessons: Set<string>;
  /** słowa kluczowe z frontmatter lekcji (do wyszukiwarki) */
  lessonKeywords: Map<string, string[]>;
}

/** Lekcja „ma scenę”, gdy jej treść zawiera blok widżetu ```scene. */
const SCENE_BLOCK = /^```scene\b/m;

/** Szybki odczyt samych słów kluczowych z nagłówka frontmatter bez parsowania całej treści lekcji. */
function extractFrontmatterKeywords(raw: string): string[] {
  if (!raw.startsWith("---")) return [];
  const end = raw.indexOf("\n---", 3);
  if (end === -1) return [];
  try {
    const parsed = matter(raw.slice(0, end + 4));
    const kw = (parsed.data as Record<string, unknown>).keywords;
    return Array.isArray(kw) ? kw.filter((x): x is string => typeof x === "string" && x.trim().length > 0) : [];
  } catch {
    return [];
  }
}

export interface ResolvedSet {
  set: RequirementSet;
  resolvedFrom: string;
}

const key = (...parts: (string | number | null | undefined)[]) => parts.map((p) => p ?? "-").join("/");

function readJson(file: string): unknown {
  return JSON.parse(readFileSync(file, "utf8"));
}

function listDirs(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((d) => !d.startsWith(".") && statSync(join(dir, d)).isDirectory());
}

export class ContentStore {
  readonly root: string;
  versions: CurriculumVersion[] = [];
  schools: School[] = [];
  subjects: Subject[] = [];
  glossary: GlossaryEntry[] = [];
  matrix: ImplementationMatrix | null = null;
  matrixVerified = false;
  indexes = new Map<string, SchoolIndex>();
  sets = new Map<string, RequirementSet>();
  textbooks = new Map<string, TextbookEntry>();
  issues: LoadIssue[] = [];
  revision = "";
  loadedAt = new Date();

  constructor(root: string) {
    this.root = root;
  }

  // ───────────────────────────── ładowanie ─────────────────────────────

  load(): this {
    this.issues = [];
    this.indexes.clear();
    this.sets.clear();
    this.textbooks.clear();
    const hash = createHash("sha1");

    const parse = <T>(schema: z.ZodType<T>, file: string): T | null => {
      try {
        const raw = readFileSync(file, "utf8");
        hash.update(raw);
        const result = schema.safeParse(JSON.parse(raw));
        if (!result.success) {
          this.issues.push({ file: relative(this.root, file), message: z.prettifyError(result.error) });
          return null;
        }
        return result.data;
      } catch (err) {
        this.issues.push({ file: relative(this.root, file), message: (err as Error).message });
        return null;
      }
    };

    const catalog = join(this.root, "catalog");
    this.schools = parse(z.array(SchoolSchema), join(catalog, "schools.json")) ?? [];
    this.subjects = parse(z.array(SubjectSchema), join(catalog, "subjects.json")) ?? [];
    this.versions = (parse(z.array(CurriculumVersionSchema), join(catalog, "versions.json")) ?? []).sort((a, b) =>
      a.versionId.localeCompare(b.versionId),
    );
    const matrixFile = join(catalog, "implementation-matrix.json");
    if (existsSync(matrixFile)) {
      const m = parse(ImplementationMatrixSchema.extend({ verified: z.boolean().optional() }), matrixFile);
      this.matrix = m;
      this.matrixVerified = Boolean(m?.verified ?? true);
    }
    const glossaryFile = join(catalog, "glossary.json");
    this.glossary = existsSync(glossaryFile) ? (parse(z.array(GlossaryEntrySchema), glossaryFile) ?? []) : [];

    // podstawy programowe: content/curricula/<wersja>/<szkoła>/…
    const curricula = join(this.root, "curricula");
    for (const versionId of listDirs(curricula)) {
      for (const school of listDirs(join(curricula, versionId))) {
        const dir = join(curricula, versionId, school);
        const indexFile = join(dir, "_index.json");
        if (existsSync(indexFile)) {
          const idx = parse(SchoolIndexSchema, indexFile);
          if (idx) this.indexes.set(key(versionId, school), idx);
        }
        for (const f of readdirSync(dir)) {
          if (!f.endsWith(".json") || f.startsWith("_")) continue;
          const set = parse(RequirementSetSchema, join(dir, f));
          if (set) this.sets.set(key(set.versionId, set.school, set.stage, set.subjectId, set.level, set.variant), set);
        }
      }
    }

    // podręczniki: content/textbooks/<id>/textbook.json + lessons/*.md
    const tbRoot = join(this.root, "textbooks");
    for (const id of listDirs(tbRoot)) {
      const dir = join(tbRoot, id);
      const file = join(dir, "textbook.json");
      if (!existsSync(file)) continue;
      const manifest = parse(TextbookSchema, file);
      if (!manifest) continue;
      if (manifest.id !== id) {
        this.issues.push({ file: relative(this.root, file), message: `id "${manifest.id}" ≠ nazwa katalogu "${id}"` });
      }
      const sceneLessons = new Set<string>();
      const lessonKeywords = new Map<string, string[]>();
      for (const ch of manifest.chapters) {
        for (const lesson of ch.lessons) {
          const lf = join(dir, "lessons", `${lesson.id}.md`);
          lesson.hasContent = existsSync(lf);
          lesson.hasScene = false;
          if (!lesson.hasContent) continue;
          const text = readFileSync(lf);
          hash.update(text);
          const str = text.toString("utf8");
          if (SCENE_BLOCK.test(str)) {
            sceneLessons.add(lesson.id);
            lesson.hasScene = true;
          }
          const kw = extractFrontmatterKeywords(str);
          if (kw.length > 0) lessonKeywords.set(lesson.id, kw);
        }
      }
      this.textbooks.set(manifest.id, { manifest, dir, sceneLessons, lessonKeywords });
    }

    this.revision = hash.digest("hex").slice(0, 10);
    this.loadedAt = new Date();
    return this;
  }

  // ───────────────────────────── zapytania ─────────────────────────────

  subject(id: string): Subject | null {
    return this.subjects.find((s) => s.id === id) ?? null;
  }

  version(id: string): CurriculumVersion | null {
    return this.versions.find((v) => v.versionId === id) ?? null;
  }

  school(id: string): School | null {
    return this.schools.find((s) => s.id === id) ?? null;
  }

  stageFor(school: SchoolId, grade: number) {
    return this.school(school)?.stages.find((s) => s.grades.includes(grade)) ?? null;
  }

  index(versionId: string, school: string): SchoolIndex | null {
    return this.indexes.get(key(versionId, school)) ?? null;
  }

  /**
   * Znajduje zestaw wymagań, idąc po łańcuchu `inheritsFrom` (np. pp2025 → pp2024).
   * `stage` rozróżnia ten sam przedmiot na różnych etapach (np. etyka w kl. I–III i IV–VIII);
   * bez niego bierzemy pierwszy pasujący zestaw.
   */
  resolveSet(
    versionId: string,
    school: SchoolId,
    subjectId: string,
    level: Level | null,
    variant: string | null,
    stage?: StageId | null,
    depth = 0,
  ): ResolvedSet | null {
    if (depth > 8) return null;
    const direct = stage
      ? this.sets.get(key(versionId, school, stage, subjectId, level, variant))
      : [...this.sets.values()].find(
          (x) =>
            x.versionId === versionId && x.school === school && x.subjectId === subjectId && x.level === level && x.variant === variant,
        );
    if (direct) return { set: direct, resolvedFrom: versionId };
    const offering = this.index(versionId, school)?.subjects.find(
      (s) =>
        s.subjectId === subjectId &&
        (s.level ?? null) === level &&
        (s.variant ?? null) === variant &&
        (!stage || s.stage === stage),
    );
    if (offering?.inheritsFrom)
      return this.resolveSet(offering.inheritsFrom, school, subjectId, level, variant, stage ?? offering.stage, depth + 1);
    return null;
  }

  /** Etap wynikający z klasy — do rozstrzygania zestawów wymagań podręcznika. */
  stageId(school: SchoolId, grade: number): StageId | null {
    return this.stageFor(school, grade)?.id ?? null;
  }

  /** Przedmioty dostępne dla wersja × szkoła × klasa, pogrupowane po subjectId. */
  offerings(versionId: string, school: SchoolId, grade: number) {
    const idx = this.index(versionId, school);
    const stage = this.stageFor(school, grade);
    if (!idx) return { stage, items: [] as Offering[][] };
    const inGrade = idx.subjects.filter((o) => {
      if (o.grades.length > 0) return o.grades.includes(grade);
      return stage ? o.stage === stage.id : false;
    });
    const grouped = new Map<string, Offering[]>();
    for (const o of inGrade) {
      const arr = grouped.get(o.subjectId) ?? [];
      arr.push(o);
      grouped.set(o.subjectId, arr);
    }
    return { stage, items: [...grouped.values()] };
  }

  curatedTextbook(id: string): TextbookEntry | null {
    return this.textbooks.get(id) ?? null;
  }

  stats() {
    let requirements = 0;
    for (const s of this.sets.values()) requirements += countRequirements(s.sections);
    let lessonsWithContent = 0;
    let lessonsWithScene = 0;
    for (const t of this.textbooks.values()) {
      for (const c of t.manifest.chapters) for (const l of c.lessons) if (l.hasContent) lessonsWithContent++;
      lessonsWithScene += t.sceneLessons.size;
    }
    return {
      requirementSets: this.sets.size,
      requirements,
      curatedTextbooks: this.textbooks.size,
      lessonsWithContent,
      lessonsWithScene,
    };
  }

  requirementIndex(set: RequirementSet): Record<string, string> {
    const out: Record<string, string> = {};
    for (const r of flattenRequirements(set.sections)) out[r.code] = r.text;
    return out;
  }

  readLesson(textbookId: string, lessonId: string) {
    const entry = this.textbooks.get(textbookId);
    if (!entry) return null;
    if (!/^[a-z0-9-]+$/.test(lessonId)) return null;
    const file = join(entry.dir, "lessons", `${lessonId}.md`);
    if (!existsSync(file)) return null;
    const parsed = matter(readFileSync(file, "utf8"));
    const fm = LessonFrontmatterSchema.safeParse({ id: lessonId, ...parsed.data });
    if (!fm.success) throw new Error(`Błędny frontmatter lekcji ${textbookId}/${lessonId}: ${z.prettifyError(fm.error)}`);
    return { entry, frontmatter: fm.data, markdown: parsed.content };
  }
}
