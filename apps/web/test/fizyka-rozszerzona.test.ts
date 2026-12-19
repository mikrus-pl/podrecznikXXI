import { describe, expect, it } from "vitest";
import { bokCyklu, przemiana, toczenie, wirnik } from "../src/scenes/fizyka/rozszerzenie/mechanika";
import { trafienia } from "../src/scenes/fizyka/rozszerzenie/detektor";
import { kondensator, pomiarRamki, tor, wiazka, zrodlo } from "../src/scenes/fizyka/rozszerzenie/pola";
import { emisja, falaElektronu, siatkaDyfrakcyjna, widmoPlancka } from "../src/scenes/fizyka/rozszerzenie/kwanty";

describe("Ruch obrotowy", () => {
  it("po dwukrotnym skróceniu promienia przy stałym L rosną szybkość obrotu i energia", () => {
    const a = wirnik(1, 1, 2);
    const b = wirnik(.5, 1, 2);
    expect(b.I).toBe(a.I / 4);
    expect(b.I * b.omega).toBe(a.I * a.omega);
    expect(b.energia).toBe(4 * a.energia);
  });

  it("suma obu energii na jednostkę masy to gh, a kula wygrywa z walcem i obręczą", () => {
    const wyniki = [.4, .5, 1].map(k => toczenie(2, k));
    for (const { postepowa, obrotowa, v } of wyniki) {
      expect(postepowa + obrotowa).toBeCloseTo(19.62);
      expect(v ** 2 / 2).toBeCloseTo(postepowa);
    }
    const [kula, walec, obrecz] = wyniki;
    expect(kula!.v).toBeGreaterThan(walec!.v);
    expect(walec!.v).toBeGreaterThan(obrecz!.v);
  });
});

describe("Ciepło i praca gazu", () => {
  it.each([1.5, 2, 4, 5])("sprawdza znaki dla objętości %s dm³", V => {
    const izobara = przemiana(V, 0);
    expect(izobara.pracaGazu).toBeCloseTo(200 * (V - 2));
    const izoterma = przemiana(V, 1);
    expect(izoterma.deltaU).toBe(0);
    expect(izoterma.cieplo).toBeCloseTo(400 * Math.log(V / 2));
    const adiabata = przemiana(V, 5 / 3);
    expect(adiabata.cieplo).toBeCloseTo(0, 10);
    expect(adiabata.pracaGazu).toBeCloseTo(-adiabata.deltaU);
  });

  it("odróżnia maksimum pobranego ciepła od bilansu na skośnym odcinku cyklu", () => {
    expect(bokCyklu(1).cieplo).toBe(0);
    expect(bokCyklu(2.5)).toMatchObject({ cieplo: 4.5, pochodnaCiepla: 0 });
    expect(bokCyklu(3).cieplo).toBe(4);
  });
});

describe("Elektromagnetyzm", () => {
  it("odtwarza dane z arkusza i zatrzymuje tor na okładce", () => {
    const a = wiazka(120, 2e7);
    expect(a.czas * 1e9).toBeCloseTo(2);
    expect(a.y * 1000).toBeCloseTo(2.11);
    expect(wiazka(-120, 2e7).y).toBe(-a.y);
    expect(wiazka(0, 2e7).y).toBe(0);
    const b = wiazka(-240, 8e6);
    expect(b.uderza).toBe(true);
    expect(b.x).toBeLessThan(.04);
    expect(b.y).toBeCloseTo(-.01);
  });

  it("odróżnia zmianę zwrotu od zmiany promienia lub okresu", () => {
    const a = tor(.001, 5e6, -1);
    const b = tor(.001, 5e6, 1);
    expect(a.zwrot).toBe(-b.zwrot);
    expect(a.promien).toBe(b.promien);
    expect(a.promien * 1e3).toBeCloseTo(28.43);
    expect(tor(.001, 3e6, 1).okres).toBe(b.okres);
    expect(tor(.002, 5e6, 1).okres).toBe(b.okres / 2);
  });

  it("trzykrotnie większa pojemność daje odwrotne efekty przy stałym U i przy stałym Q", () => {
    expect(kondensator(3, true)).toEqual({ U: 12, Q: 36, energia: 216 });
    expect(kondensator(3, false)).toEqual({ U: 4, Q: 12, energia: 24 });
  });

  it("moc odbiornika jest maksymalna dla R = r, a bilans obejmuje straty", () => {
    expect(zrodlo(2).moc).toBe(18);
    for (let R = .5; R <= 10; R += .25) {
      const { I, moc, straty } = zrodlo(R);
      expect(moc + straty).toBeCloseTo(12 * I);
      expect(moc).toBeLessThanOrEqual(18);
    }
  });
});

describe("Optyka i kwanty", () => {
  it("promień ślizgający się wzdłuż siatki nie trafia w ekran", () => {
    const { rzad, kat } = siatkaDyfrakcyjna(500, 500);
    expect(rzad).toBe(3);
    expect(kat(2)).toBeCloseTo(Math.PI / 6);
    expect(siatkaDyfrakcyjna(500, 490).rzad).toBe(4);
    expect(siatkaDyfrakcyjna(500, 510).rzad).toBe(3);
  });
  it("odróżnia fotoemisję z wolframu od braku emisji", () => {
    expect(emisja(3, 2).energia).toBeLessThan(4.55);
    const foton = emisja(3, 1);
    expect(foton.energia).toBeCloseTo(12.09);
    expect(falaElektronu(foton.energia - 4.55)).toBeCloseTo(447, 0);
  });
  it("czterokrotny wzrost napięcia skraca falę elektronu o połowę", () => {
    expect(falaElektronu(100)).toBeCloseTo(122.64, 1);
    expect(falaElektronu(400)).toBe(falaElektronu(100) / 2);
  });
});

describe("Porównania na danych z zadań", () => {
  it("po wprowadzeniu szkła przy odłączonej baterii ubywa 0,75 mJ, przy podłączonej przybywa 3 mJ", () => {
    const start = kondensator(1, true, 5, 20);
    const osobno = kondensator(4, false, 5, 20);
    const razem = kondensator(4, true, 5, 20);
    expect(osobno.Q).toBe(start.Q);
    expect(razem.U).toBe(start.U);
    expect((osobno.energia - start.energia) / 1000).toBe(-.75);
    expect((razem.energia - start.energia) / 1000).toBe(3);
  });

  it("przy stałym strumieniu znika prąd i przestaje przyrastać ciepło", () => {
    expect(pomiarRamki(15).zwrot).toBe(1);
    expect(pomiarRamki(40)).toMatchObject({ mWb: 48, zwrot: 0, czasPradu: .6 });
    expect(pomiarRamki(65).zwrot).toBe(-1);
    expect(pomiarRamki(50).czasPradu).toBe(pomiarRamki(30).czasPradu);
    expect(pomiarRamki(80).czasPradu * 16).toBeCloseTo(19.2);
  });

  it("na ostrych granicach nie przypisuje prądowi przypadkowego zwrotu", () => {
    for (const x of [0, 30, 50, 80]) expect(pomiarRamki(x).zwrot).toBeNull();
  });

  it("wydłużenie ekspozycji nie przemieszcza pierwszych 30 trafień", () => {
    const okres = falaElektronu(400);
    expect(okres).toBeCloseTo(falaElektronu(100) / 2);
    const seria = trafienia(okres, 3000);
    expect(seria.slice(0, 30)).toEqual(trafienia(okres, 30));
    expect(seria.every(({ x, y }) => Math.abs(x) <= 200 && y >= 0 && y < 1)).toBe(true);
    const maksimum = seria.filter(p => Math.abs(p.x) < okres / 10);
    const minimum = seria.filter(p => Math.abs(p.x - okres / 2) < okres / 10);
    expect(maksimum.length).toBeGreaterThan(8 * minimum.length);
  });
});

describe("Widmo ciała doskonale czarnego", () => {
  it.each([[3000, 966, 1, 1], [6000, 483, 32, 16], [9000, 322, 243, 81]])(
    "dla %i K rozróżnia położenie maksimum, jego wysokość i całkowitą moc",
    (kelwiny, nm, wysokosc, moc) => {
      const widmo = widmoPlancka(kelwiny);
      expect(Math.round(widmo.szczyt)).toBe(nm);
      expect(widmo.gestosc(widmo.szczyt)).toBeCloseTo(wysokosc, 8);
      expect(widmo.moc).toBe(moc);
    },
  );

  it("całka z obydwu krzywych daje stosunek mocy 16, także z ogonem w podczerwieni", () => {
    function pole(T: number) {
      const { gestosc } = widmoPlancka(T);
      let suma = 0;
      for (let nm = 5; nm < 200000; nm += 10) suma += 10 * gestosc(nm);
      return suma;
    }
    expect(pole(6000) / pole(3000)).toBeCloseTo(16, 4);
  });

  it("dla całego zakresu suwaka maksimum jest w oknie wykresu i mieści się w skali", () => {
    for (let T = 2500; T <= 9000; T += 250) {
      const { gestosc, wysokosc, szczyt, moc } = widmoPlancka(T);
      expect(szczyt).toBeLessThan(2000);
      expect(moc).toBeLessThanOrEqual(81);
      expect(gestosc(0)).toBe(0);
      expect(gestosc(szczyt - 1)).toBeLessThan(wysokosc);
      expect(gestosc(szczyt + 1)).toBeLessThan(wysokosc);
    }
  });
});

describe("Linie emisyjne wodoru", () => {
  it.each([
    [1, [121.6, 102.6, 97.3, 95.0]],
    [2, [656.3, 486.1, 434.0, 410.2]],
    [3, [1875.1, 1281.8, 1093.8, 1004.9]],
  ] as const)("dla n = %i odtwarza kolejność i długości czterech pierwszych linii", (koniec, dlugosci) => {
    // Tablice NIST podają widzialne i podczerwone linie w powietrzu. Tu szkolne 13,6 eV i próżnia.
    const fale = dlugosci.map((nm, i) => {
      const { lambda } = emisja(koniec + i + 1, koniec);
      expect(Math.abs(lambda - nm) / nm).toBeLessThan(0.001);
      return lambda;
    });
    expect(fale[0]! - fale[1]!).toBeGreaterThan(fale[2]! - fale[3]!);
  });

  it("odrzuca zerową zmianę energii i przejście w górę", () => {
    expect(() => emisja(3, 3)).toThrow(RangeError);
    expect(() => emisja(1, 3)).toThrow(RangeError);
  });
});
