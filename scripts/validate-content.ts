/**
 * Walidacja całej treści w content/ (to samo, co robi serwer przy starcie).
 * Użycie: npm run content:validate   — kod wyjścia 1, jeśli są problemy.
 */
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { flattenRequirements } from "@podrecznik/shared";
import { parse as parseYaml } from "yaml";
import { ContentStore } from "../apps/api/src/content/store.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const store = new ContentStore(join(root, "content")).load();
const issues = [...store.issues];
const warnings: { file: string; message: string }[] = [];

// powiązania lekcji z wymaganiami: każdy kod musi istnieć w podstawie
for (const { manifest } of store.textbooks.values()) {
  const resolved = store.resolveSet(
    manifest.versionId,
    manifest.school,
    manifest.subjectId,
    manifest.level,
    manifest.variant,
    store.stageId(manifest.school, manifest.grade),
  );
  if (!resolved) {
    warnings.push({ file: `textbooks/${manifest.id}`, message: "brak zestawu wymagań dla tego podręcznika (kody wymagań nie są sprawdzane)" });
    continue;
  }
  const codes = new Set(flattenRequirements(resolved.set.sections).map((r) => r.code));
  for (const ch of manifest.chapters)
    for (const l of ch.lessons)
      for (const c of l.requirements)
        if (!codes.has(c)) issues.push({ file: `textbooks/${manifest.id}`, message: `lekcja ${l.id}: nieznany kod wymagania ${c}` });
  for (const w of manifest.withoutLesson)
    for (const c of w.codes)
      if (!codes.has(c)) issues.push({ file: `textbooks/${manifest.id}`, message: `withoutLesson: nieznany kod wymagania ${c}` });
}

// widżety w lekcjach: każdy blok ```quiz|fraction|… musi być poprawnym YAML-em
const WIDGETS = [
  "quiz",
  "fraction",
  "flashcards",
  "reveal",
  "callout",
  "numberline",
  "timeline",
  "match",
  "order",
  "scene",
  "steps",
  "derivation",
  "recap",
];
const SCENES_DIR = join(root, "apps/web/src/scenes");

/** Niezamknięty wzór: nieparzysta liczba znaków $ (poza \$) – KaTeX pokaże wtedy surowy tekst z dolarami. */
function unclosedMath(value: unknown): boolean {
  if (typeof value !== "string") return false;
  return (value.replace(/\\\$/g, "").match(/\$/g)?.length ?? 0) % 2 === 1;
}

function checkMathFields(obj: Record<string, unknown>, fields: readonly string[], prefix: string): string[] {
  return fields.filter((f) => unclosedMath(obj[f])).map((f) => `${prefix}.${f}: niezamknięty wzór (nieparzysta liczba znaków $)`);
}

function checkDerivationSteps(rawSteps: unknown, prefix: string): string[] {
  const errs: string[] = [];
  if (!Array.isArray(rawSteps) || rawSteps.length === 0) {
    return [`${prefix}: oczekiwano niepustej listy kroków`];
  }
  const stringFields = ["label", "text", "eq", "note", "op", "why"] as const;
  rawSteps.forEach((st, i) => {
    if (!st || typeof st !== "object" || Array.isArray(st)) {
      errs.push(`${prefix}[${i}]: oczekiwano obiektu kroku`);
      return;
    }
    const obj = st as Record<string, unknown>;
    for (const f of stringFields) {
      if (obj[f] !== undefined && typeof obj[f] !== "string") {
        errs.push(`${prefix}[${i}].${f}: oczekiwano napisu`);
      }
    }
    if (!obj.eq && !obj.text && !obj.label) {
      errs.push(`${prefix}[${i}]: krok musi zawierać co najmniej eq, text albo label`);
    }
    errs.push(...checkMathFields(obj, ["label", "text", "note", "op", "why"], `${prefix}[${i}]`));
    // eq to czysty LaTeX (widżet sam dokłada $$ … $$) – dolar w środku rozbija blok wzoru
    if (typeof obj.eq === "string") {
      const inner = obj.eq.trim().replace(/^\$\$?/, "").replace(/\$\$?$/, "");
      if (/(^|[^\\])\$/.test(inner)) errs.push(`${prefix}[${i}].eq: pole eq to czysty LaTeX – bez znaków $ w środku`);
    }
  });
  return errs;
}

/** Czysty LaTeX (pola eq, task, final): widżet sam dokłada $ – dolar w środku rozbija wzór. */
function checkPureLatex(value: unknown, where: string): string[] {
  if (value === undefined) return [];
  if (typeof value !== "string") return [`${where}: oczekiwano napisu`];
  const inner = value.trim().replace(/^\$\$?/, "").replace(/\$\$?$/, "");
  return /(^|[^\\])\$/.test(inner) ? [`${where}: to czysty LaTeX – bez znaków $ w środku`] : [];
}

/** Podpunkty `parts` (każdy we własnej karcie) albo skrót task/idea/final dla jednego zadania. */
function checkParts(spec: Record<string, unknown>, prefix: string): string[] {
  const errs: string[] = [];
  errs.push(...checkPureLatex(spec.task, `${prefix}.task`), ...checkPureLatex(spec.final, `${prefix}.final`));
  errs.push(...checkMathFields(spec, ["idea"], prefix));
  if (spec.parts === undefined) return errs;
  if (!Array.isArray(spec.parts) || spec.parts.length === 0) return [...errs, `${prefix}.parts: oczekiwano niepustej listy podpunktów`];
  (spec.parts as unknown[]).forEach((raw, i) => {
    const where = `${prefix}.parts[${i}]`;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      errs.push(`${where}: oczekiwano obiektu podpunktu`);
      return;
    }
    const part = raw as Record<string, unknown>;
    errs.push(...checkPureLatex(part.task, `${where}.task`), ...checkPureLatex(part.final, `${where}.final`));
    errs.push(...checkMathFields(part, ["label", "idea"], where));
    if (part.steps !== undefined) errs.push(...checkDerivationSteps(part.steps, `${where}.steps`));
    if (part.steps === undefined && !part.final) errs.push(`${where}: podpunkt potrzebuje kroków (steps) albo wyniku (final)`);
  });
  return errs;
}

function checkFigure(value: unknown, where: string): string[] {
  if (value === undefined) return [];
  if (!value || typeof value !== "object") return [where + ": oczekiwano rysunku"];
  const { model, alt } = value as Record<string, unknown>;
  const errors: string[] = [];
  if (typeof model !== "string" || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(model) ||
      !existsSync(join(SCENES_DIR, model + ".figure.tsx"))) {
    errors.push(where + ": nieznany model rysunku " + String(model));
  }
  if (typeof alt !== "string" || !alt.trim()) errors.push(where + ": brak opisu alternatywnego");
  return errors;
}

/** Dodatkowe sprawdzenia widżetów, które odwołują się do kodu (sceny) lub mają wymagane pola. */
function checkWidget(name: string, spec: Record<string, unknown>): string[] {
  const errs: string[] = [];
  if (name === "scene") {
    if (spec.experiment !== undefined) {
      if (typeof spec.experiment !== "string" || !spec.experiment.trim()) errs.push("experiment: wymagane pytanie");
      else errs.push(...checkMathFields(spec, ["experiment"], "scene"));
    }
    const model = spec.model;
    if (typeof model !== "string" || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(model)) return ["pole model: oczekiwano <przedmiot>/<nazwa>"];
    const file = join(SCENES_DIR, `${model}.scene.tsx`);
    if (!existsSync(file)) return [`brak pliku sceny apps/web/src/scenes/${model}.scene.tsx`];
    // id mogą być w pliku sceny albo w plikach pomocniczych tego przedmiotu (np. tablice elementów)
    const dir = join(SCENES_DIR, model.split("/")[0]!);
    const code = readdirSync(dir)
      .filter((f) => /\.tsx?$/.test(f))
      .map((f) => readFileSync(join(dir, f), "utf8"))
      .join("\n");
    const ids = new Set<string>();
    const parts = (spec.parts ?? []) as { id?: unknown; name?: unknown }[];
    if (!Array.isArray(parts)) errs.push("parts: oczekiwano listy");
    else
      for (const p of parts) {
        if (typeof p?.id !== "string" || typeof p?.name !== "string") {
          errs.push("parts: każdy element potrzebuje id i name");
          continue;
        }
        ids.add(p.id);
        if (!code.includes(`"${p.id}"`)) errs.push(`parts: scena ${model} nie ma elementu "${p.id}"`);
      }
    const steps = (spec.steps ?? []) as { text?: unknown; focus?: unknown; state?: Record<string, unknown> }[];
    if (!Array.isArray(steps)) errs.push("steps: oczekiwano listy");
    else
      steps.forEach((st, i) => {
        if (typeof st?.text !== "string") errs.push(`steps[${i}]: brak text`);
        if (typeof st?.focus === "string" && !code.includes(`"${st.focus}"`))
          errs.push(`steps[${i}].focus: scena ${model} nie ma elementu "${st.focus}"`);
      });
    const controls = (spec.controls ?? []) as {
      id?: unknown; label?: unknown; type?: unknown; min?: number; max?: number; step?: number; playbackSeconds?: number;
      options?: { value: unknown }[];
    }[];
    if (!Array.isArray(controls)) errs.push("controls: oczekiwano listy");
    else
      for (const c of controls) {
        if (typeof c?.id !== "string" || typeof c?.label !== "string") errs.push("controls: każdy element potrzebuje id i label");
        if (c?.playbackSeconds !== undefined && (c.type !== "slider" || typeof c.playbackSeconds !== "number" ||
            !Number.isFinite(c.playbackSeconds) || c.playbackSeconds <= 0 || typeof c.step !== "number" || c.step <= 0 ||
            typeof c.min !== "number" || typeof c.max !== "number" || c.max <= c.min))
          errs.push("playbackSeconds: wymagany suwak z dodatnim krokiem, zakresem i czasem odtwarzania");
        if (c?.type !== undefined && !["slider", "toggle", "choice"].includes(c.type as string))
          errs.push(`controls: nieznany typ ${String(c.type)} (slider | toggle | choice)`);
      }
    if (spec.syncSteps !== undefined && typeof spec.syncSteps !== "boolean")
      errs.push("syncSteps: wymagana wartość logiczna");
    if (spec.syncSteps && Array.isArray(steps) && Array.isArray(controls)) {
      const control = controls[0];
      if (typeof control?.id !== "string" || !steps.length || control.playbackSeconds || !spec.experiment) {
        errs.push("syncSteps: potrzebne są kroki, główna kontrolka bez odtwarzania i pytanie experiment");
      } else {
        const { id, options } = control;
        const ids = controls.map(c => c?.id);
        if (new Set(ids).size !== ids.length)
          errs.push("syncSteps: powtórzone id kontrolki");
        for (const extra of controls.slice(1)) {
          const key = extra?.id;
          if (typeof key === "string" && steps.some(s => s?.state && key in s.state))
            errs.push(`syncSteps: krok nie może zmieniać dodatkowej kontrolki ${key}`);
        }
        const values = steps.map((step) => step?.state?.[id]);
        if (values.includes(undefined) || new Set(values).size !== values.length)
          errs.push("syncSteps: każdy krok musi mieć inną wartość kontrolki");
        if (control.type === "choice" && (!Array.isArray(options) ||
            values.some(value => !options.some(option => option?.value === value)) ||
            options.some(option => !values.includes(option?.value))))
          errs.push("syncSteps: opcje wyboru i ustawienia kroków muszą się pokrywać");
      }
    }
    // Model ze „Świata 3D” ma własny pokaz krok po kroku i własne podpisy, więc lekcja nie musi ich dopisywać.
    const ownShow = readFileSync(file, "utf8").includes('import("swiat-3d")');
    if (parts.length === 0 && steps.length === 0 && controls.length === 0 && !ownShow)
      errs.push("scena bez parts, steps i controls — dodaj elementy do odkrycia, przewodnik albo suwaki");
  }
  if (name === "steps") {
    if (!Array.isArray(spec.steps) || spec.steps.length === 0) errs.push("steps: oczekiwano niepustej listy kroków");
  }
  if ((name === "derivation" || name === "reveal") && spec.prediction !== undefined) {
    const p = spec.prediction as Record<string, unknown>;
    if (!p || typeof p.question !== "string" || !p.question.trim() || !Array.isArray(p.choices)) {
      errs.push("prediction: wymagane pytanie i lista odpowiedzi");
    } else {
      errs.push(...checkMathFields(p, ["question"], "prediction"), ...checkFigure(p.figure, "prediction.figure"));
      if (p.choices.length < 2 || p.choices.filter(c => c?.correct === true).length !== 1 ||
          new Set(p.choices.map(c => c?.label)).size !== p.choices.length)
        errs.push("prediction: wymagane różne odpowiedzi i dokładnie jedna poprawna");
      p.choices.forEach((c, i) => {
        if (typeof c?.correct !== "boolean" || typeof c.label !== "string" || !c.label.trim() ||
            typeof c.feedback !== "string" || !c.feedback.trim()) errs.push("prediction: niepełna odpowiedź " + i);
        else {
          errs.push(...checkMathFields(c, ["label", "feedback"], `prediction.choices[${i}]`));
          if (c.label.includes("$") && (typeof c.spoken !== "string" || !c.spoken.trim()))
            errs.push("prediction: odpowiedź ze wzorem wymaga opisu słownego dla czytnika ekranu");
        }
      });
    }
  }
  if (name === "derivation") {
    if (spec.parts === undefined || spec.steps !== undefined) errs.push(...checkDerivationSteps(spec.steps, "steps"));
    errs.push(...checkParts(spec, "derivation"));
    errs.push(...checkMathFields(spec, ["title", "intro", "result"], "derivation"));
  }
  if (name === "quiz") {
    const questions = Array.isArray(spec.questions) ? spec.questions : [spec];
    questions.forEach((q, i) => errs.push(...checkFigure(q?.figure, "quiz[" + i + "].figure")));
  }
  if (name === "reveal") {
    errs.push(...checkFigure(spec.figure, "reveal.figure"), ...checkFigure(spec.solutionFigure, "reveal.solutionFigure"));
    if (typeof spec.prompt !== "string" || !spec.prompt.trim()) {
      errs.push("reveal: brak treści prompt");
    }
    const hasAnswer = typeof spec.answer === "string" && spec.answer.trim().length > 0;
    const hasSteps =
      (Array.isArray(spec.steps) && spec.steps.length > 0) || (Array.isArray(spec.parts) && spec.parts.length > 0);
    if (!hasAnswer && !hasSteps) {
      errs.push("reveal: wymagane jest pole answer albo niepusta lista steps / parts");
    }
    errs.push(...checkParts(spec, "reveal"));
    if (spec.steps !== undefined) {
      errs.push(...checkDerivationSteps(spec.steps, "reveal.steps"));
    }
    errs.push(...checkMathFields(spec, ["title", "prompt", "hint", "intro", "result", "answer"], "reveal"));
  }
  if (name === "recap") {
    errs.push(...checkMathFields(spec, ["title", "prompt"], "recap"));
    if (!Array.isArray(spec.tabs) || spec.tabs.length === 0) {
      errs.push("recap: oczekiwano niepustej listy zakładek (tabs)");
    } else {
      (spec.tabs as Record<string, unknown>[]).forEach((t, i) => {
        if (!t || typeof t !== "object") {
          errs.push(`recap.tabs[${i}]: oczekiwano obiektu`);
          return;
        }
        if (typeof t.label !== "string" || !t.label.trim()) errs.push(`recap.tabs[${i}]: brak label`);
        if (typeof t.text !== "string" || !t.text.trim()) errs.push(`recap.tabs[${i}]: brak text`);
        errs.push(...checkMathFields(t, ["label", "text"], `recap.tabs[${i}]`));
        if (t.link !== undefined && (typeof t.link !== "string" || !/^(\/|https?:\/\/)/.test(t.link)))
          errs.push(`recap.tabs[${i}]: link musi zaczynać się od / (lekcja portalu) albo od http(s)://`);
        if (typeof t.link === "string" && t.link.startsWith("/lekcja/")) {
          const m = /^\/lekcja\/([^/#]+)\/([^/#]+)(?:#.*)?$/.exec(t.link);
          if (!m) {
            errs.push(`recap.tabs[${i}]: nieprawidłowy adres lekcji ${t.link}`);
          } else {
            const tb = store.curatedTextbook(m[1]!);
            const lesson = tb?.manifest.chapters.flatMap((c) => c.lessons).find((l) => l.id === m[2]!);
            if (!lesson || !lesson.hasContent) {
              errs.push(`recap.tabs[${i}]: docelowa lekcja ${m[1]}/${m[2]} nie istnieje lub nie ma treści`);
            }
          }
        }
      });
    }
  }
  if (name === "match" && Array.isArray(spec.pairs)) {
    for (const p of spec.pairs as Record<string, unknown>[]) {
      const extra = Object.keys(p ?? {}).filter((k) => k !== "left" && k !== "right");
      if (extra.length) errs.push(`match: nieoczekiwane klucze (${extra.join(", ")}) – prawdopodobnie przecinek bez cudzysłowów w zapisie { left, right }`);
    }
  }
  if (name === "flashcards" && Array.isArray(spec.cards)) {
    for (const c of spec.cards as Record<string, unknown>[]) {
      const extra = Object.keys(c ?? {}).filter((k) => k !== "front" && k !== "back");
      if (extra.length) errs.push(`flashcards: nieoczekiwane klucze (${extra.join(", ")}) – prawdopodobnie przecinek bez cudzysłowów w zapisie { front, back }`);
    }
  }
  return errs;
}
for (const { manifest, dir } of store.textbooks.values()) {
  for (const ch of manifest.chapters)
    for (const l of ch.lessons) {
      const file = join(dir, "lessons", `${l.id}.md`);
      if (!existsSync(file)) continue;
      const src = readFileSync(file, "utf8");
      const re = /^```([\w-]+)\n([\s\S]*?)^```/gm;
      for (let m = re.exec(src); m; m = re.exec(src)) {
        if (!WIDGETS.includes(m[1]!)) continue;
        try {
          const spec = parseYaml(m[2]!);
          if (!spec || typeof spec !== "object") throw new Error("pusty widżet");
          const extra = checkWidget(m[1]!, spec as Record<string, unknown>);
          if (extra.length) throw new Error(extra.join("; "));
        } catch (err) {
          const line = src.slice(0, m.index).split("\n").length;
          issues.push({ file: `textbooks/${manifest.id}/lessons/${l.id}.md:${line}`, message: `widżet ${m[1]}: ${(err as Error).message.split("\n")[0]}` });
        }
      }
      // wzór w osobnej linii: `$$` w osobnych liniach – jednoliniowe `$$…$$` remark-math 6 wstawia w tekst (bez przewijania na telefonie)
      let inFence = false;
      src.split("\n").forEach((line, i) => {
        if (/^(```|~~~)/.test(line)) inFence = !inFence;
        else if (!inFence && /^\$\$.+\$\$\s*$/.test(line))
          issues.push({ file: `textbooks/${manifest.id}/lessons/${l.id}.md:${i + 1}`, message: "wzór $$…$$ w jednej linii wyświetli się w tekście – zapisz $$ w osobnych liniach (CONTENT_GUIDE)" });
      });
      try {
        store.readLesson(manifest.id, l.id);
      } catch (err) {
        issues.push({ file: `textbooks/${manifest.id}/lessons/${l.id}.md`, message: (err as Error).message });
      }
    }
}

// słownik pojęć: weryfikacja unikalności ID oraz istnienia docelowych lekcji
const seenTerms = new Set<string>();
for (const entry of store.glossary) {
  if (seenTerms.has(entry.id)) {
    issues.push({ file: "catalog/glossary.json", message: `zduplikowane id pojęcia: ${entry.id}` });
  }
  seenTerms.add(entry.id);
  if (entry.lessonHref) {
    const m = /^\/lekcja\/([^/#]+)\/([^/#]+)(?:#.*)?$/.exec(entry.lessonHref);
    if (!m) {
      issues.push({ file: "catalog/glossary.json", message: `pojęcie ${entry.id}: nieprawidłowy adres lekcji ${entry.lessonHref}` });
    } else {
      const tb = store.curatedTextbook(m[1]!);
      const lesson = tb?.manifest.chapters.flatMap((c) => c.lessons).find((l) => l.id === m[2]!);
      if (!lesson || !lesson.hasContent) {
        issues.push({ file: "catalog/glossary.json", message: `pojęcie ${entry.id}: docelowa lekcja ${m[1]}/${m[2]} nie istnieje lub nie ma treści` });
      }
    }
  }
}

const s = store.stats();
console.log(`treść ${store.revision}: ${store.versions.length} wersji, ${s.requirementSets} zestawów wymagań, ${s.requirements} wymagań, ${s.curatedTextbooks} podręczników, ${s.lessonsWithContent} lekcji`);
for (const w of warnings) console.log(`  · ${w.file}: ${w.message}`);
if (issues.length) {
  for (const i of issues) console.log(`  ⚠ ${i.file}: ${i.message}`);
  process.exitCode = 1;
} else console.log("✓ treść poprawna");
