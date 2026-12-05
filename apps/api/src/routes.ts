import type { FastifyInstance } from "fastify";
import {
  countRequirements,
  flattenRequirements,
  gradeLabel,
  LevelSchema,
  SchoolIdSchema,
  schoolYearOf,
  StageIdSchema,
  textbookId,
  textbookPath,
  type CatalogResponse,
  type GlossaryResponse,
  type ImplementationResponse,
  type Level,
  type LessonResponse,
  type MapCell,
  type MapResponse,
  type MapRow,
  type MapTextbookRef,
  type OfferingsResponse,
  type RequirementSetResponse,
  type SchoolId,
  type SearchHit,
  type SearchResponse,
  type SubjectOffer,
  type TocResponse,
} from "@podrecznik/shared";
import { z } from "zod";
import type { ContentStore } from "./content/store.js";
import { generateTextbook, gradeCoverage } from "./content/toc.js";

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l")
    .toLowerCase();

const LevelParam = z
  .union([LevelSchema, z.literal(""), z.literal("-")])
  .optional()
  .transform((v): Level | null => (v === "podstawowy" || v === "rozszerzony" ? v : null));

export function registerRoutes(app: FastifyInstance, getStore: () => ContentStore) {
  app.get("/api/health", async () => {
    const store = getStore();
    return {
      ok: true,
      revision: store.revision,
      loadedAt: store.loadedAt.toISOString(),
      issues: store.issues.length,
    };
  });

  /** Problemy walidacji treści — przydatne dla autorów i agentów. */
  app.get("/api/content/issues", async () => getStore().issues);

  app.get("/api/catalog", async (): Promise<CatalogResponse> => {
    const store = getStore();
    const schoolOrder = new Map(store.schools.map((x, i) => [x.id, i]));
    const textbooks = [...store.textbooks.values()]
      .map(({ manifest: m, sceneLessons }) => {
        const lessons = m.chapters.flatMap((c) => c.lessons);
        return {
          id: m.id,
          versionId: m.versionId,
          school: m.school,
          grade: m.grade,
          subjectId: m.subjectId,
          level: m.level,
          title: m.title,
          subtitle: m.subtitle ?? null,
          description: m.description,
          chapters: m.chapters.length,
          totalLessons: lessons.length,
          lessonsWithContent: lessons.filter((l) => l.hasContent).length,
          lessonsWithScene: sceneLessons.size,
        };
      })
      // najpierw szkoła podstawowa, potem liceum; w szkole klasami, potem tytułem
      .sort(
        (a, b) =>
          (schoolOrder.get(a.school) ?? 9) - (schoolOrder.get(b.school) ?? 9) ||
          a.grade - b.grade ||
          a.title.localeCompare(b.title, "pl"),
      );
    return {
      versions: store.versions,
      schools: store.schools,
      subjects: store.subjects,
      textbooks,
      stats: store.stats(),
      contentRevision: store.revision,
    };
  });

  app.get("/api/implementation", async (): Promise<ImplementationResponse> => {
    const store = getStore();
    return {
      schoolYears: store.matrix?.schoolYears ?? [],
      matrix: store.matrix?.matrix ?? {},
      notes: store.matrix?.notes ?? null,
      verified: store.matrixVerified,
    };
  });

  app.get("/api/glossary", async (): Promise<GlossaryResponse> => {
    const store = getStore();
    return {
      entries: store.glossary,
      contentRevision: store.revision,
    };
  });

  /**
   * Mapa projektu: dla każdej podstawy, szkoły, klasy i przedmiotu — co już mamy (lekcje, rozkład materiału,
   * szkic z podstawy) i czego jeszcze nie. Jedno zapytanie na cały portal (kilkaset komórek).
   */
  app.get("/api/map", async (): Promise<MapResponse> => {
    const store = getStore();
    const order = new Map(store.subjects.map((x, i) => [x.id, i]));
    const versions = store.versions.map((ver) => {
      const totals = { cells: 0, withLessons: 0, withPlan: 0, sketches: 0, missing: 0, lessonsWithContent: 0, lessonsWithScene: 0, textbooks: 0 };
      const schools = store.schools.map((sch) => {
        const hasData = Boolean(store.index(ver.versionId, sch.id));
        const rows = new Map<string, MapRow>();
        for (const grade of sch.grades) {
          const { items } = store.offerings(ver.versionId, sch.id, grade);
          for (const group of items) {
            const first = group[0]!;
            const textbooks: MapTextbookRef[] = [];
            let hasRequirements = false;
            let sketchHref: string | null = null;
            for (const o of group) {
              const level = o.level ?? null;
              const variant = o.variant ?? null;
              const book = { versionId: ver.versionId, school: sch.id, grade, subjectId: o.subjectId, level, variant };
              const id = textbookId(book);
              const tb = store.textbooks.get(id);
              const href = textbookPath(book);
              if (tb && !textbooks.some((t) => t.id === id)) {
                const lessons = tb.manifest.chapters.flatMap((c) => c.lessons);
                textbooks.push({
                  id,
                  level,
                  variant,
                  title: tb.manifest.title,
                  version: tb.manifest.version,
                  status: tb.manifest.status,
                  chapters: tb.manifest.chapters.length,
                  totalLessons: lessons.length,
                  lessonsWithContent: lessons.filter((l) => l.hasContent).length,
                  lessonsWithScene: tb.sceneLessons.size,
                  href,
                });
              }
              if (store.resolveSet(ver.versionId, sch.id, o.subjectId, level, variant, o.stage)) {
                hasRequirements = true;
                sketchHref ??= href;
              }
            }
            const lessonsWithContent = textbooks.reduce((a, t) => a + t.lessonsWithContent, 0);
            const totalLessons = textbooks.reduce((a, t) => a + t.totalLessons, 0);
            const lessonsWithScene = textbooks.reduce((a, t) => a + t.lessonsWithScene, 0);
            const status: MapCell["status"] =
              lessonsWithContent > 0 ? "lekcje" : textbooks.length > 0 ? "rozklad" : hasRequirements ? "szkic" : "brak-danych";
            const best = [...textbooks].sort((a, b) => b.lessonsWithContent - a.lessonsWithContent)[0];
            const outOfScope = store.subject(first.subjectId)?.outOfScope === true;
            const gradeOutOfScope = sch.id === "sp" && grade <= 3;
            const cell: MapCell = {
              grade,
              status,
              href: best?.href ?? sketchHref,
              totalLessons,
              lessonsWithContent,
              lessonsWithScene,
              textbooks,
              levels: [...new Set(group.map((o) => o.level ?? null))],
              variants: new Set(group.map((o) => o.variant ?? null)).size,
              ...(gradeOutOfScope ? { outOfScope: true } : {}),
            };
            totals.lessonsWithContent += lessonsWithContent;
            totals.lessonsWithScene += lessonsWithScene;
            totals.textbooks += textbooks.length;
            // przedmioty i klasy poza planem projektu (w tym kl. I–III SP) nie wchodzą do licznika pól („X z Y pól ma lekcje”)
            if (!outOfScope && !gradeOutOfScope) {
              totals.cells++;
              if (status === "lekcje") totals.withLessons++;
              else if (status === "rozklad") totals.withPlan++;
              else if (status === "szkic") totals.sketches++;
              else totals.missing++;
            }
            const row = rows.get(first.subjectId) ?? {
              subjectId: first.subjectId,
              name: store.subject(first.subjectId)?.name ?? first.name,
              outOfScope,
              cells: [],
            };
            row.cells.push(cell);
            rows.set(first.subjectId, row);
          }
        }
        return {
          school: sch.id,
          name: sch.name,
          grades: sch.grades,
          hasData,
          rows: [...rows.values()].sort((a, b) => (order.get(a.subjectId) ?? 999) - (order.get(b.subjectId) ?? 999)),
        };
      });
      return {
        versionId: ver.versionId,
        shortName: ver.shortName,
        status: ver.status,
        verified: ver.verified ?? false,
        schools,
        totals,
      };
    });
    return { versions, contentRevision: store.revision };
  });

  app.get("/api/offerings", async (req, reply): Promise<OfferingsResponse | undefined> => {
    const q = z
      .object({
        versionId: z.string(),
        school: SchoolIdSchema,
        grade: z.coerce.number().int().min(1).max(8),
      })
      .safeParse(req.query);
    if (!q.success) {
      reply.code(400).send({ error: z.prettifyError(q.error) });
      return;
    }
    const { versionId, school, grade } = q.data;
    const store = getStore();
    const { stage, items } = store.offerings(versionId, school, grade);
    const prevVersion = store.versions.filter((v) => v.versionId < versionId).at(-1)?.versionId;
    const prevIndex = prevVersion ? store.index(prevVersion, school) : null;
    const subjects: SubjectOffer[] = items.map((group) => {
      const first = group[0]!;
      let requirementCount = 0;
      let hasRequirements = false;
      for (const o of group) {
        const r = store.resolveSet(versionId, school, o.subjectId, o.level ?? null, o.variant ?? null, o.stage);
        if (r) {
          hasRequirements = true;
          requirementCount = Math.max(requirementCount, countRequirements(r.set.sections));
        }
      }
      const hasCuratedTextbook = group.some((o) =>
        store.textbooks.has(
          textbookId({ versionId, school, grade, subjectId: o.subjectId, level: o.level ?? null, variant: o.variant ?? null }),
        ),
      );
      return {
        subjectId: first.subjectId,
        name: store.subject(first.subjectId)?.name ?? first.name,
        stage: first.stage,
        levels: [...new Set(group.map((o) => o.level ?? null))],
        variants: [...new Set(group.map((o) => o.variant ?? null))],
        grades: first.grades,
        changed: group.some((o) => o.changed),
        isNew: prevIndex ? !prevIndex.subjects.some((o) => o.subjectId === first.subjectId) : false,
        changeNote: group.map((o) => o.changeNote).filter(Boolean).join(" ") || null,
        inheritsFrom: first.inheritsFrom ?? null,
        hasRequirements,
        hasCuratedTextbook,
        requirementCount,
      };
    });
    const order = new Map(store.subjects.map((s, i) => [s.id, i]));
    subjects.sort((a, b) => (order.get(a.subjectId) ?? 999) - (order.get(b.subjectId) ?? 999));
    return {
      versionId,
      school,
      grade,
      stage: stage?.id ?? null,
      subjects,
      notice: store.index(versionId, school)
        ? null
        : "Dla tej wersji podstawy i typu szkoły dane są jeszcze w przygotowaniu.",
    };
  });

  app.get("/api/curricula/:versionId/:school/:subjectId", async (req, reply): Promise<RequirementSetResponse | undefined> => {
    const p = z
      .object({ versionId: z.string(), school: SchoolIdSchema, subjectId: z.string() })
      .safeParse(req.params);
    const q = z
      .object({ level: LevelParam, variant: z.string().optional(), stage: StageIdSchema.optional() })
      .safeParse(req.query);
    if (!p.success || !q.success) {
      reply.code(400).send({ error: "Nieprawidłowe parametry" });
      return;
    }
    const store = getStore();
    const r = store.resolveSet(p.data.versionId, p.data.school, p.data.subjectId, q.data.level, q.data.variant ?? null, q.data.stage);
    if (!r) {
      reply.code(404).send({ error: "Brak danych podstawy programowej dla tej konfiguracji" });
      return;
    }
    const { set, resolvedFrom } = r;
    return {
      versionId: p.data.versionId,
      resolvedFrom,
      school: set.school,
      stage: set.stage,
      subjectId: set.subjectId,
      subjectName: set.subjectName,
      level: set.level,
      variant: set.variant,
      grades: set.grades,
      description: set.description ?? null,
      source: set.source as Record<string, string | null | undefined>,
      generalGoals: set.generalGoals,
      sections: set.sections,
      conditions: set.conditions ?? null,
      extraction: (set.extraction as Record<string, string | null | undefined> | null) ?? null,
      requirementCount: countRequirements(set.sections),
    };
  });

  app.get("/api/toc/:versionId/:school/:grade/:subjectId", async (req, reply): Promise<TocResponse | undefined> => {
    const p = z
      .object({
        versionId: z.string(),
        school: SchoolIdSchema,
        grade: z.coerce.number().int().min(1).max(8),
        subjectId: z.string(),
      })
      .safeParse(req.params);
    const q = z.object({ level: LevelParam, variant: z.string().optional() }).safeParse(req.query);
    if (!p.success || !q.success) {
      reply.code(400).send({ error: "Nieprawidłowe parametry" });
      return;
    }
    const { versionId, school, grade, subjectId } = p.data;
    const level = q.data.level;
    const variant = q.data.variant ?? null;
    const store = getStore();
    const subject = store.subject(subjectId);
    const version = store.version(versionId);
    const resolved = store.resolveSet(versionId, school, subjectId, level, variant, store.stageId(school, grade));
    const id = textbookId({ versionId, school, grade, subjectId, level, variant });
    const curated = store.curatedTextbook(id);

    const index = resolved ? store.requirementIndex(resolved.set) : {};

    if (curated) {
      const manifest = curated.manifest;
      // pokrycie liczymy z planu wszystkich opracowanych podręczników etapu (ten sam przedmiot, zakres i wariant)
      const lessonCodes = new Map<number, Set<string>>();
      // wymagania, które cykl celowo zostawia bez własnej lekcji – wpis w dowolnym podręczniku cyklu działa dla wszystkich klas
      const withoutLesson = new Set<string>();
      for (const g of resolved?.set.grades ?? [grade]) {
        const sibling = g === grade ? curated : store.curatedTextbook(textbookId({ versionId, school, grade: g, subjectId, level, variant }));
        if (!sibling) continue;
        const codes = new Set<string>();
        for (const ch of sibling.manifest.chapters) for (const l of ch.lessons) if (l.hasContent) for (const c of l.requirements) codes.add(c);
        lessonCodes.set(g, codes);
        for (const w of sibling.manifest.withoutLesson) for (const c of w.codes) withoutLesson.add(c);
      }
      const coverage = resolved ? gradeCoverage(resolved.set, grade, subject, lessonCodes, withoutLesson) : { total: 0, covered: 0 };
      return {
        textbook: manifest,
        origin: "curated",
        subject,
        version,
        requirements: {
          available: Boolean(resolved),
          resolvedFrom: resolved?.resolvedFrom ?? null,
          total: coverage.total,
          covered: coverage.covered,
          index,
        },
        notice: resolved ? null : "Podręcznik istnieje, ale baza wiedzy nie ma jeszcze wymagań tej podstawy — powiązania z wymaganiami pokażą się po imporcie.",
      };
    }

    if (!resolved) {
      reply.code(404).send({
        error: "Brak danych",
        notice: "Nie mamy jeszcze wymagań podstawy programowej ani podręcznika dla tej konfiguracji.",
      });
      return;
    }

    const textbook = generateTextbook({ set: resolved.set, versionId, school, grade, subject, level, variant });
    const total = textbook.chapters.reduce((acc, c) => acc + c.lessons.reduce((a, l) => a + l.requirements.length, 0), 0);
    return {
      textbook,
      origin: "generated",
      subject,
      version,
      requirements: { available: true, resolvedFrom: resolved.resolvedFrom, total, covered: 0, index },
      notice: null,
    };
  });

  app.get("/api/lessons/:textbookId/:lessonId", async (req, reply): Promise<LessonResponse | undefined> => {
    const p = z.object({ textbookId: z.string(), lessonId: z.string() }).safeParse(req.params);
    if (!p.success) {
      reply.code(400).send({ error: "Nieprawidłowe parametry" });
      return;
    }
    const store = getStore();
    const found = store.readLesson(p.data.textbookId, p.data.lessonId);
    if (!found) {
      reply.code(404).send({ error: "Lekcja nie istnieje (jeszcze)" });
      return;
    }
    const m = found.entry.manifest;
    const resolved = store.resolveSet(m.versionId, m.school, m.subjectId, m.level, m.variant, store.stageId(m.school, m.grade));
    const idx = resolved ? store.requirementIndex(resolved.set) : {};
    const flat = m.chapters.flatMap((c) => c.lessons);
    const i = flat.findIndex((l) => l.id === p.data.lessonId);
    const neighbour = (j: number) => {
      const l = flat[j];
      return l ? { id: l.id, title: l.title, hasContent: l.hasContent } : null;
    };
    return {
      textbookId: m.id,
      lessonId: p.data.lessonId,
      frontmatter: found.frontmatter,
      markdown: found.markdown,
      requirements: found.frontmatter.requirements.map((code) => ({ code, text: idx[code] ?? "" })),
      prev: i > 0 ? neighbour(i - 1) : null,
      next: i >= 0 ? neighbour(i + 1) : null,
    };
  });

  app.get("/api/search", async (req): Promise<SearchResponse> => {
    const q = String((req.query as Record<string, unknown>).q ?? "").trim();
    const store = getStore();
    if (q.length < 2) return { q, hits: [] };
    // Polska fleksja: dla dłuższych słów porównujemy rdzeń (fotosynteza ≈ fotosyntezy ≈ fotosyntezę),
    // a wszystkie słowa zapytania muszą wystąpić (AND).
    const stems = normalize(q)
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => (w.length >= 6 ? w.slice(0, w.length - 2) : w));
    const matchText = (text: string) => {
      const t = normalize(text);
      return stems.every((st) => t.includes(st));
    };
    const hits: SearchHit[] = [];
    // ta sama lekcja bywa w podręcznikach dwóch podstaw – wynik mówi, do której należy, a obowiązująca idzie pierwsza
    const year = schoolYearOf();
    const laterYears = (store.matrix?.schoolYears ?? []).filter((y) => y > year);
    const curriculumOf = (versionId: string, school: SchoolId, grade: number): SearchHit["curriculum"] => {
      const at = (y: string) => store.matrix?.matrix[y]?.[school]?.[String(grade)];
      if (at(year) === versionId) return "obecna";
      return laterYears.some((y) => at(y) === versionId) ? "nowa" : null;
    };

    const readySubjects = new Set<string>();
    for (const t of store.textbooks.values()) {
      if (t.manifest.chapters.some((c) => c.lessons.some((l) => l.hasContent))) {
        readySubjects.add(t.manifest.subjectId);
      }
    }

    for (const s of store.subjects) {
      if (matchText(s.name)) {
        const hasReady = readySubjects.has(s.id);
        hits.push({
          kind: "subject",
          title: s.name,
          snippet: s.tagline,
          subjectId: s.id,
          hasContent: hasReady,
          href: hasReady ? `/podreczniki?przedmiot=${s.id}` : `/nauka?subject=${s.id}`,
        });
      }
    }

    // Zbieramy pasujące lekcje i usuwamy duplikaty tej samej lekcji w obecnej oraz nowej podstawie programowej:
    // obowiązująca w tym roku szkolnym zawsze wygrywa; lekcja wyłącznie z nowej podstawy nadal pojawia się na liście.
    const lessonHits: SearchHit[] = [];
    const seenLessons = new Map<string, number>();
    for (const t of store.textbooks.values()) {
      const m = t.manifest;
      const curriculum = curriculumOf(m.versionId, m.school, m.grade);
      const book = `${m.title}, ${gradeLabel(m.school, m.grade)}${m.school === "lo" ? " liceum" : ""}${m.level === "rozszerzony" ? " (rozszerzenie)" : ""}${curriculum === "nowa" ? " · nowa podstawa" : ""}`;
      for (const c of m.chapters) {
        const chapterMatch = matchText(c.title);
        for (const l of c.lessons) {
          const keywords = t.lessonKeywords.get(l.id) ?? [];
          const hit =
            matchText(l.title) ||
            (l.summary ? matchText(l.summary) : false) ||
            chapterMatch ||
            (keywords.length > 0 && matchText(keywords.join(" ")));
          if (!hit) continue;
          const item: SearchHit = {
            kind: "lesson",
            title: l.title,
            snippet: `${book} · ${l.summary ?? c.title}`,
            versionId: m.versionId,
            school: m.school,
            subjectId: m.subjectId,
            level: m.level,
            grade: m.grade,
            curriculum,
            hasContent: l.hasContent,
            hasScene: t.sceneLessons.has(l.id),
            href: l.hasContent
              ? `/lekcja/${m.id}/${l.id}`
              : `/podrecznik/${m.versionId}/${m.school}/${m.grade}/${m.subjectId}${m.level ? `?level=${m.level}` : ""}#${l.id}`,
          };
          const dedupKey = `${m.school}|${m.grade}|${m.subjectId}|${m.level ?? ""}|${l.id}`;
          const prevIdx = seenLessons.get(dedupKey);
          if (prevIdx === undefined) {
            seenLessons.set(dedupKey, lessonHits.length);
            lessonHits.push(item);
          } else {
            const prev = lessonHits[prevIdx]!;
            const prevScore = (prev.curriculum === "obecna" ? 4 : 0) + (prev.hasContent ? 2 : 0);
            const curScore = (item.curriculum === "obecna" ? 4 : 0) + (item.hasContent ? 2 : 0);
            if (curScore > prevScore) lessonHits[prevIdx] = item;
          }
        }
      }
    }
    hits.push(...lessonHits);
    for (const set of store.sets.values()) {
      for (const r of flattenRequirements(set.sections)) {
        if (hits.length > 120) break;
        if (matchText(r.text))
          hits.push({
            kind: "requirement",
            title: `${set.subjectName}${set.level ? ` (${set.level === "rozszerzony" ? "R" : "P"})` : ""} — ${r.code}`,
            snippet: r.text,
            versionId: set.versionId,
            school: set.school,
            subjectId: set.subjectId,
            level: set.level,
            code: r.code,
            href: `/podstawa/${set.versionId}/${set.school}/${set.subjectId}?${new URLSearchParams({
              ...(set.level ? { level: set.level } : {}),
              ...(set.variant ? { variant: set.variant } : {}),
              stage: set.stage,
              code: r.code,
            }).toString()}`,
          });
      }
    }
    const rank = { subject: 0, lesson: 1, requirement: 2 } as const;
    const readyFirst = (h: SearchHit) => (h.kind === "requirement" ? 0 : h.hasContent ? 0 : 1);
    const late = (h: SearchHit) => (h.kind === "lesson" && h.curriculum !== "obecna" ? 1 : 0);
    hits.sort((a, b) => rank[a.kind] - rank[b.kind] || readyFirst(a) - readyFirst(b) || late(a) - late(b));
    return { q, hits: hits.slice(0, 80) };
  });
}
