// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot, type Root } from "react-dom/client";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LessonPeekProvider } from "../src/components/LessonPeekDrawer";
import { Recap } from "../src/components/widgets/Recap";
import { AppFrame } from "../src/components/shell/AppFrame";

const book = "pp2026-lo-1-matematyka-podstawowy";
const base = "/lekcja/" + book + "/";
const lesson = (id: string) => base + id;

// Prawdziwe karty, quiz i kontrolki z przewodnikiem. Podmieniamy tylko dane z API
// i systemowe funkcje przeglądarki, których nie implementuje środowisko testowe.
const markdown = [
  "## Podstawy",
  "```recap",
  "tabs:",
  "  - label: Potęgi",
  "    text: Przypomnienie",
  "    link: " + lesson("podstawy"),
  "```",
  "```quiz",
  "question: Ile wynosi dwa do drugiej?",
  "options:",
  "  - {text: cztery, correct: true}",
  "  - {text: osiem}",
  "```",
  "```scene",
  "model: matematyka/drabina-poteg",
  "controls:",
  "  - {id: k, type: slider, min: 0, max: 5, step: 0.5, value: 3, label: Wykładnik}",
  "steps:",
  "  - {text: Start, state: {k: 3}}",
  "  - {text: Koniec, state: {k: 4}}",
  "```",
].join("\n");

vi.mock("../src/lib/api", () => ({
  useCatalog: () => ({}),
  useGlossary: () => ({}),
  useToc: () => ({}),
  useLesson: (_book: string, id: string) => ({
    data: {
      markdown,
      frontmatter: { title: id, goals: [] },
      prev: { id: "poprzednia", title: "Poprzednia" },
      next: { id: "nastepna", title: "Następna" },
    },
  }),
}));

let wide: boolean;
let root: Root;
let router: ReturnType<typeof createMemoryRouter>;
const showModal = vi.fn(function (this: HTMLDialogElement) {
  this.open = true;
});
const find = (selector: string) => {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) throw new Error("Nie znaleziono " + selector);
  return element;
};
const active = ".peek-page:not([hidden]) ";
const click = async (selector: string) => act(async () => find(selector).click());
const go = async (delta: number) =>
  act(async () => {
    await router.navigate(delta);
  });

async function start() {
  router = createMemoryRouter(
    [
      { path: "/spis", element: "Spis" },
      {
        path: "/lekcja/:book/:lesson",
        element: h(LessonPeekProvider, {
          children: h(AppFrame, {
            side: null,
            bar: { where: "", now: "" },
            children: h(Recap, {
              spec: { open: true, tabs: [{ label: "Potęgi", text: "Powtórka", link: lesson("potegi") }] },
            }),
          }),
        }),
      },
    ],
    { initialEntries: ["/spis", lesson("logarytm")] },
  );
  root = createRoot(document.body.appendChild(document.createElement("div")));
  await act(async () => root.render(h(RouterProvider, { router })));
  await click(".app .recap-link");
}

beforeEach(() => {
  wide = false;
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: wide && query.includes("min-width"),
    addEventListener() {},
    removeEventListener() {},
  }));
  showModal.mockClear();
  Object.assign(HTMLDialogElement.prototype, {
    showModal,
    show(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
    },
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  router.dispose();
  document.body.replaceChildren();
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe("Dygresje w lekcji", () => {
  it("odtwarza miejsce, kartę, quiz i własną wartość suwaka, także po przejściu w przód", async () => {
    await start();
    await click(active + ".recap-toggle");
    await click(active + ".quiz-option");
    const slider = find(active + "input[type=range]") as HTMLInputElement;
    const body = find(active + ".peek-body");
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(slider, "3.5");
      slider.dispatchEvent(new Event("input", { bubbles: true }));
      body.scrollTop = 426;
      body.dispatchEvent(new Event("scroll"));
    });
    expect(slider.value).toBe("3.5");
    const link = find(active + ".recap-link");
    await click(active + ".recap-link");
    expect(find(active + "h1").textContent).toBe("podstawy");
    expect(find(active + ".peek-body").scrollTop).toBe(0);
    body.scrollTop = 0;
    await go(-1);
    expect(document.activeElement).toBe(link);
    expect(find(active + ".peek-body").scrollTop).toBe(426);
    expect(find(active + ".quiz-option").getAttribute("aria-pressed")).toBe("true");
    expect(find(active + "input[type=range]")).toBe(slider);
    expect(slider.value).toBe("3.5");
    await go(1);
    expect(find(active + "h1").textContent).toBe("podstawy");
    await click(active + ".peek-back");
    expect(find(active + ".recap-link")).toBe(link);
  });

  it("cofa tematy w panelu, zamyka podgląd, dopiero potem opuszcza lekcję", async () => {
    await start();
    expect(showModal).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(find(active + ".peek-close"));
    await click(active + ".peek-pager-btn:last-child");
    expect(find(active + "h1").textContent).toBe("nastepna");
    await go(-1);
    expect(find(active + "h1").textContent).toBe("potegi");
    await click(active + ".peek-pager-btn:first-child");
    expect(find(active + "h1").textContent).toBe("poprzednia");
    await click(active + ".peek-back");
    await go(-1);
    expect(document.querySelector("dialog[open]")).toBeNull();
    expect(document.activeElement).toBe(find(".app .recap-link"));
    expect(router.state.location.pathname).toBe(lesson("logarytm"));
    await go(-1);
    expect(router.state.location.pathname).toBe("/spis");
  });

  it("pełna lekcja nie zostawia w historii pośrednich paneli", async () => {
    await start();
    await click(active + ".peek-pager-btn:last-child");
    await click(active + ".peek-open-full");
    expect(router.state.location.pathname).toBe(lesson("nastepna"));
    await go(-1);
    expect(router.state.location.pathname).toBe(lesson("logarytm"));
    expect(document.querySelector("dialog[open]")).toBeNull();
  });

  it.each(["full", "rail"])("tymczasowa zmiana menu zachowuje preferencję %s", async (mode) => {
    wide = true;
    localStorage.setItem("pxxi:side", mode);
    await start();
    expect(showModal).not.toHaveBeenCalled();
    expect(find(".side-toggle").getAttribute("aria-label")).toBe("Rozwiń menu");
    await click(".side-toggle");
    expect(find(".app").dataset.side).toBe("full");
    expect(find(".side-toggle").getAttribute("aria-label")).toBe("Zwiń menu");
    await click(active + ".peek-close");
    expect(find(".app").dataset.side).toBe(mode);
    expect(localStorage.getItem("pxxi:side")).toBe(mode);
  });
});
