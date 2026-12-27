import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { tripodBound, slopePair, growthModel, shadowAt, matrixWork } from "../src/topics/tensors/models";
import { particleRoute } from "../src/topics/tensors/particles";
import { topics } from "../src/topics/catalog";
import { findTopics, stepUrl, topicSize, topicUrl } from "../src/topics/navigation";

const textbooks = fileURLToPath(new URL("../../../content/textbooks/", import.meta.url));

function checkSlugs(entries: { id: string }[]) {
  expect(entries.length).toBeGreaterThan(0);
  expect(new Set(entries.map(entry => entry.id)).size).toBe(entries.length);
  for (const { id } of entries) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
}

it("każdy temat ma unikalny adres", () => checkSlugs(topics));

for (const topic of topics) {
  describe(topic.title, () => {
    const steps = topic.chapters.flatMap(chapter => chapter.steps);

    it("każdy rozdział ma kroki i każdy krok ma własny adres w obrębie tematu", () => {
      checkSlugs(topic.chapters);
      checkSlugs(steps);
      for (const chapter of topic.chapters) expect(chapter.steps.length).toBeGreaterThan(0);
    });

    it.each(steps)("renderuje $id i odsyła do istniejących lekcji", step => {
      const html = renderToStaticMarkup(step.body);
      expect(html).toContain("<p");
      expect(html).not.toMatch(/class="(?:topic-check|tensor-try)"/);
      if (step.questions) expect(renderToStaticMarkup(step.questions)).toContain('class="topic-check"');
      expect(html).not.toContain("katex-error");
      if (topic.id === "geometria-tensorow") expect(html).not.toMatch(/\bbilet|\bkaw[ayę]\b|\d+\s*zł\b|\b2126\b/i);
      if (topic.id === "geometria-tensorow") expect(html).toContain('class="topic-lab"');
      for (const [, book, lesson] of html.matchAll(/href="\/lekcja\/([^/"]+)\/([^"]+)"/g)) {
        const manifest = JSON.parse(readFileSync(`${textbooks}${book}/textbook.json`, "utf8"));
        const ids = manifest.chapters.flatMap((chapter: { lessons: { id: string }[] }) => chapter.lessons.map(item => item.id));
        expect(ids).toContain(lesson);
        expect(existsSync(`${textbooks}${book}/lessons/${lesson}.md`)).toBe(true);
      }
      for (const source of step.sources ?? []) expect(new URL(source.url).protocol).toBe("https:");
    });
  });
}

describe("Trasy cząstek", () => {
  it("odmierza długość po odcinkach i rozróżnia trasę prostą od drogi przez B", () => {
    const viaB = particleRoute([[0, 3], [0, 0], [4, 0]]);
    const direct = particleRoute([[0, 3], [4, 0]]);
    expect(viaB.total).toBe(7);
    expect(direct.total).toBe(5);
    expect(viaB.segmentAt(2.99).dx).toBe(0);
    expect(viaB.segmentAt(3.01).dy).toBe(0);
    expect(viaB.segmentAt(viaB.total).start).toBe(3);
  });

  it("w połowie trójnogu błysk dociera do O, a cała trasa ma długość boku trójkąta", () => {
    const throughO = particleRoute([[0, -1], [0, 0], [Math.sqrt(3) / 2, .5]]);
    expect(throughO.total).toBeCloseTo(2);
    expect(throughO.lines[1]!.start).toBeCloseTo(throughO.total / 2);
    expect(() => throughO.segmentAt(3)).toThrow(RangeError);
    expect(() => particleRoute([[1, 1], [1, 1]])).toThrow(RangeError);
  });
});

describe("Cena wspólnej etykiety", () => {
  it("oddziela dolne ograniczenie od istnienia wyceny", () => {
    expect(tripodBound(1, 1, 1).bound).toBeCloseTo(8 / 3);
    expect(tripodBound(2, 2, 2).bound).toBeCloseTo(16 / 3);
    expect(6 / tripodBound(1, 1, 1).bound).toBeCloseTo(9 / 4);
    expect(() => tripodBound(0, 1, 1)).toThrow(RangeError);
  });

  it("sprawdza minimum pary oszacowań i przypadki niesymetryczne", () => {
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      const sum = slopePair(x, 1 - x);
      if (i === 50) expect(sum).toBeCloseTo(8 / 3);
      else expect(sum).toBeGreaterThan(8 / 3);
      expect(slopePair(x, 0)).toBeGreaterThanOrEqual(sum);
    }
    expect(() => slopePair(.6, .6)).toThrow(RangeError);
  });

  it("porównuje wzór ogólny i dokładną resztę dla długiego ramienia", () => {
    for (let b = 1; b <= 1024; b *= 2) {
      expect(tripodBound(1, 1, b).bound - b - 1.5).toBeCloseTo(1 / (4 * b + 2), 10);
    }
  });
});

it("suma rzutów pokrywa cień dwa razy także przy pionowym boku", () => {
  for (let angle = 0; angle <= 180; angle++) {
    const { sides, width } = shadowAt(angle);
    expect(sides.reduce((n, side) => n + side.length, 0)).toBeCloseTo(2 * width, 10);
    expect(Math.max(...sides.map(s => s.length))).toBeCloseTo(width, 10);
  }
});

it("przesunięcie przykładowego progu zmienia miejsce przecięcia, przy β=½ przecięcia nie ma", () => {
  const low = growthModel(56, 1.45);
  const high = growthModel(56, 3);
  expect(low.valueAt(low.crossLog!)).toBeCloseTo(1.45);
  expect(low.crossLog!).toBeLessThan(8);
  expect(high.crossLog!).toBeGreaterThan(8);
  expect(growthModel(50, 1.45).crossLog).toBeNull();
});

describe("Sięgając dalej", () => {
  const geometry = topics.find(topic => topic.id === "geometria-tensorow")!;

  it("otwiera temat od wprowadzenia i zachowuje adresy kroków", () => {
    expect(topicUrl(geometry)).toBe("/tematy/geometria-tensorow");
    expect(stepUrl(geometry, geometry.chapters[0].steps[0])).toBe("/tematy/geometria-tensorow/jak-zmierzyc-bit");
    expect(findTopics(topics, "wprowadzenie")[0]?.href).toBe(topicUrl(geometry));
    const intro = renderToStaticMarkup(geometry.introduction.body);
    expect(intro).toContain("Składowe 4 i 3, długość 5");
    expect(intro).toContain("Drugi pomiar");
    expect(intro).toContain("Gaia");
    expect(intro).toContain("miliard mnożeń");
    expect(intro).not.toContain("2126");
    expect(intro).toContain("Według reszt");
    expect(intro).toContain("1025, odległość od 1 wynosi 1024");
    expect(intro).toContain("Widma");
    expect(intro).toContain("połowę obwodu");
    expect(intro).not.toMatch(/\bkaw[ayę]|bilet|\d+\s*zł/i);
    expect(intro).not.toMatch(/topic-check|tensor-try|katex-error/);
    expect(findTopics(topics, "hipoteza Riemanna")[0]?.href).toBe("/tematy/geometria-tensorow/prosta-krytyczna");
    expect(findTopics(topics, "8/3")[0]?.href).toBe("/tematy/geometria-tensorow/granica-trojnogu");
    expect(findTopics(topics, "  TROJNOG  ")[0]?.href).toBe("/tematy/geometria-tensorow/granica-trojnogu");
    expect(topicSize(geometry)).toBe("7 rozdziałów / 35 kroków");
  });

  it("obsługuje wiele tematów, polskie znaki oraz wybór rozdziału", () => {
    const another = { ...geometry, id: "drugi", title: "Światło gwiazd", field: "Astronomia" };
    const catalog = [geometry, another];
    expect(findTopics(catalog, "").map(hit => hit.href)).toEqual(["/tematy/geometria-tensorow", "/tematy/drugi"]);
    expect(findTopics(catalog, "swiatlo gwiazd")[0]?.href).toBe("/tematy/drugi");
    const matches = findTopics(catalog, "rytM liczb").map(hit => hit.href);
    expect(matches).toEqual([
      "/tematy/geometria-tensorow/schody", "/tematy/geometria-tensorow/fale",
      "/tematy/drugi/schody", "/tematy/drugi/fale",
    ]);
    expect(findTopics(catalog, "nieistniejący")).toEqual([]);
  });
});

describe("Liczba działań przy mnożeniu macierzy", () => {
  it("odróżnia oszczędność mnożeń od kosztu całego rachunku", () => {
    expect(matrixWork(1)).toEqual({ n: 2, ordinary: { products: 8, sums: 4 }, strassen: { products: 7, sums: 18 } });
    expect(matrixWork(2).strassen).toEqual({ products: 49, sums: 198 });
    for (let k = 1; k <= 12; k++) {
      const { ordinary, strassen } = matrixWork(k);
      expect(strassen.products).toBe(7 ** k);
      expect(strassen.sums).toBe(6 * (7 ** k - 4 ** k));
      expect(strassen.products + strassen.sums < ordinary.products + ordinary.sums).toBe(k >= 10);
    }
    expect(() => matrixWork(0)).toThrow(RangeError);
  });
});
