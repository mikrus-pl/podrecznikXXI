import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";
import type { GlossaryResponse, LessonResponse, MapResponse, OfferingsResponse, RequirementSetResponse, SearchResponse, TocResponse } from "@podrecznik/shared";
import { buildApp } from "../src/app.js";
import { ContentStore } from "../src/content/store.js";
import { cleanTitle, generateTextbook, gradeCoverage, lessonTitleFromRequirement, sectionsForGrade } from "../src/content/toc.js";

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), "fixtures/content");
let store: ContentStore;

beforeAll(() => {
  store = new ContentStore(FIXTURES).load();
});

describe("ContentStore", () => {
  it("ładuje treść bez problemów walidacji", () => {
    expect(store.issues).toEqual([]);
    expect(store.versions.map((v) => v.versionId)).toEqual(["pp2024", "pp2025"]);
    expect(store.sets.size).toBe(4);
    expect(store.textbooks.size).toBe(1);
  });

  it("rozwiązuje dziedziczenie wersji (pp2025 → pp2024)", () => {
    const r = store.resolveSet("pp2025", "sp", "historia", null, null);
    expect(r?.resolvedFrom).toBe("pp2024");
    expect(r?.set.sections).toHaveLength(5);
  });

  it("rozróżnia poziomy w liceum", () => {
    expect(store.resolveSet("pp2025", "lo", "fizyka", "rozszerzony", null)?.set.level).toBe("rozszerzony");
    expect(store.resolveSet("pp2025", "lo", "fizyka", null, null)).toBeNull();
  });

  it("oznacza lekcje z treścią", () => {
    const tb = store.curatedTextbook("pp2025-sp-5-historia")!;
    const [feudalizm, rycerze] = tb.manifest.chapters[0]!.lessons;
    expect(feudalizm!.hasContent).toBe(true);
    expect(rycerze!.hasContent).toBe(false);
  });
});

describe("generator spisu treści", () => {
  it("dzieli przedmiot sekwencyjny na klasy proporcjonalnie", () => {
    const set = store.resolveSet("pp2024", "sp", "historia", null, null)!.set;
    const subject = store.subject("historia");
    const perGrade = [4, 5, 6, 7, 8].map((g) => sectionsForGrade(set, g, subject).map((s) => s.code));
    expect(perGrade).toEqual([["I"], ["II"], ["III"], ["IV"], ["V"]]);
  });

  it("respektuje jawne klasy działów z rozporządzenia", () => {
    const set = store.resolveSet("pp2024", "sp", "jezyk-polski", null, null)!.set;
    const subject = store.subject("jezyk-polski");
    expect(sectionsForGrade(set, 5, subject).map((s) => s.code)).toEqual(["I"]);
    expect(sectionsForGrade(set, 8, subject).map((s) => s.code)).toEqual(["II"]);
  });

  it("dzieli działy w obrębie pasm klas (klasa IV + klasy V–VIII)", () => {
    const set = {
      ...store.resolveSet("pp2024", "sp", "historia", null, null)!.set,
      sections: [
        { code: "A", title: "Historia rodzinna", grades: [4], items: [{ code: "A.1", text: "a" }] },
        { code: "B", title: "Starożytność", grades: [5, 6, 7, 8], items: [{ code: "B.1", text: "b" }] },
        { code: "C", title: "Średniowiecze", grades: [5, 6, 7, 8], items: [{ code: "C.1", text: "c" }] },
        { code: "D", title: "Nowożytność", grades: [5, 6, 7, 8], items: [{ code: "D.1", text: "d" }] },
        { code: "E", title: "XX wiek", grades: [5, 6, 7, 8], items: [{ code: "E.1", text: "e" }] },
      ],
    };
    const subject = store.subject("historia");
    expect([4, 5, 6, 7, 8].map((g) => sectionsForGrade(set, g, subject).map((s) => s.code))).toEqual([["A"], ["B"], ["C"], ["D"], ["E"]]);
  });

  it("liczy pokrycie klasy z planu opracowanych podręczników, nie z podziału proporcjonalnego", () => {
    const item = (code: string) => ({ code, text: code });
    const set = {
      ...store.resolveSet("pp2024", "sp", "historia", null, null)!.set,
      grades: [1, 2],
      sections: [
        { code: "A", title: "A", items: [item("A.1"), item("A.2"), item("A.3")] },
        { code: "B", title: "B", items: [item("B.1"), item("B.2"), item("B.3")] },
        { code: "C", title: "C", items: [{ code: "C.1", text: "grupa", items: [item("C.1.a"), item("C.1.b")] }] },
        { code: "D", title: "D", items: [item("D.1"), item("D.2")] },
      ],
    };
    const subject = store.subject("historia");
    // podręcznik kl. 1 realizuje dział B, a kl. 2 – działy A i C (odwrotnie niż podział proporcjonalny); działu D nie ma nikt
    const lessons = new Map([
      [1, new Set(["B.1", "B.2"])],
      [2, new Set(["A.1", "C.1"])],
    ]);
    // kl. 1: B.1 i B.2 pokryte, brak B.3
    expect(gradeCoverage(set, 1, subject, lessons)).toEqual({ total: 3, covered: 2 });
    // kl. 2: A.1 oraz oba podpunkty grupy C.1 pokryte; braki A.2, A.3 i – z podziału proporcjonalnego – cały dział D
    expect(gradeCoverage(set, 2, subject, lessons)).toEqual({ total: 7, covered: 3 });
    // wymaganie zrealizowane w innej klasie (B.2, B.3) nie jest brakiem kl. 1; brakiem jest nietknięty dział A ze szkicu
    expect(gradeCoverage(set, 1, subject, new Map([[1, new Set(["B.1"])], [2, new Set(["B.2", "B.3"])]]))).toEqual({ total: 4, covered: 1 });
  });

  it("brak przypisuje klasie, która uczy najbliższej grupy wymagań, i pomija wymagania celowo bez lekcji", () => {
    const item = (code: string) => ({ code, text: code });
    const group = (code: string, n: number) => ({ code, text: "grupa", items: Array.from({ length: n }, (_, i) => item(`${code}.${i + 1}`)) });
    const set = {
      ...store.resolveSet("pp2024", "sp", "historia", null, null)!.set,
      grades: [1, 2],
      // dział A: grupę A.1 realizuje klasa 1 (cała), z grupy A.2 klasa 2 ma jedno wymaganie z czterech
      sections: [{ code: "A", title: "A", items: [group("A.1", 5), group("A.2", 4), item("A.3")] }],
    };
    const subject = store.subject("historia");
    const lessons = new Map([
      [1, new Set(["A.1"])],
      [2, new Set(["A.2.1"])],
    ]);
    // braki A.2.2–A.2.4 stoją w grupie klasy 2, choć większość działu A ma klasa 1; A.3 nie ma grupy – decyduje dział
    expect(gradeCoverage(set, 1, subject, lessons)).toEqual({ total: 6, covered: 5 });
    expect(gradeCoverage(set, 2, subject, lessons)).toEqual({ total: 4, covered: 1 });
    // wymagania oznaczone w podręczniku jako „bez własnej lekcji” nie są brakiem żadnej klasy (kod grupy obejmuje podpunkty)
    const without = new Set(["A.3", "A.2.4"]);
    expect(gradeCoverage(set, 1, subject, lessons, without)).toEqual({ total: 5, covered: 5 });
    expect(gradeCoverage(set, 2, subject, lessons, without)).toEqual({ total: 3, covered: 1 });
    expect(gradeCoverage(set, 2, subject, lessons, new Set(["A.2"]))).toEqual({ total: 1, covered: 1 });
  });

  it("porządkuje tytuły działów", () => {
    expect(cleanTitle("liczby –")).toBe("Liczby");
    expect(cleanTitle("  ")).toBe("Wprowadzenie");
  });

  it("rozwija nagłówki grup w tematy", () => {
    const set = store.resolveSet("pp2024", "sp", "jezyk-polski", null, null)!.set;
    const tb = generateTextbook({ set, versionId: "pp2024", school: "sp", grade: 4, subject: store.subject("jezyk-polski"), level: null, variant: null });
    expect(tb.id).toBe("pp2024-sp-4-jezyk-polski");
    expect(tb.chapters[0]!.lessons.map((l) => l.requirements)).toEqual([["I.1.1"], ["I.1.2"]]);
    expect(tb.chapters[0]!.lessons[0]!.title).toBe("Omawia elementy świata przedstawionego");
  });

  it("skraca długie tytuły tematów", () => {
    const t = lessonTitleFromRequirement("a".repeat(30) + " " + "b".repeat(40) + " " + "c".repeat(40) + ";");
    expect(t.length).toBeLessThanOrEqual(97);
    expect(t.endsWith("…")).toBe(true);
  });
});

describe("API", () => {
  const appP = buildApp(() => store, { logger: false });

  it("podaje robotom mapę rzeczywistych stron pod publiczną domeną", async () => {
    const app = await appP;
    const robots = await app.inject("/robots.txt");
    expect(robots.statusCode).toBe(200);
    expect(robots.headers["content-type"]).toContain("text/plain");
    expect(robots.body).toContain("Sitemap: https://www.podrecznik.online/sitemap.xml");

    const sitemap = await app.inject({ url: "/sitemap.xml", headers: { host: "preview.example" } });
    expect(sitemap.statusCode).toBe(200);
    expect(sitemap.headers["content-type"]).toContain("application/xml");
    expect(sitemap.body).toContain("<loc>https://www.podrecznik.online/tematy</loc>");
    expect(sitemap.body).toContain("<loc>https://www.podrecznik.online/swiat-3d</loc>");
    expect(sitemap.body).not.toContain("/swiat-3d/");
    expect(sitemap.body).toContain("<loc>https://www.podrecznik.online/podrecznik/pp2025/sp/5/historia</loc>");
    expect(sitemap.body).toContain("<loc>https://www.podrecznik.online/lekcja/pp2025-sp-5-historia/feudalizm</loc>");
    expect(sitemap.body).not.toMatch(/preview\.example|rycerze|\/api\//);
  });

  it("GET /api/catalog", async () => {
    const app = await appP;
    const res = await app.inject("/api/catalog");
    expect(res.statusCode).toBe(200);
    expect(res.json().stats.requirementSets).toBe(4);
    expect(res.json().stats.lessonsWithScene).toBe(1);
    expect(res.json().textbooks[0].lessonsWithScene).toBe(1);
  });

  it("GET /api/map — stan przedmiotów w klasach", async () => {
    const app = await appP;
    const res = await app.inject({ url: "/api/map" });
    expect(res.statusCode).toBe(200);
    const body = res.json<MapResponse>();
    expect(body.versions.map((v) => v.versionId)).toEqual(["pp2024", "pp2025"]);
    const sp = body.versions.find((v) => v.versionId === "pp2025")!.schools.find((x) => x.school === "sp")!;
    const historia5 = sp.rows.find((r) => r.subjectId === "historia")!.cells.find((c) => c.grade === 5)!;
    expect(historia5.status).toBe("lekcje");
    expect(historia5.lessonsWithContent).toBeGreaterThan(0);
    expect(historia5.href).toBe("/podrecznik/pp2025/sp/5/historia");
    // lekcja „feudalizm” ma blok ```scene, „rycerze” nie ma treści
    expect(historia5.lessonsWithScene).toBe(1);
    expect(historia5.textbooks[0]!.lessonsWithScene).toBe(1);
    const totals = body.versions.find((v) => v.versionId === "pp2025")!.totals;
    expect(totals.withLessons).toBe(1);
    expect(totals.textbooks).toBe(1);
    expect(totals.lessonsWithScene).toBe(1);
    expect(totals.cells).toBe(totals.withLessons + totals.withPlan + totals.sketches + totals.missing);
  });

  it("GET /api/offerings — grupuje poziomy przedmiotu", async () => {
    const app = await appP;
    const res = await app.inject("/api/offerings?versionId=pp2025&school=lo&grade=4");
    const body = res.json<OfferingsResponse>();
    expect(body.subjects).toHaveLength(1);
    expect(body.subjects[0]!.levels).toEqual(["rozszerzony"]);
    const res1 = await app.inject("/api/offerings?versionId=pp2025&school=lo&grade=1");
    expect(res1.json<OfferingsResponse>().subjects[0]!.levels).toEqual(["podstawowy", "rozszerzony"]);
  });

  it("GET /api/offerings — waliduje parametry", async () => {
    const app = await appP;
    expect((await app.inject("/api/offerings?versionId=pp2025&school=xx&grade=1")).statusCode).toBe(400);
  });

  it("GET /api/curricula — dziedziczone wymagania", async () => {
    const app = await appP;
    const body = (await app.inject("/api/curricula/pp2025/sp/historia")).json<RequirementSetResponse>();
    expect(body.resolvedFrom).toBe("pp2024");
    expect(body.requirementCount).toBe(10);
  });

  it("GET /api/toc — podręcznik opracowany z pokryciem", async () => {
    const app = await appP;
    const body = (await app.inject("/api/toc/pp2025/sp/5/historia")).json<TocResponse>();
    expect(body.origin).toBe("curated");
    expect(body.requirements.covered).toBe(1);
    expect(body.requirements.index["II.1"]).toBe("opisuje feudalizm");
    const [feudalizm, rycerze] = body.textbook.chapters[0]!.lessons;
    expect(feudalizm?.hasScene).toBe(true);
    expect(rycerze?.hasScene).toBe(false);
  });

  it("GET /api/toc — szkic generowany", async () => {
    const app = await appP;
    const body = (await app.inject("/api/toc/pp2025/sp/8/historia")).json<TocResponse>();
    expect(body.origin).toBe("generated");
    expect(body.textbook.chapters.map((c) => c.sections[0])).toEqual(["V"]);
  });

  it("GET /api/toc — 404 bez danych", async () => {
    const app = await appP;
    expect((await app.inject("/api/toc/pp2025/sp/5/chemia")).statusCode).toBe(404);
  });

  it("GET /api/lessons", async () => {
    const app = await appP;
    const body = (await app.inject("/api/lessons/pp2025-sp-5-historia/feudalizm")).json<LessonResponse>();
    expect(body.frontmatter.title).toBe("Drabina feudalna");
    expect(body.requirements).toEqual([{ code: "II.1", text: "opisuje feudalizm" }]);
    expect(body.next?.id).toBe("rycerze");
    expect((await app.inject("/api/lessons/pp2025-sp-5-historia/..%2F..%2Fsecret")).statusCode).toBe(404);
  });

  it("GET /api/glossary", async () => {
    const app = await appP;
    const res = await app.inject("/api/glossary");
    expect(res.statusCode).toBe(200);
    const body = res.json<GlossaryResponse>();
    expect(Array.isArray(body.entries)).toBe(true);
    expect(body.contentRevision).toBeTruthy();
  });

  it("GET /api/search — bez polskich znaków, po rozdziałach i przedmiotach", async () => {
    const app = await appP;
    const empty = (await app.inject("/api/search?q=nieistniejacafraza")).json<SearchResponse>();
    expect(empty.hits.length).toBe(0);
    // tytuł rozdziału („Średniowiecze”) również znajduje lekcje bez polskich znaków
    const byChapter = (await app.inject("/api/search?q=sredniowiecze")).json<SearchResponse>();
    expect(byChapter.hits.length).toBeGreaterThan(0);
    expect(byChapter.hits[0]?.kind).toBe("lesson");
    expect(byChapter.hits[0]?.hasContent).toBe(true);
    expect(byChapter.hits[0]?.hasScene).toBe(true);
    // przedmiot z gotowymi lekcjami prowadzi do katalogu podręczników
    const bySubject = (await app.inject("/api/search?q=historia")).json<SearchResponse>();
    expect(bySubject.hits[0]?.kind).toBe("subject");
    expect(bySubject.hits[0]?.href).toBe("/podreczniki?przedmiot=historia");
    const b2 = (await app.inject("/api/search?q=powstania")).json<SearchResponse>();
    expect(b2.hits.some((h) => h.code === "IV.2")).toBe(true);
    const b3 = (await app.inject("/api/search?q=drabina")).json<SearchResponse>();
    expect(b3.hits[0]?.kind).toBe("lesson");
  });

  it("ETag i 304 dla niezmienionej treści", async () => {
    const app = await appP;
    const first = await app.inject("/api/catalog");
    const tag = first.headers.etag as string;
    expect(tag).toMatch(new RegExp(`^W/"${store.revision}-`));
    expect(first.headers["cache-control"]).toBe("no-cache");
    const again = await app.inject({ url: "/api/catalog", headers: { "if-none-match": tag } });
    expect(again.statusCode).toBe(304);
    expect(again.body).toBe("");
    // inna wersja (stary ETag) → pełna odpowiedź
    expect((await app.inject({ url: "/api/catalog", headers: { "if-none-match": 'W/"stary"' } })).statusCode).toBe(200);
    // błędy i stan serwera nie są cache'owane
    expect((await app.inject("/api/toc/pp2025/sp/5/chemia")).headers.etag).toBeUndefined();
    expect((await app.inject("/api/health")).headers.etag).toBeUndefined();
  });

  it("kompresuje odpowiedzi JSON", async () => {
    const app = await appP;
    const res = await app.inject({ url: "/api/map", headers: { "accept-encoding": "br, gzip" } });
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-encoding"]).toBe("br");
    expect(res.headers.vary).toMatch(/accept-encoding/i);
  });
});
