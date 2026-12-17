import { describe, expect, it } from "vitest";
import { amina, kwas, rzut, type Czasteczka } from "../src/scenes/chemia/geometria-czasteczek";
import { pomiar } from "../src/scenes/fizyka/pomiar-predkosci";

function sprawdzWiazania({ atomy, wiazania }: Czasteczka) {
  const wartosciowosc = { H: 1, C: 4, N: 3, O: 2 };
  const obrocone = atomy.map(({ p }) => rzut(p, 0.74, -0.5, 1.12));
  for (const [i, atom] of atomy.entries()) {
    const suma = wiazania.filter(w => w.a === i || w.b === i).reduce((s, w) => s + w.rzad, 0);
    expect(suma).toBe(wartosciowosc[atom.symbol]);
  }
  for (const { a, b } of wiazania) {
    const odleglosc = (u: number[], v: number[]) => Math.hypot(...u.map((x, k) => x - v[k]!));
    expect(odleglosc(obrocone[a]!, obrocone[b]!)).toBeCloseTo(odleglosc(atomy[a]!.p, atomy[b]!.p), 10);
  }
}

describe("Modele cząsteczek", () => {
  it.each([1, 2, 3, 4])("kwas o %i atomach węgla ma jedną grupę COOH", n => {
    const model = kwas(n);
    sprawdzWiazania(model);
    const { atomy, wiazania } = model;
    expect(atomy.filter(a => a.symbol === "C")).toHaveLength(n);
    expect(atomy.filter(a => a.symbol === "H")).toHaveLength(2 * n);
    expect(atomy.filter(a => a.symbol === "O")).toHaveLength(2);
    expect(atomy.every(a => a.wzor?.[2] === 0)).toBe(true);
    expect(wiazania.filter(w => w.a === 0 && atomy[w.b]!.symbol === "O").map(w => w.rzad)).toEqual([2, 1]);
    expect(wiazania.filter(w => atomy[w.a]!.symbol === "O" && atomy[w.b]!.symbol === "H")).toHaveLength(1);
  });

  it.each([[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3], [4, 4, 1]])(
    "model %i ma %i atomów C, w tym %i przy azocie", (indeks, liczba, bezposrednio) => {
      const model = amina(indeks);
      sprawdzWiazania(model);
      const { atomy, wiazania } = model;
      expect(atomy[0]!.symbol).toBe("N");
      expect(atomy.filter(a => a.symbol === "C")).toHaveLength(liczba);
      expect(wiazania.filter(w => w.a === 0 && atomy[w.b]!.symbol === "C")).toHaveLength(bezposrednio);
    },
  );
});

describe("Cyfry znaczące", () => {
  it("pokazuje skutki zmiany czasu bez zmiany pierwszego pomiaru", () => {
    const p = pomiar(false, false, 0.2, 2);
    expect(p).toMatchObject({ droga: "25", czas: "19", czasProby: "19,2", wynik: "1,3", cel: 2 });
    expect(p.ilorazProby).toBe("1,3020833…");
    expect(pomiar(false, true, -0.2, 3)).toMatchObject({ droga: "25,0", czas: "19,0", wynik: "1,32", cel: 3 });
  });
  it("zostawia znaczące zero po przeniesieniu do rzędu jedności", () => {
    expect([1, 2, 3, 4].map(c => pomiar(true, false, 0, c).wynik)).toEqual(["3", "3,0", "2,98", "2,976"]);
  });
});
