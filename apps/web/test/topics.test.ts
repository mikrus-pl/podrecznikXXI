import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { tripodBound, slopePair, growthModel, shadowAt } from "../src/topics/tensors/models";
import { topics } from "../src/topics/catalog";
import { findTopics, stepUrl, topicSize } from "../src/topics/navigation";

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
      expect(html).not.toContain("katex-error");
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

  it("odsyła do dotychczasowych adresów pierwszego i kolejnych kroków", () => {
    expect(stepUrl(geometry, geometry.chapters[0].steps[0])).toBe("/tematy/geometria-tensorow");
    expect(findTopics(topics, "8/3")[0]?.href).toBe("/tematy/geometria-tensorow/granica-trojnogu");
    expect(findTopics(topics, "  TROJNOG  ")[0]?.href).toBe("/tematy/geometria-tensorow/granica-trojnogu");
    expect(topicSize(geometry)).toBe("7 rozdziałów / 35 kroków");
  });

  it("obsługuje wiele tematów, polskie znaki oraz wybór rozdziału", () => {
    const another = { ...geometry, id: "drugi", title: "Światło gwiazd", field: "Astronomia" };
    const catalog = [geometry, another];
    expect(findTopics(catalog, "").map(hit => hit.href)).toEqual(["/tematy/geometria-tensorow", "/tematy/drugi"]);
    expect(findTopics(catalog, "swiatlo gwiazd")[0]?.href).toBe("/tematy/drugi");
    expect(findTopics(catalog, "rytM liczb")[1]?.href).toBe("/tematy/drugi/schody");
    expect(findTopics(catalog, "nieistniejący")).toEqual([]);
  });
});
