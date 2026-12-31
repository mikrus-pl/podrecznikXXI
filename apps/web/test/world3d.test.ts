// @vitest-environment jsdom
import { act, createElement as h } from "react";
import { createRoot } from "react-dom/client";
import { createMemoryRouter, RouterProvider } from "react-router";
import { expect, it, onTestFinished, vi } from "vitest";
import { world3DPath } from "../src/components/World3DMark";
import World3DPage from "../src/world3d/World3D";

// W teście nie ma karty graficznej: model zastępuje pusty widok, a sprawdzamy, że strona go otwiera i zamyka.
const view = vi.hoisted(() => ({ opened: [] as string[], hands: [] as boolean[], control: [] as string[], choose: (_: string) => {}, closed: 0 }));
vi.mock("swiat-3d", async () => {
  const { worldTopics } = await import("../src/world3d/catalog");
  return {
    TOPICS: worldTopics,
    TopicView: {
      open: async (_host: HTMLElement, topic: { id: string }, options: { hands: boolean; control: string; onControl: (c: string) => void }) => {
        view.opened.push(topic.id);
        view.hands.push(options.hands);
        view.control.push(options.control);
        view.choose = options.onControl;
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
    "Atom", "Komórka", "Układ Słoneczny", "DNA", "Wulkan", "Mikroprocesor", "Serce", "Oko",
  ]);
  expect(new Set(links.map(link => link.pathname)).size).toBe(links.length);
  // Na stronie trybu są opisy gestów z rysunkami.
  expect(document.querySelectorAll(".world-gestures button svg").length).toBe(7);
  for (const [i, name] of links.map(link => link.querySelector("strong")!.textContent!).entries()) {
    const link = document.querySelectorAll<HTMLAnchorElement>("nav a")[i]!;
    const id = link.pathname.split("/").at(-1);
    await act(async () => link.click());
    expect(router.state.location.pathname).toBe(`${world3DPath}/${id}`);
    expect(document.querySelector("h1")?.textContent).toContain(name);
    await vi.waitFor(() => expect(view.opened.at(-1)).toBe(id));
    // Poza modelem jest tylko powrót na stronę trybu.
    const around = [...document.querySelectorAll<HTMLAnchorElement>("a, button")];
    expect(around.map(item => item.textContent)).toEqual(["← Świat 3D"]);
    await act(async () => around[0]!.click());
    expect(router.state.location.pathname).toBe(world3DPath);
  }
  expect(view.closed).toBe(view.opened.length);
  expect(getUserMedia).not.toHaveBeenCalled();
});

it("otwiera bezpośredni adres tematu, a dla nieznanego tematu pokazuje 404", async () => {
  const { router, getUserMedia } = await openWorld(`${world3DPath}/atom`);
  expect(document.title).toBe("Atom · Świat 3D · Podręcznik XXI");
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
    expect(document.querySelector(".world-controls")?.textContent).toContain(info);
    expect(document.querySelector(".world-gestures")).toBeNull();
    await act(async () => router.navigate(`${world3DPath}/atom`));
    await vi.waitFor(() => expect(view.opened.at(-1)).toBe("atom"));
    expect(view.hands.at(-1)).toBe(false);
    expect(view.control.at(-1)).toBe("pointer");
  });

it.each([["tablecie", true, 768, 1024, "pointer"], ["laptopie", false, 1440, 900, "ask"]])(
  "na %s sterowanie dłońmi zostaje, a pytanie dostaje tylko komputer", async (_, coarse, width, height, control) => {
    device(coarse, width, height);
    const opened = view.opened.length;
    await openWorld(`${world3DPath}/dna`);
    await vi.waitFor(() => expect(view.opened.length).toBe(opened + 1));
    expect(view.hands.at(-1)).toBe(true);
    expect(view.control.at(-1)).toBe(control);
  });

it("pyta o sterowanie raz: kolejny model otwiera się z tym samym wyborem", async () => {
  device(false, 1440, 900);
  const { router } = await openWorld(`${world3DPath}/dna`);
  await vi.waitFor(() => expect(view.opened.at(-1)).toBe("dna"));
  expect(view.control.at(-1)).toBe("ask");
  view.choose("hands");
  await act(async () => router.navigate(`${world3DPath}/wulkan`));
  await vi.waitFor(() => expect(view.opened.at(-1)).toBe("wulkan"));
  expect(view.control.at(-1)).toBe("hands");
});
