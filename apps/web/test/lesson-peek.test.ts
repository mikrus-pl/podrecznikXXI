import { describe, expect, it } from "vitest";
import { parseLessonHref } from "../src/components/LessonPeekContext";

describe("parseLessonHref", () => {
  it("parses valid lesson links without hash", () => {
    expect(parseLessonHref("/lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm")).toEqual({
      textbookId: "pp2026-lo-1-matematyka-podstawowy",
      lessonId: "logarytm",
    });
  });

  it("parses valid lesson links with decoded hash anchor", () => {
    expect(parseLessonHref("/lekcja/pp2026-sp-7-chemia/atom-czasteczka-jon#jak-powstaja-jony")).toEqual({
      textbookId: "pp2026-sp-7-chemia",
      lessonId: "atom-czasteczka-jon",
      hash: "jak-powstaja-jony",
    });
    expect(parseLessonHref("/lekcja/pp2026-sp-7-chemia/atom-czasteczka-jon#cz%C4%99%C5%9B%C4%87-1")).toEqual({
      textbookId: "pp2026-sp-7-chemia",
      lessonId: "atom-czasteczka-jon",
      hash: "część-1",
    });
  });

  it("rejects non-lesson links and malformed paths", () => {
    expect(parseLessonHref("/podrecznik/pp2026/lo/1/matematyka")).toBeNull();
    expect(parseLessonHref("https://example.com/lekcja/a/b")).toBeNull();
    expect(parseLessonHref("/lekcja/only-one")).toBeNull();
    expect(parseLessonHref("/lekcja/a/b/c")).toBeNull();
    expect(parseLessonHref("/lekcja/BAD/slug")).toBeNull();
  });
});
