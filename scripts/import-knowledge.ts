/**
 * Import bazy wiedzy → treść portalu.
 *
 *   knowledge/structured/_meta/*.json            → content/catalog/
 *   knowledge/structured/<wersja>/<szkoła>/*.json → content/curricula/<wersja>/<szkoła>/
 *
 * Normalizuje drobne odchylenia (P/R → podstawowy/rozszerzony, brakujące pola), waliduje schematami
 * z @podrecznik/shared i raportuje problemy. `content/curricula/` jest generowane — nie edytuj ręcznie.
 *
 * Użycie: npm run content:import [-- --dry-run]
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  countRequirements,
  CurriculumVersionSchema,
  ImplementationMatrixSchema,
  RequirementSetSchema,
  SchoolIndexSchema,
  SubjectSchema,
  type RequirementItem,
  type Subject,
} from "@podrecznik/shared";
import { z } from "zod";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const KNOW = join(root, "knowledge/structured");
const CONTENT = join(root, "content");
const dryRun = process.argv.includes("--dry-run");

const problems: string[] = [];
const rel = (p: string) => relative(root, p);
const writeJson = (file: string, data: unknown) => {
  if (dryRun) return;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
};
const readJson = (file: string): unknown => JSON.parse(readFileSync(file, "utf8"));
const dirs = (d: string) => (existsSync(d) ? readdirSync(d).filter((x) => !x.startsWith(".") && statSync(join(d, x)).isDirectory()) : []);

// ───────────────────────────── normalizacja ─────────────────────────────

function normLevel(v: unknown): "podstawowy" | "rozszerzony" | null {
  if (v === null || v === undefined || v === "") return null;
  const s = String(v).toLowerCase();
  if (s === "p" || s.startsWith("podst")) return "podstawowy";
  if (s === "r" || s.startsWith("rozsz")) return "rozszerzony";
  return null;
}

function normGrades(v: unknown): number[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => Number(x)).filter((x) => Number.isInteger(x) && x >= 1 && x <= 8);
}

function normStage(v: unknown, school: string, grades: number[]): "sp-1-3" | "sp-4-8" | "lo" {
  if (v === "sp-1-3" || v === "sp-4-8" || v === "lo") return v;
  if (school === "lo") return "lo";
  return grades.length > 0 && Math.max(...grades) <= 3 ? "sp-1-3" : "sp-4-8";
}

function normItems(items: unknown): RequirementItem[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((it) => it && typeof it === "object")
    .map((raw) => {
      const it = raw as Record<string, unknown>;
      const grades = normGrades(it.grades);
      return {
        code: String(it.code ?? ""),
        ...(it.label !== undefined ? { label: it.label === null ? null : String(it.label) } : {}),
        text: String(it.text ?? "").replace(/\s+/g, " ").trim(),
        ...(grades.length ? { grades } : {}),
        ...(Array.isArray(it.items) && it.items.length ? { items: normItems(it.items) } : {}),
      };
    });
}

function normSet(raw: Record<string, unknown>, versionId: string, school: string, subjects: Map<string, Subject>) {
  const grades = normGrades(raw.grades);
  const subjectId = String(raw.subjectId ?? "");
  const sections = Array.isArray(raw.sections) ? raw.sections : [];
  return {
    ...raw,
    versionId: String(raw.versionId ?? versionId),
    school: String(raw.school ?? school),
    stage: normStage(raw.stage, school, grades),
    subjectId,
    subjectName: String(raw.subjectName ?? subjects.get(subjectId)?.name ?? subjectId),
    level: normLevel(raw.level),
    variant: raw.variant === undefined || raw.variant === "" ? null : (raw.variant as string | null),
    grades,
    generalGoals: Array.isArray(raw.generalGoals)
      ? raw.generalGoals.map((g: Record<string, unknown>) => ({
          code: String(g.code ?? ""),
          title: g.title ?? null,
          text: String(g.text ?? "").replace(/\s+/g, " ").trim(),
        }))
      : [],
    sections: sections.map((s: Record<string, unknown>) => {
      const sg = normGrades(s.grades);
      return {
        code: String(s.code ?? ""),
        title: String(s.title ?? "").replace(/\s+/g, " ").trim(),
        ...(sg.length ? { grades: sg } : {}),
        intro: s.intro ?? null,
        items: normItems(s.items),
      };
    }),
  };
}

// ───────────────────────────── katalog przedmiotów ─────────────────────────────

const subjectsFile = join(CONTENT, "catalog/subjects.json");
const subjectsList = z.array(SubjectSchema).parse(readJson(subjectsFile));
const subjects = new Map(subjectsList.map((s) => [s.id, s]));
const PALETTE = ["#9be15d", "#5ee7df", "#b490ca", "#f6d365", "#fda085", "#84fab0", "#a1c4fd", "#fbc2eb"];
const newSubjects: Subject[] = [];
const ensureSubject = (id: string, name: string) => {
  if (subjects.has(id) || !id) return;
  const words = name.split(/\s+/).filter(Boolean);
  const symbol = (words.length > 1 ? words[0]![0]! + words[1]![0]! : name.slice(0, 2)).replace(/^./, (c) => c.toUpperCase());
  const s: Subject = {
    id,
    name,
    symbol,
    color: PALETTE[newSubjects.length % PALETTE.length]!,
    group: id.startsWith("edukacja-") ? "wczesnoszkolne" : "humanistyczne",
    distribution: "spiral",
    tagline: "",
  };
  subjects.set(id, s);
  newSubjects.push(s);
};

// ───────────────────────────── _meta ─────────────────────────────

const meta = join(KNOW, "_meta");
let versionsImported = 0;
if (existsSync(join(meta, "versions.json"))) {
  const raw = readJson(join(meta, "versions.json"));
  const list = (Array.isArray(raw) ? raw : ((raw as { versions?: unknown[] }).versions ?? [])) as Record<string, unknown>[];
  const parsed = list.map((v) => {
    const r = CurriculumVersionSchema.safeParse({ ...v, verified: true });
    if (!r.success) problems.push(`_meta/versions.json [${String(v.versionId)}]: ${z.prettifyError(r.error)}`);
    return r.success ? r.data : null;
  });
  const ok = parsed.filter((x) => x !== null);
  if (ok.length) {
    writeJson(join(CONTENT, "catalog/versions.json"), ok.sort((a, b) => a.versionId.localeCompare(b.versionId)));
    versionsImported = ok.length;
  }
}
let matrixImported = false;
if (existsSync(join(meta, "implementation-matrix.json"))) {
  const r = ImplementationMatrixSchema.safeParse(readJson(join(meta, "implementation-matrix.json")));
  if (r.success) {
    writeJson(join(CONTENT, "catalog/implementation-matrix.json"), { ...r.data, verified: true });
    matrixImported = true;
  } else problems.push(`_meta/implementation-matrix.json: ${z.prettifyError(r.error)}`);
}
if (existsSync(join(meta, "ramowe-plany.json"))) {
  writeJson(join(CONTENT, "catalog/ramowe-plany.json"), readJson(join(meta, "ramowe-plany.json")));
}

// ───────────────────────────── wymagania ─────────────────────────────

const outCurricula = join(CONTENT, "curricula");
if (!dryRun && existsSync(outCurricula)) rmSync(outCurricula, { recursive: true });

const summary: { version: string; school: string; offerings: number; sets: number; requirements: number }[] = [];
for (const versionId of dirs(KNOW).filter((d) => /^pp\d{4}$/.test(d))) {
  for (const school of dirs(join(KNOW, versionId)).filter((s) => s === "sp" || s === "lo")) {
    const dir = join(KNOW, versionId, school);
    const out = join(outCurricula, versionId, school);
    let sets = 0;
    let requirements = 0;
    const files = new Set<string>();

    for (const f of readdirSync(dir).filter((x) => x.endsWith(".json") && !x.startsWith("_"))) {
      try {
        const raw = readJson(join(dir, f)) as Record<string, unknown>;
        const norm = normSet(raw, versionId, school, subjects);
        const r = RequirementSetSchema.safeParse(norm);
        if (!r.success) {
          problems.push(`${rel(join(dir, f))}: ${z.prettifyError(r.error)}`);
          continue;
        }
        ensureSubject(r.data.subjectId, r.data.subjectName);
        writeJson(join(out, f), r.data);
        files.add(f);
        sets++;
        requirements += countRequirements(r.data.sections);
      } catch (err) {
        problems.push(`${rel(join(dir, f))}: ${(err as Error).message}`);
      }
    }

    let offerings = 0;
    const indexFile = join(dir, "_index.json");
    if (existsSync(indexFile)) {
      const raw = readJson(indexFile) as Record<string, unknown>;
      const subjectsRaw = Array.isArray(raw.subjects) ? (raw.subjects as Record<string, unknown>[]) : [];
      const normalized = {
        ...raw,
        versionId,
        school,
        subjects: subjectsRaw.map((o) => {
          const grades = normGrades(o.grades);
          return {
            ...o,
            stage: normStage(o.stage, school, grades),
            level: normLevel(o.level),
            variant: o.variant === undefined || o.variant === "" ? null : o.variant,
            grades,
            file: o.file ?? null,
            inheritsFrom: o.inheritsFrom ?? null,
            changed: Boolean(o.changed),
          };
        }),
      };
      const r = SchoolIndexSchema.safeParse(normalized);
      if (r.success) {
        for (const o of r.data.subjects) {
          ensureSubject(o.subjectId, o.name);
          if (o.file && !files.has(o.file)) problems.push(`${rel(indexFile)}: ${o.subjectId} wskazuje brakujący plik ${o.file}`);
          if (!o.file && !o.inheritsFrom) problems.push(`${rel(indexFile)}: ${o.subjectId} nie ma ani pliku, ani inheritsFrom`);
        }
        writeJson(join(out, "_index.json"), r.data);
        offerings = r.data.subjects.length;
      } else problems.push(`${rel(indexFile)}: ${z.prettifyError(r.error)}`);
    } else if (sets > 0) {
      problems.push(`${rel(dir)}: brak _index.json — przedmioty nie pojawią się w konfiguratorze`);
    }
    summary.push({ version: versionId, school, offerings, sets, requirements });
  }
}

if (newSubjects.length) writeJson(subjectsFile, [...subjectsList, ...newSubjects]);

// ───────────────────────────── raport ─────────────────────────────

console.log(`\n${dryRun ? "[dry-run] " : ""}Import bazy wiedzy → content/`);
console.log(`  wersje podstawy: ${versionsImported ? `${versionsImported} (z _meta)` : "bez zmian (brak _meta/versions.json)"}`);
console.log(`  macierz wdrażania: ${matrixImported ? "zaimportowana" : "brak"}`);
console.table(summary);
if (newSubjects.length) console.log(`  nowe przedmioty dopisane do katalogu: ${newSubjects.map((s) => s.id).join(", ")}`);
if (problems.length) {
  console.log(`\n⚠ ${problems.length} problemów:`);
  for (const p of problems) console.log(`  - ${p}`);
  process.exitCode = 1;
} else console.log("\n✓ bez problemów");
