import { describe, expect, it } from "vitest";
import { aktyna, miozyna, sarkomer } from "../src/scenes/biologia/sarkomer";
import { bilansTlenu, p50, wysycenie } from "../src/scenes/biologia/hemoglobina";
import { przeplyw } from "../src/scenes/chemia/sorpcja";

describe("Ślizg filamentów", () => {
  it("skraca sarkomer bez zmiany długości aktyny ani miozyny", () => {
    expect(sarkomer(0).dlugosc).toBeCloseTo(2.8);
    expect(sarkomer(50).nakladanie).toBeCloseTo(0.6);
    expect(sarkomer(100).h).toBe(0);
    for (let krok = 0; krok <= 100; krok++) {
      const { dlugosc, i, h, nakladanie } = sarkomer(krok);
      expect(i / 2 + nakladanie).toBeCloseTo(aktyna);
      expect(2 * nakladanie + h).toBeCloseTo(miozyna);
      expect(miozyna + i).toBeCloseTo(dlugosc);
      if (krok > 0) expect(dlugosc).toBeLessThan(sarkomer(krok - 1).dlugosc);
    }
  });
});

describe("Tlen związany z hemoglobiną", () => {
  it("pokazuje spójny bilans miejsc i zmianę przy tym samym ciśnieniu", () => {
    expect(bilansTlenu(40, false)).toEqual({ wPlucach: 97, pozostalo: 75, oddane: 22 });
    expect(bilansTlenu(40, true)).toEqual({ wPlucach: 97, pozostalo: 65, oddane: 32 });
    for (const polowa of Object.values(p50)) expect(wysycenie(polowa, polowa)).toBeCloseTo(50);
    for (let p = 0; p <= 100; p++) {
      const zwykle = bilansTlenu(p, false);
      const nizsze = bilansTlenu(p, true);
      expect(nizsze.oddane).toBeGreaterThanOrEqual(zwykle.oddane);
      for (const b of [zwykle, nizsze]) {
        expect(b.oddane + b.pozostalo).toBe(97);
        expect(b.oddane).toBeGreaterThanOrEqual(0);
        expect(b.pozostalo).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it("oddaje więcej tlenu na stromym odcinku krzywej przy takim samym spadku ciśnienia", () => {
    const zwiazane = (p: number) => bilansTlenu(p, false).pozostalo;
    expect(zwiazane(40) - zwiazane(20)).toBeGreaterThan(zwiazane(100) - zwiazane(80));
  });
});

describe("Sorpcja wymienna", () => {
  it.each(["piasek", "prochnica"] as const)("zachowuje osiem jonów w całym doświadczeniu (%s)", probka => {
    for (const jon of ["potas", "azotan"] as const) {
      for (let krok = 0; krok <= 100; krok++) {
        const { jony, zostalo, odplynelo, wDrodze } = przeplyw(probka, jon, krok);
        expect(jony).toHaveLength(8);
        expect(jony.every(j => Number.isFinite(j.x + j.y) && !(j.zwiazany && j.wOdplywie))).toBe(true);
        expect(jony.filter(j => !j.zwiazany && !j.wOdplywie)).toHaveLength(wDrodze);
        expect(zostalo + odplynelo + wDrodze).toBe(8);
        if (jon === "azotan") expect(zostalo).toBe(0);
      }
    }
    expect(przeplyw(probka, "azotan", 100).odplynelo).toBe(8);
    expect(przeplyw(probka, "potas", 100)).toMatchObject({
      zostalo: probka === "piasek" ? 1 : 6, wDrodze: 0,
    });
  });
});
