import { globSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import type { SceneControl, SceneSpec } from "../src/components/widgets/Scene";
import { SceneContext, useScene } from "../src/scenes/kit/context";
import { probki } from "../src/scenes/biologia/dryf";
import Akomodacja from "../src/scenes/biologia/ostrosc-obrazu.scene";
import BilansElektronow from "../src/scenes/chemia/wymiana-elektronow.scene";
import CyklCalvina from "../src/scenes/biologia/rachunek-calvina.scene";
import ObrotAtp from "../src/scenes/biologia/obrot-atp.scene";
import Przejscie from "../src/scenes/biologia/mostek-rosliny.scene";

const katalog = fileURLToPath(new URL("../../../content/textbooks/", import.meta.url));
const moduly = import.meta.glob<{ default: ComponentType }>("../src/scenes/{biologia,chemia}/*.scene.tsx");

function plansze() {
  const wynik: SceneSpec[] = [];
  for (const sciezka of globSync("pp2026-lo-*-{biologia-rozszerzony,chemia-podstawowy}/lessons/*.md", {
    cwd: katalog,
  })) {
    const lekcja = readFileSync(new URL("../../../content/textbooks/" + sciezka, import.meta.url), "utf8");
    for (const [, blok] of lekcja.matchAll(/^```scene\r?\n([\s\S]*?)^```/gm)) {
      if (!blok?.includes("syncSteps")) continue;
      const scena: SceneSpec = parse(blok);
      if (scena.syncSteps) wynik.push(scena);
    }
  }
  return wynik;
}

function wartosci(kontrolka: SceneControl) {
  if (kontrolka.type === "toggle") return [false, true];
  if (kontrolka.type === "choice" && kontrolka.options) return kontrolka.options.map((opcja) => opcja.value);
  const { min, max, step } = kontrolka;
  if (kontrolka.type !== "slider" || min === undefined || max === undefined || !step)
    throw new Error("Niepełna konfiguracja kontrolki");
  const liczbaKrokow = Math.round((max - min) / step);
  return Array.from({ length: liczbaKrokow + 1 }, (_, i) => Number((min + step * i).toFixed(8)));
}

function renderuj(Model: ComponentType, state: Record<string, unknown>) {
  function Widok() {
    const kontekst = useScene();
    return createElement(SceneContext.Provider, { value: { ...kontekst, state } }, createElement(Model));
  }
  return renderToStaticMarkup(createElement(Widok));
}

describe("Co uczeń może sprawdzić, zmieniając jeden warunek", () => {
  it("utrzymuje ostrość przy rosnącej wypukłości dla coraz bliższego przedmiotu", () => {
    for (const wartosc of [0, 1, 2]) {
      for (let wypuklosc = 0; wypuklosc <= 10; wypuklosc++) {
        const svg = renderuj(Akomodacja, { wartosc, wypuklosc });
        expect(svg.includes("Ostro · jeden punkt")).toBe(wypuklosc === 4 * wartosc);
      }
    }
  });

  it("uzgadnia bilans elektronów dokładnie wtedy, gdy zgadzają się trójki i pary", () => {
    for (const wartosc of [1, 2, 3]) {
      for (let miedz = 0; miedz <= 4; miedz++) {
        const svg = renderuj(BilansElektronow, { wartosc, miedz });
        expect(svg.includes("bilans zgodny")).toBe(3 * wartosc === 2 * miedz);
      }
    }
  });

  it("pokazuje koszt oddania drugiej cząsteczki G3P", () => {
    expect(renderuj(CyklCalvina, { wartosc: 1 })).toContain("15 z 15");
    expect(renderuj(CyklCalvina, { wartosc: 2 })).toContain("Brakuje atomów węgla · 3");
  });

  it("odnowa pozwala wykonać więcej cykli niż wynosi początkowa pula ATP", () => {
    expect(renderuj(ObrotAtp, { wartosc: 6, odnowa: false })).toContain("3 z 6");
    expect(renderuj(ObrotAtp, { wartosc: 6, odnowa: true })).toContain("6 z 6");
  });

  it("duża drobina nie dociera do drugiej komórki przy tej samej drodze", () => {
    expect(renderuj(Przejscie, { wartosc: 100, duza: true })).toContain("Za duża");
    expect(renderuj(Przejscie, { wartosc: 100, duza: false })).toContain("dotarła do B");
  });

  it("w każdej próbie losuje kopie od nowa i pozwala otrzymać oba skrajne wyniki", () => {
    const wyniki = [0.2, 0.1, 0.4, 0, 0.5, 0.6, 0.9, 0.8, 0.2, 0.9, 0.4, 0.5];
    let indeks = 0;
    expect(probki(4, 3, () => wyniki[indeks++]!)).toEqual([4, 0, 2]);
    expect(indeks).toBe(12);
  });
});

describe("Plansze w lekcjach biologii i chemii", () => {
  const sceny = plansze();
  it.each(sceny)("spójne kroki i rysunek w całym zakresie kontrolki · $model", async (spec) => {
    const load = moduly["../src/scenes/" + spec.model + ".scene.tsx"];
    if (!load || !spec.controls?.[0] || !spec.steps) throw new Error("Brak modelu, kontrolki lub kroków");
    const { default: Model } = await load();
    const [kontrolka, ...dodatkowe] = spec.controls;
    const start = Object.fromEntries(spec.controls.map(({ id, value }) => [id, value]));
    const ustawienia = wartosci(kontrolka);
    const przyklady = spec.steps.map((krok) => krok.state?.[kontrolka.id]);
    expect(kontrolka.value).toBe(przyklady[0]);
    expect(new Set(przyklady).size).toBe(przyklady.length);
    for (const wartosc of przyklady) expect(ustawienia).toContain(wartosc);
    const rysunki = new Set<string>();
    for (const wartosc of ustawienia) {
      const svg = renderuj(Model, { ...start, [kontrolka.id]: wartosc });
      expect(svg).toContain('role="img"');
      expect(svg).toMatch(/aria-label="[^"]+"/);
      expect(svg).not.toMatch(/NaN|undefined|Infinity|(?:width|height|r)="-\d/);
      rysunki.add(svg);
    }
    expect(rysunki.size).toBe(ustawienia.length);
    for (const dodatkowa of dodatkowe) {
      const warianty = wartosci(dodatkowa);
      expect(warianty).toContain(dodatkowa.value);
      const obrazy = warianty.map((wartosc) =>
        przyklady
          .map((przyklad) => {
            const svg = renderuj(Model, { ...start, [kontrolka.id]: przyklad, [dodatkowa.id]: wartosc });
            expect(svg).not.toMatch(/NaN|undefined|Infinity|(?:width|height|r)="-\d/);
            return svg;
          })
          .join(""),
      );
      expect(new Set(obrazy).size).toBeGreaterThan(1);
    }
  });
});
