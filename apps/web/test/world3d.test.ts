// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { createMemoryRouter, RouterProvider } from "react-router";
import { expect, it, onTestFinished, vi } from "vitest";
import { world3DPath } from "../src/components/World3DMark";
import World3DPage from "../src/world3d/World3D";

// W teście nie ma karty graficznej: model zastępuje pusty widok, a sprawdzamy, że strona go otwiera i zamyka.
const view = vi.hoisted(() => ({ opened: [] as string[], hands: [] as boolean[], closed: 0 }));
vi.mock("swiat-3d", async () => {
  const { worldTopics } = await import("../src/world3d/catalog");
  return {
    TOPICS: worldTopics,
    TopicView: {
      open: async (_host: HTMLElement, topic: { id: string }, options: { hands: boolean }) => {
        view.opened.push(topic.id);
        view.hands.push(options.hands);
        return { dispose: () => { view.closed++; } };
      },
    },
  };
});

async function openWorld(path = world3DPath) {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const getUserMedia = vi.fn();
  vi.stubGlobal("navigator", { mediaDevices: { getUserMedia } });
  const router = createMemoryRouter(
    [{ path: `${world3DPath}/:topicId?`, element: h(World3DPage) }],
    { initialEntries: [path] },
  );
  const root = createRoot(document.body.appendChild(document.createElement("div")));
  onTestFinished(async () => {
    await act(async () => root.unmount());
    router.dispose();
    document.body.replaceChildren();
    vi.unstubAllGlobals();
  });
  await act(async () => root.render(h(RouterProvider, { router })));
  return { router, getUserMedia };
}

it("pozwala przejrzeć wszystkie tematy i wrócić do powitania bez włączania kamery", async () => {
  const { router, getUserMedia } = await openWorld();
  expect(document.querySelector("h1")?.textContent).toBe("Witaj w świecie 3D");
  expect(document.body.textContent).toContain("Dłońmi przed kamerą");
  expect(document.body.textContent).toContain("Myszką, klawiaturą albo dotykiem");
  expect(document.body.textContent).toContain("Jak sterować modelem");
  const links = [...document.querySelectorAll<HTMLAnchorElement>("nav a")];
  expect(links.map(link => link.querySelector("strong")?.textContent)).toEqual([
    "Atom", "Komórka", "Układ Słoneczny", "DNA", "Wulkan", "Mikroprocesor",
  ]);
  expect(new Set(links.map(link => link.pathname)).size).toBe(links.length);
  for (const link of links) {
    await act(async () => link.click());
    expect(router.state.location.pathname).toBe(link.pathname);
    expect(link.getAttribute("aria-current")).toBe("page");
    expect(document.querySelector("h1")?.textContent).toBe(link.querySelector("strong")?.textContent);
    // Pod każdym modelem są opisy gestów z rysunkami.
    expect(document.querySelectorAll(".world-gestures button svg").length).toBe(7);
    const levels = document.querySelectorAll("ol li");
    expect(levels.length).toBeGreaterThanOrEqual(2);
    expect(levels.length).toBeLessThanOrEqual(4);
    expect(link.textContent).toContain(`${levels.length} poziomy zbliżenia`);
    await vi.waitFor(() => expect(view.opened.at(-1)).toBe(link.pathname.split("/").at(-1)));
    expect(levels[0]?.getAttribute("aria-current")).toBe("step");
  }
  await act(async () => document.querySelector<HTMLAnchorElement>("header a")!.click());
  expect(router.state.location.pathname).toBe(world3DPath);
  expect(view.closed).toBe(view.opened.length);
  expect(getUserMedia).not.toHaveBeenCalled();
});

it("otwiera bezpośredni adres tematu, a dla nieznanego tematu pokazuje 404", async () => {
  const { router, getUserMedia } = await openWorld(`${world3DPath}/atom`);
  expect(document.title).toBe("Atom · Świat 3D · Podręcznik XXI");
  expect(document.querySelector("ol")?.textContent).toContain("Kwarki");
  await act(async () => router.navigate(`${world3DPath}/nieznany`));
  expect(document.title).toBe("404 · Podręcznik XXI");
  expect(getUserMedia).not.toHaveBeenCalled();
});

/** Udaje urządzenie: rodzaj głównego wskaźnika i wymiary ekranu. */
function device(coarse: boolean, width: number, height: number) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: coarse && query === "(pointer: coarse)" }));
  vi.stubGlobal("screen", { width, height });
}

it.each([["pionowo", 390, 844], ["poziomo", 844, 390]])(
  "na telefonie trzymanym %s nie ma kamery ani gestów, jest informacja, gdzie działają", async (_, width, height) => {
    device(true, width, height);
    const { router } = await openWorld();
    const info = "Dostępne tylko na komputerze stacjonarnym, laptopie albo tablecie.";
    expect(document.querySelector(".world-modes")?.textContent).toContain(info);
    await act(async () => router.navigate(`${world3DPath}/atom`));
    await vi.waitFor(() => expect(view.opened.at(-1)).toBe("atom"));
    expect(view.hands.at(-1)).toBe(false);
    expect(document.querySelector(".world-gestures")).toBeNull();
    expect(document.querySelector(".world-controls")?.textContent).toContain(info);
    expect(document.body.textContent).not.toContain("Steruj dłońmi");
  });

it.each([["tablecie", true, 768, 1024], ["laptopie", false, 1440, 900]])(
  "na %s sterowanie dłońmi zostaje", async (_, coarse, width, height) => {
    device(coarse, width, height);
    const opened = view.opened.length;
    await openWorld(`${world3DPath}/dna`);
    await vi.waitFor(() => expect(view.opened.length).toBe(opened + 1));
    expect(view.hands.at(-1)).toBe(true);
    expect(document.querySelector(".world-gestures")).not.toBeNull();
  });
