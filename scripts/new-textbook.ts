/**
 * Zakłada nowy podręcznik na bazie szkicu wygenerowanego z podstawy programowej.
 *
 *   npm run content:new-textbook -- <wersja> <szkoła> <klasa> <przedmiot> [poziom] [wariant]
 *   npm run content:new-textbook -- pp2026 sp 4 matematyka
 *   npm run content:new-textbook -- pp2027 lo 1 fizyka rozszerzony
 *
 * Tworzy content/textbooks/<id>/textbook.json (v0.1.0) + CHANGELOG.md + lessons/.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { LevelSchema, SchoolIdSchema } from "@podrecznik/shared";
import { ContentStore } from "../apps/api/src/content/store.js";
import { generateTextbook } from "../apps/api/src/content/toc.js";

const [versionId, schoolArg, gradeArg, subjectId, levelArg, variantArg] = process.argv.slice(2);
if (!versionId || !schoolArg || !gradeArg || !subjectId) {
  console.error("Użycie: npm run content:new-textbook -- <wersja> <szkoła> <klasa> <przedmiot> [poziom] [wariant]");
  process.exit(2);
}
const school = SchoolIdSchema.parse(schoolArg);
const grade = Number(gradeArg);
const level = levelArg && levelArg !== "-" ? LevelSchema.parse(levelArg) : null;
const variant = variantArg ?? null;

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const store = new ContentStore(join(root, "content")).load();
const resolved = store.resolveSet(versionId, school, subjectId, level, variant, store.stageId(school, grade));
if (!resolved) {
  console.error(`Brak wymagań podstawy dla ${versionId}/${school}/${subjectId}${level ? `/${level}` : ""} — najpierw npm run content:import.`);
  process.exit(1);
}
const draft = generateTextbook({ set: resolved.set, versionId, school, grade, subject: store.subject(subjectId), level, variant });
const dir = join(root, "content/textbooks", draft.id);
if (existsSync(join(dir, "textbook.json"))) {
  console.error(`Podręcznik ${draft.id} już istnieje.`);
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const manifest = {
  ...draft,
  subtitle: null,
  version: "0.1.0",
  status: "w-budowie",
  updated: today,
  authors: ["Zespół Podręcznik XXI"],
  description: "Rozkład materiału w budowie — wygenerowany z podstawy programowej, do przeredagowania przez zespół przedmiotowy.",
  chapters: draft.chapters.map((c) => ({ ...c, lessons: c.lessons.map(({ hasContent: _h, ...l }) => l) })),
};
mkdirSync(join(dir, "lessons"), { recursive: true });
writeFileSync(join(dir, "textbook.json"), `${JSON.stringify(manifest, null, 2)}\n`);
writeFileSync(
  join(dir, "CHANGELOG.md"),
  `# ${manifest.title} — ${draft.id}\n\nWszystkie istotne zmiany w tym podręczniku. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje: [SemVer](https://semver.org/lang/pl/).\n\n## [0.1.0] — ${today}\n\n- Szkielet spisu treści wygenerowany z podstawy programowej (${resolved.resolvedFrom}).\n`,
);
console.log(`✓ utworzono content/textbooks/${draft.id}/ (${manifest.chapters.length} rozdziałów, ${manifest.chapters.reduce((a, c) => a + c.lessons.length, 0)} tematów)`);
